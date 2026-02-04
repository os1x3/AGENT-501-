package com.antigravity.agenticupload.data.local

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "upload_history")
data class UploadHistoryEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val networkType: String, // WIFI, MOBILE
    val signalStrength: Int,
    val fileSize: Long,
    val durationMs: Long,
    val isSuccess: Boolean,
    val timestamp: Long = System.currentTimeMillis()
)
