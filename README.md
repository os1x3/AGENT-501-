# Agentic AI-Enhanced File Upload App

This Android application implements a robust, autonomous file uploading system using "Agentic AI" logic.

## 🧠 Core Agents

1.  **FileValidationAgent**: Enforces size limits (50MB) and MIME types (Images, PDFs, Videos).
2.  **ConfidenceAgent**: Calculates a "Readiness Score" (0-100) based on Network (WiFi/Signal), Battery, and Device Storage.
3.  **UploadDecisionAgent**: deterministically decides strategy:
    *   `UploadNow`: Conditions are good.
    *   `Defer`: No network or critical battery.
    *   `ChunkedUpload`: (Suggested) for large files.
4.  **RetryRecoveryAgent**: Handles failures with exponential backoff (2s, 4s, 8s...).
5.  **ProgressAgent**: Tracks real-time bytes, speed, and ETA.

## 🏗 Architecture

*   **MVVM**: `UploadViewModel` manages UI state and Agent coordination.
*   **Clean Architecture**: 
    *   `domain/agents`: Pure logic.
    *   `data/repository`: Data access.
    *   `data/local`: Room Database.
*   **Tech Stack**: Kotlin, Coroutines, Room, LiveData, ViewBinding.

## 🚀 How to Run

1.  Open this project in **Android Studio**.
2.  Allow Gradle to sync (it will generate the Wrapper and dependencies).
3.  Run on an Emulator or Physical Device.
4.  **Usage**:
    *   Click "Select File".
    *   Observe the "Readiness Score" and "Strategy".
    *   Click "Start Upload".
    *   The **RealUploadService** will upload the file to `https://httpbin.org/post`.

## 🧪 Testing Recovery
*   Turn off WiFi mid-upload to trigger a failure.
*   Watch the status change to "Retrying..." and see the exponential backoff delay.

