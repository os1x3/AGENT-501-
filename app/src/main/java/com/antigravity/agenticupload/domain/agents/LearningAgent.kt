package com.antigravity.agenticupload.domain.agents

import com.antigravity.agenticupload.data.local.UploadDao
import com.antigravity.agenticupload.data.local.UploadHistoryEntity

class LearningAgent(private val uploadDao: UploadDao) {

    // Returns a modifier for the readiness score (-100 to 0)
    suspend fun evaluateHistory(networkType: String): Int {
        val failures = uploadDao.getRecentFailures()
        
        // Count failures on this network type in the last 24 hours
        val recentRelevantFailures = failures.filter { 
            it.networkType == networkType && 
            (System.currentTimeMillis() - it.timestamp) < 24 * 60 * 60 * 1000 
        }

        if (recentRelevantFailures.size >= 3) {
            return -50 // Heavy penalty if multiple recent failures on this network
        }
        if (recentRelevantFailures.isNotEmpty()) {
            return -20 // Slight penalty
        }
        
        return 0
    }

    suspend fun recordOutcome(
        networkStatus: NetworkStatus,
        fileSize: Long,
        durationMs: Long,
        dataSuccess: Boolean
    ) {
        val type = if (networkStatus.isWifi) "WIFI" else "MOBILE"
        val history = UploadHistoryEntity(
            networkType = type,
            signalStrength = networkStatus.signalStrength,
            fileSize = fileSize,
            durationMs = durationMs,
            isSuccess = dataSuccess
        )
        uploadDao.insertHistory(history)
    }
}
