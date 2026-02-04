package com.antigravity.agenticupload.ui

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.provider.OpenableColumns
import android.view.View
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.app.AppCompatDelegate
import androidx.lifecycle.ViewModelProvider
import com.antigravity.agenticupload.data.local.AppDatabase
import com.antigravity.agenticupload.data.remote.RealUploadService
import com.antigravity.agenticupload.data.repository.UploadRepository
import com.antigravity.agenticupload.databinding.ActivityMainBinding
import com.antigravity.agenticupload.databinding.LayoutFilePickerBinding
import com.antigravity.agenticupload.databinding.LayoutFilePreviewBinding
import com.antigravity.agenticupload.databinding.LayoutHomeBinding
import com.antigravity.agenticupload.databinding.LayoutResultBinding
import com.antigravity.agenticupload.databinding.LayoutRetryRecoveryBinding
import com.antigravity.agenticupload.databinding.LayoutUploadProgressBinding
import com.antigravity.agenticupload.domain.agents.*
import com.antigravity.agenticupload.domain.model.UploadCandidate
import com.antigravity.agenticupload.ui.viewmodel.UploadViewModel
import com.antigravity.agenticupload.ui.viewmodel.UploadViewModelFactory
import com.antigravity.agenticupload.utils.SystemUtils

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private lateinit var viewModel: UploadViewModel
    
    // View Bindings for included layouts
    private lateinit var homeBinding: LayoutHomeBinding
    private lateinit var filePickerBinding: LayoutFilePickerBinding
    private lateinit var filePreviewBinding: LayoutFilePreviewBinding
    private lateinit var uploadProgressBinding: LayoutUploadProgressBinding
    private lateinit var retryBinding: LayoutRetryRecoveryBinding
    private lateinit var resultBinding: LayoutResultBinding

    // State
    private var currentScreen = Screen.HOME
    private var isDark = false

    // Screen Enum
    enum class Screen {
        HOME, FILE_PICKER, FILE_PREVIEW, UPLOADING, RETRY_RECOVERY, RESULT_SUCCESS, RESULT_FAILURE
    }

    private val selectFileLauncher = registerForActivityResult(ActivityResultContracts.GetContent()) { uri: Uri? ->
        uri?.let { processSelectedFile(it) }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupDependencies()
        setupBindings() // Bind specific layouts
        setupListeners()
        observeViewModel()
        
        // Initial UI State
        updateUI()
    }

    private fun setupDependencies() {
        val db = AppDatabase.getDatabase(this)
        val repository = UploadRepository(db.uploadDao())
        
        val factory = UploadViewModelFactory(
            repository,
            FileValidationAgent(),
            UploadDecisionAgent(),
            RetryRecoveryAgent(),
            ConfidenceAgent(),
            LearningAgent(db.uploadDao()),
            ProgressAgent(),
            RealUploadService(this)
        )
        
        viewModel = ViewModelProvider(this, factory)[UploadViewModel::class.java]
    }

    private fun setupBindings() {
        homeBinding = binding.layoutHome
        filePickerBinding = binding.layoutFilePicker
        filePreviewBinding = binding.layoutFilePreview
        uploadProgressBinding = binding.layoutUploadProgress
        retryBinding = binding.layoutRetryRecovery
        resultBinding = binding.layoutResult
    }

    private fun setupListeners() {
        // Home
        homeBinding.btnSelectFile.setOnClickListener { 
            selectFileLauncher.launch("*/*")
        }
        homeBinding.btnThemeToggle.setOnClickListener { toggleTheme() }

        // File Picker
        filePickerBinding.btnContinue.setOnClickListener { 
             // Logic check happens during selection, so if we are here, we are good or deferred.
             // If deferred, we might want to show that. For now, assume good to go to preview.
             navigateTo(Screen.FILE_PREVIEW) 
        }
        filePickerBinding.btnChangeFile.setOnClickListener { selectFileLauncher.launch("*/*") }
        filePickerBinding.btnBack.setOnClickListener { navigateTo(Screen.HOME) }

        // Preview
        filePreviewBinding.btnStartUpload.setOnClickListener { 
             val state = viewModel.currentUploadCheck.value
             if (state is UploadViewModel.UploadCheckState.Ready) {
                 viewModel.startUpload(state.candidate)
             }
        }
        filePreviewBinding.btnBackFromPreview.setOnClickListener { navigateTo(Screen.FILE_PICKER) }

        // Result
        resultBinding.btnHome.setOnClickListener { navigateTo(Screen.HOME) }
        resultBinding.btnRetry.setOnClickListener { 
             val state = viewModel.currentUploadCheck.value
             if (state is UploadViewModel.UploadCheckState.Ready) {
                 viewModel.startUpload(state.candidate)
             }
        }
    }

    private fun observeViewModel() {
        viewModel.currentUploadCheck.observe(this) { state ->
            when (state) {
                is UploadViewModel.UploadCheckState.Ready -> {
                    // Update File Picker & Preview details
                    val candidate = state.candidate
                    filePickerBinding.tvFileName.text = candidate.name
                    filePickerBinding.tvFileSize.text = formatFileSize(candidate.size)
                    
                    filePreviewBinding.tvAiConfidence.text = "AI Confidence: ${state.confidence}%"
                    
                    navigateTo(Screen.FILE_PICKER)
                }
                is UploadViewModel.UploadCheckState.Invalid -> {
                    Toast.makeText(this, "File Invalid: ${state.reason}", Toast.LENGTH_LONG).show()
                }
                is UploadViewModel.UploadCheckState.Deferred -> {
                    Toast.makeText(this, "Upload Deferred: ${state.reason}", Toast.LENGTH_LONG).show()
                }
            }
        }

        viewModel.uploadProgress.observe(this) { state ->
            when (state) {
                is UploadViewModel.UploadProgressState.Uploading -> {
                    if (currentScreen != Screen.UPLOADING) navigateTo(Screen.UPLOADING)
                    
                    uploadProgressBinding.progressBar.progress = state.progress
                    uploadProgressBinding.tvPercent.text = "${state.progress}%"
                    uploadProgressBinding.tvStatus.text = state.message
                    uploadProgressBinding.tvTime.text = "${state.etaMs / 1000}s remaining"
                    // Speed is not explicitly in state currently, could add to ProgressAgent later
                    uploadProgressBinding.tvSpeed.text = "Uploading..."
                }
                is UploadViewModel.UploadProgressState.Retrying -> {
                    if (currentScreen != Screen.RETRY_RECOVERY) navigateTo(Screen.RETRY_RECOVERY)
                    retryBinding.tvRetryTitle.text = "Retrying in ${state.delayMs/1000}s..."
                }
                is UploadViewModel.UploadProgressState.Completed -> {
                    navigateTo(Screen.RESULT_SUCCESS)
                    resultBinding.tvResultTitle.text = "Upload Successful!"
                    resultBinding.imgResultIcon.setImageResource(android.R.drawable.checkbox_on_background)
                    resultBinding.btnRetry.visibility = View.GONE
                }
                is UploadViewModel.UploadProgressState.Error -> {
                    navigateTo(Screen.RESULT_FAILURE)
                    resultBinding.tvResultTitle.text = "Upload Failed"
                    resultBinding.tvResultSubtitle.text = state.message
                    resultBinding.imgResultIcon.setImageResource(android.R.drawable.ic_delete)
                    resultBinding.btnRetry.visibility = View.VISIBLE
                }
                is UploadViewModel.UploadProgressState.Idle -> { }
            }
        }
    }

    private fun processSelectedFile(uri: Uri) {
        val contentResolver = applicationContext.contentResolver
        val cursor = contentResolver.query(uri, null, null, null, null)
        
        cursor?.use {
            if (it.moveToFirst()) {
                val nameIndex = it.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                val sizeIndex = it.getColumnIndex(OpenableColumns.SIZE)
                
                val name = if (nameIndex != -1) it.getString(nameIndex) else "Unknown"
                val size = if (sizeIndex != -1) it.getLong(sizeIndex) else 0L
                val mimeType = contentResolver.getType(uri) ?: "application/octet-stream"

                val candidate = UploadCandidate(uri, name, size, mimeType)
                
                val network = SystemUtils.getNetworkStatus(this)
                val device = SystemUtils.getDeviceStatus(this)

                viewModel.onFileSelected(candidate, network, device)
            }
        }
    }

    private fun navigateTo(screen: Screen) {
        currentScreen = screen
        updateUI()
    }

    private fun updateUI() {
        binding.layoutHome.root.visibility = View.GONE
        binding.layoutFilePicker.root.visibility = View.GONE
        binding.layoutFilePreview.root.visibility = View.GONE
        binding.layoutUploadProgress.root.visibility = View.GONE
        binding.layoutRetryRecovery.root.visibility = View.GONE
        binding.layoutResult.root.visibility = View.GONE

        when (currentScreen) {
            Screen.HOME -> binding.layoutHome.root.visibility = View.VISIBLE
            Screen.FILE_PICKER -> binding.layoutFilePicker.root.visibility = View.VISIBLE
            Screen.FILE_PREVIEW -> binding.layoutFilePreview.root.visibility = View.VISIBLE
            Screen.UPLOADING -> binding.layoutUploadProgress.root.visibility = View.VISIBLE
            Screen.RETRY_RECOVERY -> binding.layoutRetryRecovery.root.visibility = View.VISIBLE
            Screen.RESULT_SUCCESS, Screen.RESULT_FAILURE -> binding.layoutResult.root.visibility = View.VISIBLE
        }
    }

    private fun toggleTheme() {
        isDark = !isDark
        val mode = if (isDark) AppCompatDelegate.MODE_NIGHT_YES else AppCompatDelegate.MODE_NIGHT_NO
        AppCompatDelegate.setDefaultNightMode(mode)
    }

    private fun formatFileSize(bytes: Long): String {
        return when {
            bytes < 1024 -> "$bytes B"
            bytes < 1024 * 1024 -> "%.2f KB".format(bytes / 1024f)
            else -> "%.2f MB".format(bytes / (1024 * 1024f))
        }
    }
}
