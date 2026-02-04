import { motion } from "motion/react";
import { ArrowLeft, Upload, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

interface FilePreviewScreenProps {
  file: {
    name: string;
    size: number;
    type: string;
    url?: string;
  };
  aiConfidence: number;
  onBack: () => void;
  onStartUpload: () => void;
}

export function FilePreviewScreen({
  file,
  aiConfidence,
  onBack,
  onStartUpload,
}: FilePreviewScreenProps) {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return "text-accent";
    if (score >= 60) return "text-secondary";
    return "text-destructive";
  };

  const getConfidenceMessage = (score: number) => {
    if (score >= 80) return "File looks great!";
    if (score >= 60) return "File is acceptable";
    return "File may have issues";
  };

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
          <h2 className="text-lg text-foreground">File Preview</h2>
          <p className="text-xs text-muted-foreground">AI validation complete</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto px-4 py-6">
        <div className="w-full max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Preview */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {/* Image Preview */}
              {file.type.startsWith("image/") && file.url ? (
                <Card className="overflow-hidden shadow-lg border border-border/50">
                  <div className="aspect-video bg-muted/30 flex items-center justify-center">
                    <ImageWithFallback
                      src={file.url}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Card>
              ) : (
                <Card className="aspect-video bg-gradient-to-br from-muted/50 to-muted/30 flex items-center justify-center shadow-lg border border-border/50">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-10 h-10 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground">Preview not available</p>
                  </div>
                </Card>
              )}

              {/* File Metadata Card */}
              <Card className="p-6 shadow-lg border border-border/50">
                <h3 className="text-base text-foreground mb-4">File Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Name</span>
                    <span className="text-sm text-foreground truncate max-w-[200px]">{file.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Type</span>
                    <span className="text-sm text-foreground">{file.type}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Size</span>
                    <span className="text-sm text-foreground">{formatFileSize(file.size)}</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Right Column - AI Analysis */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              {/* AI Confidence Score */}
              <Card className="p-6 shadow-lg border border-border/50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base text-foreground mb-1">AI Confidence Score</h3>
                    <p className="text-xs text-muted-foreground">
                      File validation and quality assessment
                    </p>
                  </div>
                </div>

                {/* Circular Progress */}
                <div className="relative mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="w-32 h-32 mx-auto relative"
                  >
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {/* Background Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted/30"
                      />
                      {/* Progress Circle */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeLinecap="round"
                        className={getConfidenceColor(aiConfidence)}
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - aiConfidence / 100)}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - aiConfidence / 100) }}
                        transition={{ duration: 1, delay: 0.6 }}
                        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className={`text-3xl ${getConfidenceColor(aiConfidence)}`}
                        >
                          {aiConfidence}
                        </motion.div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className={`text-center text-sm mt-4 ${getConfidenceColor(aiConfidence)}`}
                  >
                    {getConfidenceMessage(aiConfidence)}
                  </motion.p>
                </div>

                {/* Progress Bar Alternative */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Quality Score</span>
                    <span className={getConfidenceColor(aiConfidence)}>{aiConfidence}%</span>
                  </div>
                  <Progress value={aiConfidence} className="h-2" />
                </div>
              </Card>

              {/* AI Insights */}
              <Card className="p-6 shadow-lg border border-border/50">
                <h3 className="text-base text-foreground mb-4">AI Insights</h3>
                <div className="space-y-3">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground">File format validated</p>
                      <p className="text-xs text-muted-foreground">Compatible with upload system</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground">Size within limits</p>
                      <p className="text-xs text-muted-foreground">Optimal for upload</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    className="flex items-start gap-3"
                  >
                    {aiConfidence >= 80 ? (
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm text-foreground">Network optimized</p>
                      <p className="text-xs text-muted-foreground">Ready for reliable transfer</p>
                    </div>
                  </motion.div>
                </div>
              </Card>

              {/* Upload Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Button
                  onClick={onStartUpload}
                  size="lg"
                  className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Start Smart Upload
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
