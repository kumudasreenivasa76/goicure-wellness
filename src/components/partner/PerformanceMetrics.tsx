import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, Star, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const metrics = [
  {
    label: "Booking Conversion",
    value: 68,
    target: 70,
    status: "good",
    icon: TrendingUp,
    tooltip: "Percentage of profile views that result in bookings",
  },
  {
    label: "Response Time",
    value: 92,
    target: 90,
    status: "excellent",
    display: "< 2 hours",
    icon: Clock,
    tooltip: "Average time to respond to guest inquiries",
  },
  {
    label: "Guest Satisfaction",
    value: 96,
    target: 95,
    status: "excellent",
    display: "4.8/5.0",
    icon: Star,
    tooltip: "Based on post-retreat guest reviews",
  },
  {
    label: "Profile Complete",
    value: 85,
    target: 100,
    status: "good",
    icon: CheckCircle2,
    tooltip: "Complete your profile for better visibility",
  },
];

const statusConfig = {
  excellent: {
    color: "text-green-600",
    bg: "bg-green-50",
    progressColor: "[&>div]:bg-green-500",
  },
  good: {
    color: "text-blue-600",
    bg: "bg-blue-50",
    progressColor: "[&>div]:bg-blue-500",
  },
  "needs-improvement": {
    color: "text-amber-600",
    bg: "bg-amber-50",
    progressColor: "[&>div]:bg-amber-500",
  },
};

function AnimatedProgress({ value, className }: { value: number; className?: string }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setProgress(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <Progress 
      value={progress} 
      className={cn("h-2 bg-slate-100 transition-all duration-1000", className)}
    />
  );
}

export function PerformanceMetrics() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Performance</CardTitle>
          <CardDescription>Your key metrics this month</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <TooltipProvider>
            {metrics.map((metric, index) => {
              const config = statusConfig[metric.status as keyof typeof statusConfig];
              const Icon = metric.icon;
              
              return (
                <motion.div 
                  key={index} 
                  className="space-y-2.5"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Tooltip>
                        <TooltipTrigger>
                          <div className={cn("p-2 rounded-lg", config.bg)}>
                            <Icon className={cn("h-4 w-4", config.color)} />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs max-w-[200px]">{metric.tooltip}</p>
                        </TooltipContent>
                      </Tooltip>
                      <div>
                        <p className="text-sm font-medium text-foreground">{metric.label}</p>
                        <p className="text-xs text-muted-foreground">Target: {metric.target}%</p>
                      </div>
                    </div>
                    <div className="text-right">
                      {metric.display ? (
                        <span className={cn("text-sm font-semibold", config.color)}>{metric.display}</span>
                      ) : (
                        <span className={cn("text-sm font-semibold", config.color)}>{metric.value}%</span>
                      )}
                    </div>
                  </div>
                  <AnimatedProgress 
                    value={metric.value} 
                    className={cn(config.progressColor)}
                  />
                  
                  {/* Achievement indicator */}
                  {metric.status === "excellent" && metric.value >= metric.target && (
                    <div className="flex items-center gap-1.5 text-xs text-green-600">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Target exceeded</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </TooltipProvider>
        </CardContent>
      </Card>
    </motion.div>
  );
}
