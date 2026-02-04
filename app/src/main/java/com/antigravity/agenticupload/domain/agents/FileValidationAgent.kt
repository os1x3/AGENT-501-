package com.antigravity.agenticupload.domain.agents

import com.antigravity.agenticupload.domain.model.UploadCandidate

class FileValidationAgent {

    companion object {
        const val MAX_FILE_SIZE = 50 * 1024 * 1024 // 50 MB
    }

    sealed class ValidationResult {
        object Valid : ValidationResult()
        data class Invalid(val reason: String) : ValidationResult()
    }

    fun validate(candidate: UploadCandidate): ValidationResult {
        if (candidate.size > MAX_FILE_SIZE) {
            return ValidationResult.Invalid("File too large. Max size is 50MB.")
        }

        val allowedTypes = listOf("image/jpeg", "image/png", "application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "video/mp4")
        if (!allowedTypes.contains(candidate.mimeType)) {
             // Basic check with exact match for now, could be smarter
             // Relaxed check for demonstration if mimeType is null or varying
             if (candidate.mimeType.isNotEmpty() && !candidate.mimeType.startsWith("image/") && !candidate.mimeType.startsWith("video/") && !candidate.mimeType.contains("pdf")) {
                 return ValidationResult.Invalid("Unsupported file type: ${candidate.mimeType}")
             }
        }

        return ValidationResult.Valid
    }
}
