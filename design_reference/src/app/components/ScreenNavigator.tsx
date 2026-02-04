import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface ScreenNavigatorProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  availableScreens: { id: string; label: string }[];
}

export function ScreenNavigator({
  currentScreen,
  onNavigate,
  availableScreens,
}: ScreenNavigatorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="shadow-2xl border-2 border-primary/20 overflow-hidden">
        {isOpen && (
          <div className="p-2 space-y-1 max-h-[400px] overflow-y-auto">
            {availableScreens.map((screen) => (
              <Button
                key={screen.id}
                onClick={() => {
                  onNavigate(screen.id);
                  setIsOpen(false);
                }}
                variant={currentScreen === screen.id ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start text-xs"
              >
                {screen.label}
              </Button>
            ))}
          </div>
        )}
        
        <div className="p-2 border-t border-border/50">
          <Button
            onClick={() => setIsOpen(!isOpen)}
            size="sm"
            variant="outline"
            className="w-full text-xs"
          >
            <ChevronDown
              className={`w-4 h-4 mr-2 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
            {isOpen ? "Close Navigator" : "Screen Navigator"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
