import { motion } from "motion/react";
import { CheckCircle2, AlertTriangle, Home, Upload, Wifi, Zap, FileCheck } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

interface UploadResultScreenProps {
  success: boolean;
  fileName: string;
  fileSize: string;
  uploadTime?: string;
  failureReason?: string;
  aiRecommendations?: string[];
  onBackHome: () => void;
  onRetry?: () => void;
}

export function UploadResultScreen({
  success,
  fileName,
  fileSize,
  uploadTime,
  failureReason,
  aiRecommendations,
  onBackHome,
  onRetry,
}: UploadResultScreenProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-border/50">
        <div>
          <h2 className="text-lg text-foreground">
            {success ? "Upload Complete" : "Upload Failed"}
          </h2>
          <p className="text-xs text-muted-foreground">
            {success ? "File uploaded successfully" : "Review details below"}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {success ? (
            // SUCCESS STATE
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Success Animation */}
              <Card className="p-8 shadow-lg border border-border/50 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2,
                  }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mx-auto mb-6 relative"
                >
                  <CheckCircle2 className="w-12 h-12 text-accent" />
                  
                  {/* Success Ripple */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-accent"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1, repeat: 2 }}
                  />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-2xl text-foreground mb-2"
                >
                  Upload Completed Successfully!
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-sm text-muted-foreground mb-6"
                >
                  Your file has been securely uploaded
                </motion.p>

                {/* File Details */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-muted/30 rounded-xl p-4 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">File Name</span>
                    <span className="text-sm text-foreground truncate max-w-[200px]">{fileName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">File Size</span>
                    <span className="text-sm text-foreground">{fileSize}</span>
                  </div>
                  {uploadTime && (
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">Upload Time</span>
                      <span className="text-sm text-foreground">{uploadTime}</span>
                    </div>
                  )}
                </motion.div>
              </Card>

              {/* Upload Stats Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <Card className="p-4 border border-border/50">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <FileCheck className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Status</p>
                      <p className="text-sm text-foreground">Verified</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 border border-border/50">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Wifi className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Network</p>
                      <p className="text-sm text-foreground">Stable</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 border border-border/50">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Performance</p>
                      <p className="text-sm text-foreground">Optimal</p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Action Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Button
                  onClick={onBackHome}
                  size="lg"
                  className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            // FAILURE STATE
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Failure Animation */}
              <Card className="p-8 shadow-lg border border-destructive/20 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2,
                  }}
                  className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6 relative"
                >
                  <AlertTriangle className="w-12 h-12 text-destructive" />
                  
                  {/* Warning Pulse */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-destructive/30"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-2xl text-foreground mb-2"
                >
                  Upload Could Not Complete
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-sm text-muted-foreground mb-6"
                >
                  Don't worry, here's what happened
                </motion.p>

                {/* Failure Reason */}
                {failureReason && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-destructive/5 border border-destructive/20 rounded-xl p-4 mb-4"
                  >
                    <p className="text-sm text-foreground">{failureReason}</p>
                  </motion.div>
                )}

                {/* File Details */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="bg-muted/30 rounded-xl p-4 space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">File Name</span>
                    <span className="text-sm text-foreground truncate max-w-[200px]">{fileName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">File Size</span>
                    <span className="text-sm text-foreground">{fileSize}</span>
                  </div>
                </motion.div>
              </Card>

              {/* AI Recommendations */}
              {aiRecommendations && aiRecommendations.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <Card className="p-6 shadow-lg border border-secondary/20 bg-secondary/5">
                    <h4 className="text-sm text-foreground mb-4 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-secondary" />
                      AI Recommendations
                    </h4>
                    <ul className="space-y-3">
                      {aiRecommendations.map((recommendation, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs text-secondary">{index + 1}</span>
                          </div>
                          <span className="text-sm text-foreground">{recommendation}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              )}

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {onRetry && (
                  <Button
                    onClick={onRetry}
                    size="lg"
                    className="h-14 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    Retry Upload
                  </Button>
                )}
                <Button
                  onClick={onBackHome}
                  variant="outline"
                  size="lg"
                  className={`h-14 rounded-xl border-2 ${!onRetry ? "col-span-full" : ""}`}
                >
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </Button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
