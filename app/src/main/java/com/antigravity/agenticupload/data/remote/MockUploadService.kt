package com.antigravity.agenticupload.data.remote

import kotlinx.coroutines.delay
import java.io.IOException
import kotlin.random.Random

// Simulates a network upload
class MockUploadService {

    // Returns true if success, throws exception if fail
    suspend fun uploadFile(
        fileName: String,
        fileSize: Long,
        onProgress: (Long) -> Unit
    ) {
        val chunkSize = 1024 * 1024 // 1MB chunks
        var uploaded = 0L
        
        // Simulate network speed (randomness)
        while (uploaded < fileSize) {
            delay(500) // Artificial latency
            
            // Random failure simulation (1 in 50 chance per chunk)
            if (Random.nextInt(100) < 2) { 
                throw IOException("Simulated Network Error")
            }

            uploaded += chunkSize
            if (uploaded > fileSize) uploaded = fileSize
            
            onProgress(uploaded)
        }
    }
}
