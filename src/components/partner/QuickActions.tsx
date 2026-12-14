import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, Video, BarChart3, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const actions = [
  {
    icon: Calendar,
    label: "New Retreat",
    description: "Create a retreat",
    href: "/partner/retreats",
    color: "text-primary",
    bg: "bg-primary/10",
    hoverBg: "group-hover:bg-primary/15",
  },
  {
    icon: Users,
    label: "Add Teacher",
    description: "Manage instructors",
    href: "/partner/teachers",
    color: "text-slate-600",
    bg: "bg-slate-100",
    hoverBg: "group-hover:bg-slate-200",
  },
  {
    icon: BarChart3,
    label: "Analytics",
    description: "View insights",
    href: "/partner/analytics",
    color: "text-slate-600",
    bg: "bg-slate-100",
    hoverBg: "group-hover:bg-slate-200",
  },
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {actions.map((action, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full h-auto justify-between p-3 rounded-xl group",
                    "hover:bg-slate-50"
                  )}
                  onClick={() => navigate(action.href)}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2.5 rounded-xl transition-colors", action.bg, action.hoverBg)}>
                      <action.icon className={cn("h-4 w-4", action.color)} />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-sm text-foreground">{action.label}</p>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
