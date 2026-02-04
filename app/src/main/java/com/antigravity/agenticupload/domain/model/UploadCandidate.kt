package com.antigravity.agenticupload.domain.model

import android.net.Uri

data class UploadCandidate(
    val uri: Uri,
    val name: String,
    val size: Long,
    val mimeType: String
)
