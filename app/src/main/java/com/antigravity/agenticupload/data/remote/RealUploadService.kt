package com.antigravity.agenticupload.data.remote

import android.content.Context
import android.net.Uri
import com.antigravity.agenticupload.domain.agents.ProgressAgent
import okhttp3.MultipartBody
import okhttp3.OkHttpClient
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import java.io.IOException
import java.util.concurrent.TimeUnit

class RealUploadService(private val context: Context) {

    // Ideally injected, but creating here for simplicity in this refactor
    private val api: FileUploadApi

    init {
        val logging = HttpLoggingInterceptor().apply {
            level = HttpLoggingInterceptor.Level.BODY // Use BASIC or HEADERS to reduce log noise if needed
        }
        
        val client = OkHttpClient.Builder()
            .addInterceptor(logging)
            .connectTimeout(60, TimeUnit.SECONDS)
            .writeTimeout(60, TimeUnit.SECONDS)
            .readTimeout(60, TimeUnit.SECONDS)
            .build()

        val retrofit = Retrofit.Builder()
            .baseUrl("https://httpbin.org")
            .client(client)
            .addConverterFactory(GsonConverterFactory.create())
            .build()

        api = retrofit.create(FileUploadApi::class.java)
    }

    suspend fun uploadFile(
        uri: Uri,
        fileName: String,
        mimeType: String,
        fileSize: Long,
        onProgress: (Long) -> Unit
    ) {
        val contentResolver = context.contentResolver
        
        // Create streaming request body
        val requestBody = ProgressRequestBody(
            contentResolver,
            uri,
            mimeType,
            fileSize,
            onProgress
        )

        val part = MultipartBody.Part.createFormData("file", fileName, requestBody)

        val response = api.uploadFile(part)

        if (!response.isSuccessful) {
            throw IOException("Upload Failed: HTTP ${response.code()} ${response.message()}")
        }
    }
}
