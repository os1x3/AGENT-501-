package com.antigravity.agenticupload.data.local

import androidx.lifecycle.LiveData
import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Update

@Dao
interface UploadDao {
    @Query("SELECT * FROM uploads ORDER BY addedTimestamp DESC")
    fun getAllUploads(): LiveData<List<UploadEntity>>

    @Query("SELECT * FROM uploads WHERE id = :id")
    suspend fun getUploadById(id: Long): UploadEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertUpload(upload: UploadEntity): Long

    @Update
    suspend fun updateUpload(upload: UploadEntity)

    @Query("DELETE FROM uploads WHERE id = :id")
    suspend fun deleteUpload(id: Long)

    @Insert
    suspend fun insertHistory(history: UploadHistoryEntity)

    @Query("SELECT * FROM upload_history WHERE isSuccess = 0 ORDER BY timestamp DESC LIMIT 10")
    suspend fun getRecentFailures(): List<UploadHistoryEntity>

}
