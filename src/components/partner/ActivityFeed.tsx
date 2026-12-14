import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calendar, CreditCard, MessageSquare, Star, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    type: "booking",
    icon: Calendar,
    title: "New booking received",
    description: "Sarah Johnson booked 7-Day Ayurveda Cleanse",
    time: "2 minutes ago",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    id: 2,
    type: "review",
    icon: Star,
    title: "New review",
    description: "Michael Chen left a 5-star review",
    time: "1 hour ago",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: 3,
    type: "message",
    icon: MessageSquare,
    title: "New inquiry",
    description: "Emma Williams has a question about your retreat",
    time: "2 hours ago",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: 4,
    type: "payment",
    icon: CreditCard,
    title: "Payment received",
    description: "$899 payment confirmed for booking #1234",
    time: "4 hours ago",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    id: 5,
    type: "follower",
    icon: UserPlus,
    title: "New follower",
    description: "David Brown started following your retreats",
    time: "5 hours ago",
    color: "text-slate-600",
    bg: "bg-slate-50",
  },
];

export function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * index }}
                  className="flex items-start gap-3 group cursor-pointer"
                >
                  <div className={cn("p-2 rounded-lg shrink-0", activity.bg)}>
                    <Icon className={cn("h-4 w-4", activity.color)} />
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {activity.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                      {activity.time}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
