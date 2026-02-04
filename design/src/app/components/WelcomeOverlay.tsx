import { motion, AnimatePresence } from "motion/react";
import { X, Smartphone, Tablet, Sparkles, Navigation } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

interface WelcomeOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WelcomeOverlay({ isOpen, onClose }: WelcomeOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="max-w-lg w-full shadow-2xl border-2 border-primary/20 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 opacity-20"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  style={{
                    backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="absolute top-4 right-4 text-white hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </Button>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4"
                >
                  <Sparkles className="w-8 h-8" />
                </motion.div>

                <h2 className="text-2xl text-center mb-2">
                  Welcome to Smart File Upload
                </h2>
                <p className="text-center text-sm text-white/90">
                  Agentic AI Powered Experience
                </p>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm text-foreground mb-3">📱 Interactive Demo</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    This is a fully interactive prototype showcasing modern Material Design 3 
                    principles with AI-powered features. Explore all screens using the floating 
                    navigator button or follow the natural flow.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Smartphone className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground mb-1">Mobile Optimized</h4>
                      <p className="text-xs text-muted-foreground">
                        Designed mobile-first with touch-friendly interactions
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Tablet className="w-4 h-4 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground mb-1">Tablet Ready</h4>
                      <p className="text-xs text-muted-foreground">
                        Responsive two-column layouts on larger screens
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Navigation className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground mb-1">Screen Navigator</h4>
                      <p className="text-xs text-muted-foreground">
                        Use the bottom-right button to jump between screens
                      </p>
                    </div>
                  </motion.div>
                </div>

                <div className="border-t border-border/50 pt-4">
                  <h4 className="text-xs text-foreground mb-2">🎨 Features to Explore</h4>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                      <span>AI confidence scoring and validation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1 h-1 rounded-full bg-secondary mt-1.5 flex-shrink-0"></span>
                      <span>Real-time upload progress simulation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0"></span>
                      <span>Smart network monitoring and recovery</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-block w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                      <span>Light and dark theme support</span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={onClose}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Get Started
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
