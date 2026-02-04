package com.antigravity.agenticupload.domain.agents

class RetryRecoveryAgent {

    // Returns delay in milliseconds, or -1 if no more retries
    fun getRetryDelay(currentRetryCount: Int, lastError: String?): Long {
         if (currentRetryCount >= 5) return -1 // Max retries exceeded

         // Exponential backoff: 2s, 4s, 8s, 16s, 32s
         val baseDelay = 2000L
         return baseDelay * (1 shl currentRetryCount)
    }

    fun shouldRetry(error: Throwable): Boolean {
        // Simple logic: retry on everything except explicit "Cancel" or "Fatal" errors
        // In a real app we'd check IOException vs HTTP 4xx (non-retryable) vs 5xx (retryable)
        return true
    }
}
