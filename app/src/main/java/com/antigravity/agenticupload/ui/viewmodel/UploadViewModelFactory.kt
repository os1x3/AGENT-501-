package com.antigravity.agenticupload.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import com.antigravity.agenticupload.data.remote.RealUploadService
import com.antigravity.agenticupload.data.repository.UploadRepository
import com.antigravity.agenticupload.domain.agents.*

class UploadViewModelFactory(
    private val repository: UploadRepository,
    private val fileValidationAgent: FileValidationAgent,
    private val uploadDecisionAgent: UploadDecisionAgent,
    private val retryRecoveryAgent: RetryRecoveryAgent,
    private val confidenceAgent: ConfidenceAgent,
    private val learningAgent: LearningAgent,
    private val progressAgent: ProgressAgent,
    private val uploadService: RealUploadService
) : ViewModelProvider.Factory {

    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(UploadViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return UploadViewModel(
                repository,
                fileValidationAgent,
                uploadDecisionAgent,
                retryRecoveryAgent,
                confidenceAgent,
                learningAgent,
                progressAgent,
                uploadService
            ) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}
