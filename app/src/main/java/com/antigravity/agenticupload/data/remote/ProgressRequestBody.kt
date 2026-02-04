package com.antigravity.agenticupload.data.remote

import android.content.ContentResolver
import android.net.Uri
import okhttp3.MediaType
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.RequestBody
import okio.BufferedSink
import okio.source
import java.io.IOException

class ProgressRequestBody(
    private val contentResolver: ContentResolver,
    private val uri: Uri,
    private val contentType: String,
    private val fileSize: Long,
    private val onProgress: (Long) -> Unit
) : RequestBody() {

    override fun contentType(): MediaType? {
        return contentType.toMediaTypeOrNull()
    }

    override fun contentLength(): Long {
        return fileSize
    }

    override fun writeTo(sink: BufferedSink) {
        // Source from InputStream (Device Storage)
        val inputStream = contentResolver.openInputStream(uri)
            ?: throw IOException("Could not open stream for $uri")

        inputStream.use { stream ->
            val source = stream.source()
            var totalBytesWritten = 0L
            
            // Buffer size, e.g., 2KB or keep default which okio handles well
            // We manually read/write to count
            val buffer = okio.Buffer()
            var readCount: Long

            while (source.read(buffer, 2048).also { readCount = it } != -1L) {
                sink.write(buffer, readCount)
                totalBytesWritten += readCount
                onProgress(totalBytesWritten)
            }
        }
    }
}
