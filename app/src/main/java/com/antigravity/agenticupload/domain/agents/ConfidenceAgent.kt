package com.antigravity.agenticupload.domain.agents

class ConfidenceAgent {

    // Returns a score 0-100
    fun calculateReadiness(
        network: NetworkStatus,
        device: DeviceStatus,
        fileValues: Map<String, Any> // Generic bucket for other factors
    ): Int {
        var score = 100

        // Network Factor
        if (!network.isConnected) return 0
        if (!network.isWifi) score -= 20
        if (network.signalStrength < 3) score -= (3 - network.signalStrength) * 15

        // Battery Factor
        if (!device.isCharging) {
            if (device.batteryLevel < 20) score -= 40
            else if (device.batteryLevel < 50) score -= 10
        }

        return score.coerceIn(0, 100)
    }
}
