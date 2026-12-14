import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  trend?: "up" | "down";
  iconColor?: string;
  iconBg?: string;
  delay?: number;
}

// Animated counter hook
function useAnimatedCounter(end: number, duration: number = 1500) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return count;
}

export function StatCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend,
  iconColor = "text-primary",
  iconBg = "bg-primary/10",
  delay = 0
}: StatCardProps) {
  const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.]/g, '')) : value;
  const animatedValue = useAnimatedCounter(numericValue);
  const prefix = typeof value === 'string' && value.startsWith('$') ? '$' : '';
  const suffix = typeof value === 'string' && value.includes('.') ? `.${value.split('.')[1]?.replace(/[^0-9]/g, '')}` : '';
  
  const displayValue = typeof value === 'string' && value.includes(',') 
    ? `${prefix}${animatedValue.toLocaleString()}${suffix}`
    : `${prefix}${animatedValue}${suffix}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="border-border/50 bg-white hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground">
                {title}
              </p>
              <p className="text-2xl font-bold text-foreground tracking-tight">
                {typeof value === 'string' ? displayValue : animatedValue}
              </p>
              {change !== undefined && (
                <div className="flex items-center gap-1.5">
                  <div className={cn(
                    "flex items-center gap-0.5 px-2 py-1 rounded-full text-xs font-semibold",
                    trend === "up" 
                      ? "bg-green-50 text-green-600" 
                      : "bg-red-50 text-red-600"
                  )}>
                    {trend === "up" ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span>{change > 0 ? "+" : ""}{change}%</span>
                  </div>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              )}
            </div>
            <div className={cn("p-3 rounded-xl", iconBg)}>
              <Icon className={cn("h-5 w-5", iconColor)} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Grid wrapper for consistent stat layouts
export function StatsGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {children}
    </div>
  );
}
