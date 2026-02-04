package com.antigravity.agenticupload.utils

import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.BatteryManager
import com.antigravity.agenticupload.domain.agents.DeviceStatus
import com.antigravity.agenticupload.domain.agents.NetworkStatus

object SystemUtils {

    fun getNetworkStatus(context: Context): NetworkStatus {
        val cm = context.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val network = cm.activeNetwork ?: return NetworkStatus(false, false, 0)
        val actNw = cm.getNetworkCapabilities(network) ?: return NetworkStatus(false, false, 0)

        val isWifi = actNw.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
        // Estimating signal strength is hard without specific permissions/APIs, assume strong for demo
        val strength = 4 

        return NetworkStatus(
            isConnected = true,
            isWifi = isWifi,
            signalStrength = strength
        )
    }

    fun getDeviceStatus(context: Context): DeviceStatus {
        val bm = context.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
        val batteryLevel = bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
        val isCharging = bm.isCharging
        
        // Simple mock for storage, assuming plenty
        val storage = 1024 * 1024 * 1024L // 1GB

        return DeviceStatus(batteryLevel, isCharging, storage)
    }
}
