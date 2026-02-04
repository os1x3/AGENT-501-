package com.antigravity.agenticupload.ui.viewmodel

import android.net.Uri
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.antigravity.agenticupload.data.local.UploadEntity
import com.antigravity.agenticupload.data.remote.RealUploadService
import com.antigravity.agenticupload.data.repository.UploadRepository
import com.antigravity.agenticupload.domain.agents.*
import com.antigravity.agenticupload.domain.model.UploadCandidate
import com.antigravity.agenticupload.utils.SystemUtils
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class UploadViewModel(
    private val repository: UploadRepository,
    private val fileValidationAgent: FileValidationAgent,
    private val uploadDecisionAgent: UploadDecisionAgent,
    private val retryRecoveryAgent: RetryRecoveryAgent,
    private val confidenceAgent: ConfidenceAgent,
    private val learningAgent: LearningAgent,
    private val progressAgent: ProgressAgent,
    private val uploadService: RealUploadService // Changed type
) : ViewModel() {

    private val _currentUploadCheck = MutableLiveData<UploadCheckState>()
    val currentUploadCheck: LiveData<UploadCheckState> = _currentUploadCheck

    private val _uploadProgress = MutableLiveData<UploadProgressState>()
    val uploadProgress: LiveData<UploadProgressState> = _uploadProgress

    private val _logs = MutableLiveData<List<String>>()
    val logs: LiveData<List<String>> = _logs

    private val logList = mutableListOf<String>()

    fun onFileSelected(candidate: UploadCandidate, network: NetworkStatus, device: DeviceStatus) {
        log("File selected: ${candidate.name}")

        // 1. Validation
        val validation = fileValidationAgent.validate(candidate)
        if (validation is FileValidationAgent.ValidationResult.Invalid) {
            _currentUploadCheck.value = UploadCheckState.Invalid(validation.reason)
            log("Validation Failed: ${validation.reason}")
            return
        }

        // 2. Confidence
        viewModelScope.launch {
            var confidenceScore = confidenceAgent.calculateReadiness(network, device, emptyMap())
            
            // Adjust based on history
            val historyModifier = learningAgent.evaluateHistory(if (network.isWifi) "WIFI" else "MOBILE")
            if (historyModifier != 0) {
                log("LearningAgent: Adjusted confidence by $historyModifier due to past failures.")
                confidenceScore = (confidenceScore + historyModifier).coerceIn(0, 100)
            }
            log("Confidence Score: $confidenceScore/100")

            // 3. Decision
            val decision = uploadDecisionAgent.makeDecision(candidate.size, network, device)

            when (decision) {
                is UploadDecisionAgent.Decision.Defer -> {
                    _currentUploadCheck.value = UploadCheckState.Deferred(decision.reason)
                    log("Upload Deferred: ${decision.reason}")
                }
                else -> {
                    // Ready for Preview/Confirmation
                    _currentUploadCheck.value = UploadCheckState.Ready(candidate, confidenceScore, decision)
                    log("File ready for upload. Decision: $decision")
                }
            }
        }
    }

    fun startUpload(candidate: UploadCandidate) {
        viewModelScope.launch {
            try {
                // Save to DB
                val entity = UploadEntity(
                    fileUri = candidate.uri.toString(),
                    fileName = candidate.name,
                    fileSize = candidate.size,
                    mimeType = candidate.mimeType,
                    status = "UPLOADING"
                )
                val id = repository.insert(entity)
                
                log("Starting upload for ID: $id")
                _uploadProgress.value = UploadProgressState.Uploading(0, 0, "Starting...")
                
                progressAgent.startTracking(startBytes = 0)
                
                performUpload(id, candidate, 0)

            } catch (e: Exception) {
                log("Error starting upload: ${e.message}")
                _uploadProgress.value = UploadProgressState.Error("Failed to start: ${e.message}")
            }
        }
    }

    private suspend fun performUpload(dbId: Long, candidate: UploadCandidate, retryCount: Int) {
        try {
            // Using withContext(Dispatchers.IO) is handled by Retrofit internally for network,
            // but for reading stream it's good practice. Retrofit suspend is main-safe.
            
            uploadService.uploadFile(
                candidate.uri, 
                candidate.name, 
                candidate.mimeType, 
                candidate.size
            ) { uploadedBytes ->
                val (percent, eta) = progressAgent.calculateProgress(uploadedBytes, candidate.size)
                _uploadProgress.postValue(UploadProgressState.Uploading(percent, eta, "Uploading..."))
            }
            
            // Success
            repository.update(repository.getUpload(dbId)!!.copy(status = "COMPLETED", progress = 100))
            _uploadProgress.value = UploadProgressState.Completed
            log("Upload Completed Successfully")
            
            // Learn from Success
            learningAgent.recordOutcome(
                SystemUtils.getNetworkStatus(com.antigravity.agenticupload.App.context!!), 
                candidate.size,
                0, 
                true
            )

        } catch (e: Exception) {
            log("Upload Failed: ${e.message}")
            
            // Retry Logic
            val delayMs = retryRecoveryAgent.getRetryDelay(retryCount, e.message)
            if (delayMs != -1L) {
                log("Retrying in ${delayMs/1000}s (Attempt ${retryCount + 1})")
                _uploadProgress.value = UploadProgressState.Retrying(delayMs, retryCount + 1)
                repository.update(repository.getUpload(dbId)!!.copy(status = "RETRYING", retryCount = retryCount + 1))
                
                delay(delayMs)
                performUpload(dbId, candidate, retryCount + 1)
            } else {
                log("Max retries exceeded.")
                repository.update(repository.getUpload(dbId)!!.copy(status = "FAILED", lastError = e.message))
                _uploadProgress.value = UploadProgressState.Error("Upload Failed after retries: ${e.message}")
                
                // Learn from Failure
                learningAgent.recordOutcome(
                     SystemUtils.getNetworkStatus(com.antigravity.agenticupload.App.context!!),
                     candidate.size,
                     0,
                     false
                )
            }
        }
    }

    private fun log(msg: String) {
        logList.add(msg)
        _logs.value = logList
    }

    sealed class UploadCheckState {
        data class Invalid(val reason: String) : UploadCheckState()
        data class Deferred(val reason: String) : UploadCheckState()
        data class Ready(val candidate: UploadCandidate, val confidence: Int, val decision: UploadDecisionAgent.Decision) : UploadCheckState()
    }

    sealed class UploadProgressState {
        object Idle : UploadProgressState()
        data class Uploading(val progress: Int, val etaMs: Long, val message: String) : UploadProgressState()
        data class Retrying(val delayMs: Long, val attempt: Int) : UploadProgressState()
        object Completed : UploadProgressState()
        data class Error(val message: String) : UploadProgressState()
    }
}
