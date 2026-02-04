package com.antigravity.agenticupload.domain.agents

data class NetworkStatus(
    val isConnected: Boolean,
    val isWifi: Boolean,
    val signalStrength: Int // 0-4
)

data class DeviceStatus(
    val batteryLevel: Int, // 0-100
    val isCharging: Boolean,
    val storageAvailable: Long
)

class UploadDecisionAgent {

    sealed class Decision {
        object UploadNow : Decision()
        object CompressFirst : Decision()
        data class Defer(val reason: String) : Decision()
        object ChunkedUpload : Decision() // For large files
    }

    fun makeDecision(fileSize: Long, network: NetworkStatus, device: DeviceStatus): Decision {
        if (!network.isConnected) {
            return Decision.Defer("No internet connection")
        }

        // Battery Check
        if (!device.isCharging && device.batteryLevel < 15) {
            return Decision.Defer("Battery too low (<15%) for upload")
        }

        // Large File Strategy
        if (fileSize > 10 * 1024 * 1024) { // > 10MB
            // Prefer WiFi for large files
            if (!network.isWifi) {
                 // If signal is weak, defer
                 if (network.signalStrength < 2) {
                     return Decision.Defer("Weak mobile network for large file")
                 }
                 // If strong mobile, maybe warn, but proceed? Or compress.
                 // Let's suggest Chunked for large files to be safe
                 return Decision.ChunkedUpload
            }
             return Decision.ChunkedUpload
        }

        // Weak Network
        if (network.signalStrength < 1) {
             return Decision.Defer("Network signal too weak")
        }

        return Decision.UploadNow
    }
}
