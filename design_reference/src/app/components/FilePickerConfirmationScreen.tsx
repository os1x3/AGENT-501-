import { motion } from "motion/react";
import { FileText, Image as ImageIcon, Video, Music, File, ArrowLeft, Eye, RefreshCw } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

interface FilePickerConfirmationScreenProps {
  file: {
    name: string;
    size: number;
    type: string;
  };
  onBack: () => void;
  onPreview: () => void;
  onChangeFile: () => void;
  onContinue: () => void;
}

export function FilePickerConfirmationScreen({
  file,
  onBack,
  onPreview,
  onChangeFile,
  onContinue,
}: FilePickerConfirmationScreenProps) {
  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return ImageIcon;
    if (type.startsWith("video/")) return Video;
    if (type.startsWith("audio/")) return Music;
    if (type.includes("pdf") || type.includes("document")) return FileText;
    return File;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const FileIcon = getFileIcon(file.type);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="p-4 md:p-6 flex items-center gap-4 border-b border-border/50">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-lg text-foreground">File Selected</h2>
          <p className="text-xs text-muted-foreground">Review your selection</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* File Card */}
            <Card className="p-6 mb-6 shadow-lg border border-border/50">
              <div className="flex items-start gap-4">
                {/* File Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <FileIcon className="w-8 h-8 text-primary" />
                  </div>
                </motion.div>

                {/* File Info */}
                <div className="flex-1 min-w-0">
                  <motion.h3
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="text-base text-foreground mb-2 truncate"
                  >
                    {file.name}
                  </motion.h3>

                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
                      <span>{file.type || "Unknown type"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-block w-2 h-2 rounded-full bg-accent"></span>
                      <span>{formatFileSize(file.size)}</span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="mt-4 pt-4 border-t border-border/50 grid grid-cols-2 gap-4"
              >
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Format</p>
                  <p className="text-sm text-foreground">{file.type.split("/")[1]?.toUpperCase() || "N/A"}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Size</p>
                  <p className="text-sm text-foreground">{formatFileSize(file.size)}</p>
                </div>
              </motion.div>
            </Card>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-3"
            >
              {/* Preview Button (for images/videos) */}
              {file.type.startsWith("image/") && (
                <Button
                  onClick={onPreview}
                  variant="outline"
                  size="lg"
                  className="w-full h-12 rounded-xl border-2 hover:bg-muted/50"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Preview File
                </Button>
              )}

              {/* Change File Button */}
              <Button
                onClick={onChangeFile}
                variant="outline"
                size="lg"
                className="w-full h-12 rounded-xl border-2 hover:bg-muted/50"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Change File
              </Button>

              {/* Continue Button */}
              <Button
                onClick={onContinue}
                size="lg"
                className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              >
                Continue
              </Button>
            </motion.div>

            {/* Helper Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-xs text-center text-muted-foreground mt-4"
            >
              Our AI will validate and optimize your file before upload
            </motion.p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
