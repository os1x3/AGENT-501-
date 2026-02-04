import { motion } from "motion/react";
import { Wifi, WifiOff, CheckCircle2, Loader2, Upload, TrendingUp, Clock } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { Alert, AlertDescription } from "@/app/components/ui/alert";

interface UploadProgressScreenProps {
  fileName: string;
  progress: number;
  uploadSpeed: string;
  timeRemaining: string;
  status: string;
  networkStatus: "good" | "slow" | "disconnected";
  showNetworkWarning: boolean;
}

export function UploadProgressScreen({
  fileName,
  progress,
  uploadSpeed,
  timeRemaining,
  status,
  networkStatus,
  showNetworkWarning,
}: UploadProgressScreenProps) {
  const getNetworkIcon = () => {
    if (networkStatus === "disconnected") return WifiOff;
    return Wifi;
  };

  const NetworkIcon = getNetworkIcon();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg text-foreground">Uploading File</h2>
            <p className="text-xs text-muted-foreground truncate max-w-[250px]">{fileName}</p>
          </div>
          <motion.div
            animate={{
              rotate: networkStatus === "good" ? 0 : [0, -10, 10, -10, 10, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: networkStatus === "good" ? 0 : Infinity,
              repeatDelay: 2,
            }}
          >
            <NetworkIcon
              className={`w-6 h-6 ${
                networkStatus === "good"
                  ? "text-accent"
                  : networkStatus === "slow"
                  ? "text-secondary"
                  : "text-destructive"
              }`}
            />
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left Column - Progress Visualization */}
            <div className="lg:col-span-3 space-y-6">
              {/* Circular Progress */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-8 shadow-lg border border-border/50">
                  <div className="relative w-48 h-48 mx-auto mb-6">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {/* Background Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="6"
                        className="text-muted/30"
                      />
                      {/* Progress Circle */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3949ab" />
                          <stop offset="100%" stopColor="#00bfa5" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          key={progress}
                          initial={{ scale: 1.2, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="text-4xl text-foreground mb-1"
                        >
                          {progress}%
                        </motion.div>
                        <div className="text-xs text-muted-foreground">Completed</div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <Progress value={progress} className="h-3" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Status Message */}
                  <motion.div
                    key={status}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6 text-center"
                  >
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Loader2 className="w-4 h-4 text-secondary" />
                      </motion.div>
                      <span>{status}</span>
                    </div>
                  </motion.div>
                </Card>
              </motion.div>

              {/* Upload Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="p-6 shadow-lg border border-border/50">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Upload Speed</p>
                        <p className="text-lg text-foreground">{uploadSpeed}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Time Remaining</p>
                        <p className="text-lg text-foreground">{timeRemaining}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Right Column - AI Insights */}
            <div className="lg:col-span-2 space-y-4">
              {/* Network Warning */}
              {showNetworkWarning && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Alert className="border-secondary/50 bg-secondary/5">
                    <WifiOff className="w-4 h-4 text-secondary" />
                    <AlertDescription className="text-xs">
                      <strong className="block mb-1 text-secondary">Slow network detected</strong>
                      Switch to Wi-Fi for faster upload
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              {/* AI Status Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="p-6 shadow-lg border border-border/50">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Upload className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm text-foreground mb-1">AI Monitoring</h3>
                      <p className="text-xs text-muted-foreground">Active protection</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      className="flex items-center gap-2"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                      </motion.div>
                      <span className="text-xs text-foreground">Network quality monitoring</span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                      className="flex items-center gap-2"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                      </motion.div>
                      <span className="text-xs text-foreground">Auto-retry enabled</span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                      className="flex items-center gap-2"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                      </motion.div>
                      <span className="text-xs text-foreground">Error recovery active</span>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>

              {/* Upload Tips */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card className="p-6 shadow-lg border border-border/50 bg-muted/30">
                  <h3 className="text-sm text-foreground mb-3">Smart Tips</h3>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                      <span>Keep the app open during upload</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0"></span>
                      <span>AI will handle interruptions automatically</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0"></span>
                      <span>You'll be notified when complete</span>
                    </li>
                  </ul>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
