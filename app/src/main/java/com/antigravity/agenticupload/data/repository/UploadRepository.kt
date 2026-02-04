package com.antigravity.agenticupload.data.repository

import androidx.lifecycle.LiveData
import com.antigravity.agenticupload.data.local.UploadDao
import com.antigravity.agenticupload.data.local.UploadEntity

class UploadRepository(private val uploadDao: UploadDao) {

    val allUploads: LiveData<List<UploadEntity>> = uploadDao.getAllUploads()

    suspend fun insert(upload: UploadEntity): Long {
        return uploadDao.insertUpload(upload)
    }

    suspend fun update(upload: UploadEntity) {
        uploadDao.updateUpload(upload)
    }

    suspend fun getUpload(id: Long): UploadEntity? {
        return uploadDao.getUploadById(id)
    }
    
    suspend fun delete(id: Long) {
        uploadDao.deleteUpload(id)
    }
}
