import { useState, useEffect } from "react";
import { HomeScreen } from "@/app/components/HomeScreen";
import { FilePickerConfirmationScreen } from "@/app/components/FilePickerConfirmationScreen";
import { FilePreviewScreen } from "@/app/components/FilePreviewScreen";
import { UploadProgressScreen } from "@/app/components/UploadProgressScreen";
import { RetryRecoveryScreen } from "@/app/components/RetryRecoveryScreen";
import { UploadResultScreen } from "@/app/components/UploadResultScreen";
import { ScreenNavigator } from "@/app/components/ScreenNavigator";
import { WelcomeOverlay } from "@/app/components/WelcomeOverlay";

type Screen =
  | "home"
  | "file-picker"
  | "file-preview"
  | "uploading"
  | "retry-recovery"
  | "result-success"
  | "result-failure";

interface FileData {
  name: string;
  size: number;
  type: string;
  url?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [selectedFile, setSelectedFile] = useState<FileData | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState("0 MB/s");
  const [timeRemaining, setTimeRemaining] = useState("Calculating...");
  const [uploadStatus, setUploadStatus] = useState("Preparing upload...");
  const [networkStatus, setNetworkStatus] = useState<"good" | "slow" | "disconnected">("good");
  const [showNetworkWarning, setShowNetworkWarning] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [aiConfidence, setAiConfidence] = useState(85);
  const [isDark, setIsDark] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  // Mock file upload simulation
  useEffect(() => {
    if (currentScreen === "uploading" && uploadProgress < 100) {
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          const next = prev + Math.random() * 8;
          return next > 100 ? 100 : next;
        });

        // Update upload speed
        const speeds = ["1.2 MB/s", "2.5 MB/s", "3.1 MB/s", "1.8 MB/s", "2.9 MB/s"];
        setUploadSpeed(speeds[Math.floor(Math.random() * speeds.length)]);

        // Update status messages
        const statuses = [
          "Analyzing network...",
          "Uploading securely...",
          "Optimizing transfer...",
          "Processing chunks...",
          "Validating integrity...",
        ];
        setUploadStatus(statuses[Math.floor(Math.random() * statuses.length)]);

        // Simulate network conditions
        const networkStates: ("good" | "slow" | "disconnected")[] = ["good", "good", "good", "slow"];
        const randomNetwork = networkStates[Math.floor(Math.random() * networkStates.length)];
        setNetworkStatus(randomNetwork);
        setShowNetworkWarning(randomNetwork === "slow");

        // Occasionally trigger retry screen
        if (Math.random() > 0.95 && uploadProgress > 30 && uploadProgress < 70) {
          setCurrentScreen("retry-recovery");
          setTimeout(() => {
            setCurrentScreen("uploading");
          }, 3000);
        }

        return () => clearInterval(interval);
      }, 500);

      return () => clearInterval(interval);
    }

    if (uploadProgress >= 100 && currentScreen === "uploading") {
      setTimeout(() => {
        setUploadSuccess(Math.random() > 0.2); // 80% success rate
        setCurrentScreen(uploadSuccess ? "result-success" : "result-failure");
      }, 1000);
    }
  }, [currentScreen, uploadProgress]);

  // Update time remaining
  useEffect(() => {
    if (uploadProgress > 0 && uploadProgress < 100) {
      const remaining = Math.ceil((100 - uploadProgress) / 5);
      setTimeRemaining(`${remaining}s`);
    }
  }, [uploadProgress]);

  // Handle file selection (mock)
  const handleSelectFile = () => {
    // Create a mock file
    const mockFile: FileData = {
      name: "vacation_photo_2026.jpg",
      size: 3547281, // ~3.5 MB
      type: "image/jpeg",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    };
    setSelectedFile(mockFile);
    setAiConfidence(Math.floor(Math.random() * 30) + 70); // 70-100
    setCurrentScreen("file-picker");
  };

  const handleChangeFile = () => {
    // Simulate changing to a different file
    const mockFiles: FileData[] = [
      {
        name: "presentation_final.pdf",
        size: 2457821,
        type: "application/pdf",
      },
      {
        name: "project_demo.mp4",
        size: 15728640,
        type: "video/mp4",
      },
      {
        name: "document.docx",
        size: 524288,
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      },
      {
        name: "beach_sunset.jpg",
        size: 4194304,
        type: "image/jpeg",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop",
      },
    ];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    setSelectedFile(randomFile);
    setAiConfidence(Math.floor(Math.random() * 30) + 70);
  };

  const handleBack = () => {
    setCurrentScreen("home");
    setSelectedFile(null);
    setUploadProgress(0);
  };

  const handleContinue = () => {
    setCurrentScreen("file-preview");
  };

  const handlePreview = () => {
    setCurrentScreen("file-preview");
  };

  const handleStartUpload = () => {
    setUploadProgress(0);
    setCurrentScreen("uploading");
  };

  const handleRetry = () => {
    setUploadProgress(0);
    setUploadSuccess(false);
    setCurrentScreen("uploading");
  };

  const handleBackHome = () => {
    setCurrentScreen("home");
    setSelectedFile(null);
    setUploadProgress(0);
    setUploadSuccess(false);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  // Handle screen navigation from navigator
  const handleNavigate = (screenId: string) => {
    // Ensure we have a file for screens that need it
    if (!selectedFile && screenId !== "home") {
      handleSelectFile();
    }
    setCurrentScreen(screenId as Screen);
  };

  const availableScreens = [
    { id: "home", label: "🏠 Home Screen" },
    { id: "file-picker", label: "📁 File Picker" },
    { id: "file-preview", label: "👁️ File Preview" },
    { id: "uploading", label: "⬆️ Upload Progress" },
    { id: "retry-recovery", label: "🔄 Retry & Recovery" },
    { id: "result-success", label: "✅ Success Result" },
    { id: "result-failure", label: "⚠️ Failure Result" },
  ];

  return (
    <div className="antialiased">
      {currentScreen === "home" && (
        <HomeScreen
          onSelectFile={handleSelectFile}
          onToggleTheme={toggleTheme}
          isDark={isDark}
        />
      )}

      {currentScreen === "file-picker" && selectedFile && (
        <FilePickerConfirmationScreen
          file={selectedFile}
          onBack={handleBack}
          onPreview={handlePreview}
          onChangeFile={handleChangeFile}
          onContinue={handleContinue}
        />
      )}

      {currentScreen === "file-preview" && selectedFile && (
        <FilePreviewScreen
          file={selectedFile}
          aiConfidence={aiConfidence}
          onBack={() => setCurrentScreen("file-picker")}
          onStartUpload={handleStartUpload}
        />
      )}

      {currentScreen === "uploading" && selectedFile && (
        <UploadProgressScreen
          fileName={selectedFile.name}
          progress={Math.floor(uploadProgress)}
          uploadSpeed={uploadSpeed}
          timeRemaining={timeRemaining}
          status={uploadStatus}
          networkStatus={networkStatus}
          showNetworkWarning={showNetworkWarning}
        />
      )}

      {currentScreen === "retry-recovery" && selectedFile && (
        <RetryRecoveryScreen
          fileName={selectedFile.name}
          currentProgress={Math.floor(uploadProgress)}
        />
      )}

      {currentScreen === "result-success" && selectedFile && (
        <UploadResultScreen
          success={true}
          fileName={selectedFile.name}
          fileSize={formatFileSize(selectedFile.size)}
          uploadTime="12s"
          onBackHome={handleBackHome}
        />
      )}

      {currentScreen === "result-failure" && selectedFile && (
        <UploadResultScreen
          success={false}
          fileName={selectedFile.name}
          fileSize={formatFileSize(selectedFile.size)}
          failureReason="Network connection was lost during upload"
          aiRecommendations={[
            "Switch to Wi-Fi for a more stable connection",
            "Try uploading during off-peak hours",
            "Consider compressing the file to reduce size",
          ]}
          onBackHome={handleBackHome}
          onRetry={handleRetry}
        />
      )}

      <ScreenNavigator
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        availableScreens={availableScreens}
      />
      
      <WelcomeOverlay isOpen={showWelcome} onClose={() => setShowWelcome(false)} />
    </div>
  );
}