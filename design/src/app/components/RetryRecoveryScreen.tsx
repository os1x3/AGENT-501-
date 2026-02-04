import { motion } from "motion/react";
import { Loader2, Wifi, RefreshCw } from "lucide-react";
import { Card } from "@/app/components/ui/card";

interface RetryRecoveryScreenProps {
  fileName: string;
  currentProgress: number;
}

export function RetryRecoveryScreen({ fileName, currentProgress }: RetryRecoveryScreenProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-border/50">
        <div>
          <h2 className="text-lg text-foreground">Upload Recovery</h2>
          <p className="text-xs text-muted-foreground truncate max-w-[250px]">{fileName}</p>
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
            <Card className="p-8 shadow-lg border border-border/50 text-center">
              {/* Animated Recovery Icon */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center mx-auto mb-6 relative"
              >
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <RefreshCw className="w-12 h-12 text-secondary" />
                </motion.div>

                {/* Pulse Effect */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-secondary/20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              </motion.div>

              {/* Status Message */}
              <h3 className="text-xl text-foreground mb-2">Upload Paused</h3>
              <p className="text-sm text-muted-foreground mb-6">Reconnecting...</p>

              {/* Progress Indicator */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Wifi className="w-4 h-4 text-secondary" />
                  <span className="text-xs text-muted-foreground">
                    Progress saved at {currentProgress}%
                  </span>
                </div>
                <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                    initial={{ width: 0 }}
                    animate={{ width: `${currentProgress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* AI Message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-muted/50 rounded-xl p-4"
              >
                <div className="flex items-start gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader2 className="w-5 h-5 text-primary flex-shrink-0" />
                  </motion.div>
                  <div className="text-left">
                    <p className="text-sm text-foreground mb-1">AI is handling recovery automatically</p>
                    <p className="text-xs text-muted-foreground">
                      Your upload will resume once connection is restored. No action needed.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Reassurance Dots */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-secondary"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </Card>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-6 space-y-3"
            >
              <Card className="p-4 bg-card/50 border border-border/50">
                <h4 className="text-xs text-foreground mb-2">What's happening?</h4>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0"></span>
                    <span>Monitoring network conditions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0"></span>
                    <span>Preserving upload progress</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0"></span>
                    <span>Ready to resume automatically</span>
                  </li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
