import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, Video, MapPin, ArrowRight, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";

const upcomingEvents = [
  {
    id: 1,
    title: "Morning Yoga Flow",
    type: "live",
    date: "Today",
    time: "07:00 AM",
    attendees: 24,
    platform: "Zoom",
    isLive: true,
  },
  {
    id: 2,
    title: "7-Day Ayurveda Retreat",
    type: "retreat",
    date: "Jun 15",
    location: "Rishikesh, India",
    spotsLeft: 4,
    totalSpots: 20,
  },
  {
    id: 3,
    title: "Guided Meditation",
    type: "live",
    date: "Tomorrow",
    time: "06:00 PM",
    attendees: 45,
    platform: "Google Meet",
  },
];

export function UpcomingEvents() {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-semibold">Upcoming</CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 gap-1 text-primary hover:text-primary"
            onClick={() => navigate("/partner/retreats")}
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onMouseEnter={() => setHoveredId(event.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={cn(
                  "p-3 rounded-xl border border-border/50 transition-all cursor-pointer group relative overflow-hidden",
                  hoveredId === event.id ? "border-primary/30 bg-slate-50" : "hover:border-slate-200"
                )}
              >
                {/* Live indicator */}
                {event.isLive && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-red-500 text-white text-[10px] gap-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      LIVE
                    </Badge>
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className={cn(
                      "p-2.5 rounded-xl",
                      event.type === "live" ? "bg-slate-100" : "bg-primary/10"
                    )}>
                      {event.type === "live" ? (
                        <Video className="h-4 w-4 text-slate-600" />
                      ) : (
                        <Calendar className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-sm text-foreground">
                        {event.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {event.date}
                        </span>
                        {event.time && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {event.time}
                          </span>
                        )}
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {event.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {!event.isLive && (
                    <div className="text-right">
                      {event.type === "live" ? (
                        <Badge variant="secondary" className="bg-slate-100 text-slate-600 text-[10px]">
                          <Users className="h-3 w-3 mr-1" />
                          {event.attendees}
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-primary/10 text-primary text-[10px]">
                          {event.spotsLeft} spots left
                        </Badge>
                      )}
                    </div>
                  )}
                </div>

                {/* Quick action on hover */}
                {event.type === "live" && hoveredId === event.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 pt-3 border-t border-border/50"
                  >
                    <Button size="sm" className="w-full h-8 gap-2">
                      <Play className="h-3 w-3" />
                      {event.isLive ? "Join Now" : "Start Session"}
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
