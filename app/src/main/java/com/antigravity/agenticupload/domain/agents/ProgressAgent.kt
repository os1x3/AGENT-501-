package com.antigravity.agenticupload.domain.agents

class ProgressAgent {
    
    private var startTime: Long = 0
    private var initialBytes: Long = 0

    fun startTracking(startTimeMsg: Long = System.currentTimeMillis(), startBytes: Long = 0) {
        this.startTime = startTimeMsg
        this.initialBytes = startBytes
    }

    // Returns Pair(ProgressPercent, ETAMillis)
    fun calculateProgress(currentBytes: Long, totalBytes: Long): Pair<Int, Long> {
        if (totalBytes <= 0) return Pair(0, 0)

        val progress = ((currentBytes.toDouble() / totalBytes) * 100).toInt()
        
        val now = System.currentTimeMillis()
        val duration = now - startTime
        val bytesMain = currentBytes - initialBytes

        if (bytesMain <= 0 || duration <= 0) return Pair(progress, 0)

        val speed = bytesMain.toDouble() / duration // bytes per ms
        
        val remainingBytes = totalBytes - currentBytes
        val eta = (remainingBytes / speed).toLong()

        return Pair(progress, eta)
    }
}
