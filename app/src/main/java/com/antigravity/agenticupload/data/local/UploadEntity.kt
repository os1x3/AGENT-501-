package com.antigravity.agenticupload.data.local

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "uploads")
data class UploadEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val fileUri: String,
    val fileName: String,
    val fileSize: Long,
    val mimeType: String,
    val status: String, // PENDING, UPLOADING, COMPLETED, FAILED, RETRYING
    val progress: Int = 0,
    val retryCount: Int = 0,
    val lastError: String? = null,
    val addedTimestamp: Long = System.currentTimeMillis()
)
