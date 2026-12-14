import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, Clock, MapPin, Bell, BookOpen, MessageSquare,
  Sparkles, Heart, UtensilsCrossed, Moon, Leaf, WifiOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  location?: string;
  type: 'yoga' | 'meditation' | 'meal' | 'workshop' | 'free' | 'ceremony' | 'rest';
  duration: string;
  isCurrent?: boolean;
  isNext?: boolean;
}

const scheduleData: ScheduleItem[] = [
  { id: '1', time: '06:00', title: 'Sunrise Yoga', location: 'Main Deck', type: 'yoga', duration: '90 min' },
  { id: '2', time: '07:30', title: 'Meditation & Breathwork', location: 'Garden Pavilion', type: 'meditation', duration: '45 min' },
  { id: '3', time: '08:30', title: 'Breakfast', location: 'Dining Hall', type: 'meal', duration: '60 min' },
  { id: '4', time: '10:00', title: 'Core Workshop: Self-Discovery', location: 'Lotus Room', type: 'workshop', duration: '2 hrs', isCurrent: true },
  { id: '5', time: '12:30', title: 'Lunch', location: 'Dining Hall', type: 'meal', duration: '90 min' },
  { id: '6', time: '14:00', title: 'Free Time & Integration', location: 'Anywhere', type: 'free', duration: '3 hrs', isNext: true },
  { id: '7', time: '17:00', title: 'Sound Healing Ceremony', location: 'Temple', type: 'ceremony', duration: '75 min' },
  { id: '8', time: '18:30', title: 'Dinner', location: 'Dining Hall', type: 'meal', duration: '90 min' },
];

const typeIcons = {
  yoga: Leaf,
  meditation: Sparkles,
  meal: UtensilsCrossed,
  workshop: BookOpen,
  free: Moon,
  ceremony: Heart,
  rest: Moon,
};

interface LiveRetreatTrackerProps {
  dayNumber?: number;
  totalDays?: number;
  retreatName?: string;
}

export const LiveRetreatTracker = ({ 
  dayNumber = 3, 
  totalDays = 7,
  retreatName = 'Mindful Yoga Retreat'
}: LiveRetreatTrackerProps) => {
  const [showAllSchedule, setShowAllSchedule] = useState(false);

  const currentItem = scheduleData.find(s => s.isCurrent);
  const nextItem = scheduleData.find(s => s.isNext);
  const visibleSchedule = showAllSchedule ? scheduleData : scheduleData.slice(0, 5);

  return (
    <Card className="border-border/50 shadow-sm overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
              <Calendar className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg font-outfit">Live Experience</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Day {dayNumber} of {totalDays} • {retreatName}
              </p>
            </div>
          </div>
          <Badge className="bg-primary text-primary-foreground">
            <span className="w-2 h-2 rounded-full bg-primary-foreground animate-pulse mr-1.5" />
            Live
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        {/* Current Activity */}
        {currentItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-xl bg-primary text-primary-foreground"
          >
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-medium uppercase tracking-wider">Happening Now</span>
            </div>
            <h3 className="text-lg font-outfit font-medium mb-1">{currentItem.title}</h3>
            <div className="flex flex-wrap items-center gap-3 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {currentItem.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {currentItem.duration}
              </span>
            </div>
          </motion.div>
        )}

        {/* Up Next */}
        {nextItem && (
          <div className="p-3 rounded-lg border-2 border-dashed border-primary/30 bg-primary/5">
            <div className="flex items-center gap-2 mb-1">
              <Bell className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Up Next</span>
            </div>
            <p className="text-sm font-medium text-foreground">{nextItem.time} — {nextItem.title}</p>
            {nextItem.location && (
              <p className="text-xs text-muted-foreground">{nextItem.location}</p>
            )}
          </div>
        )}

        {/* Today's Schedule */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-foreground">📅 Today's Schedule</p>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs"
              onClick={() => setShowAllSchedule(!showAllSchedule)}
            >
              {showAllSchedule ? 'Show Less' : 'View All'}
            </Button>
          </div>

          <div className="space-y-2">
            {visibleSchedule.map((item, index) => {
              const Icon = typeIcons[item.type];
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className={cn(
                    "flex items-center gap-3 p-2 rounded-lg transition-all",
                    item.isCurrent && "bg-primary/10 border border-primary/20",
                    !item.isCurrent && "hover:bg-muted/50"
                  )}
                >
                  <span className="text-xs font-mono text-muted-foreground w-12">
                    {item.time}
                  </span>
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    item.isCurrent ? "bg-primary/20" : "bg-muted"
                  )}>
                    <Icon className={cn(
                      "w-4 h-4",
                      item.isCurrent ? "text-primary" : "text-muted-foreground"
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm truncate",
                      item.isCurrent ? "font-medium text-primary" : "text-foreground"
                    )}>
                      {item.title}
                    </p>
                    {item.location && (
                      <p className="text-xs text-muted-foreground truncate">{item.location}</p>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{item.duration}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="h-auto py-2 flex-col gap-1 text-xs hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.info('Opening retreat map...')}
          >
            <MapPin className="w-4 h-4" />
            Map
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-auto py-2 flex-col gap-1 text-xs hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.success('Reminders enabled for all sessions!')}
          >
            <Bell className="w-4 h-4" />
            Reminders
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-auto py-2 flex-col gap-1 text-xs hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.info('Opening journal...')}
          >
            <BookOpen className="w-4 h-4" />
            Journal
          </Button>
        </div>

        {/* Host message */}
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-primary">Message from Maya</span>
          </div>
          <p className="text-sm text-muted-foreground">
            "Remember to stay hydrated today. The afternoon heat can be intense. Water stations are available throughout the property. 🌺"
          </p>
        </div>

        {/* Offline mode indicator */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
          <WifiOff className="w-3 h-3" />
          <span>Works offline • Zero stress</span>
        </div>
      </CardContent>
    </Card>
  );
};
