import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, X, TrendingUp, Lightbulb, Bell } from "lucide-react";
import { useState, useEffect } from "react";

const tips = [
  {
    icon: TrendingUp,
    title: "Boost Your Visibility",
    description: "Retreats with virtual tours get 40% more bookings. Add one today!",
    action: "Add Virtual Tour",
  },
  {
    icon: Lightbulb,
    title: "Peak Booking Season",
    description: "June-August sees 60% more bookings. Optimize your listings now!",
    action: "View Tips",
  },
  {
    icon: Bell,
    title: "You're Trending",
    description: "Your retreat views increased by 25% this week. Keep it up!",
    action: "See Analytics",
  },
];

export function WelcomeBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const currentTip = tips[currentTipIndex];
  const Icon = currentTip.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="relative overflow-hidden border-border/50 bg-gradient-to-r from-primary/5 via-primary/[0.02] to-transparent">
        <CardContent className="p-4">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6 rounded-full opacity-60 hover:opacity-100"
            onClick={() => setIsVisible(false)}
          >
            <X className="h-3 w-3" />
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10 shrink-0">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            
            <div className="flex-1 min-w-0">
              <motion.h3 
                className="font-semibold text-foreground"
                key={currentTip.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {currentTip.title}
              </motion.h3>
              <motion.p 
                className="text-sm text-muted-foreground mt-0.5"
                key={currentTip.description}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                {currentTip.description}
              </motion.p>
            </div>
            
            <Button size="sm" className="shrink-0 gap-2">
              {currentTip.action}
              <ArrowRight className="h-3 w-3" />
            </Button>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-1.5 mt-3">
            {tips.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentTipIndex ? "w-6 bg-primary/60" : "w-1.5 bg-primary/20"
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
