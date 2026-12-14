import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Heart, TrendingUp, TrendingDown, Send, Eye, 
  Smile, Frown, Meh, AlertTriangle, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const checkins = [
  { id: '1', guest: 'Sarah Mitchell', mood: 'anxious', score: 3, message: 'Feeling nervous about traveling alone', time: '2 hours ago', stage: 'traveling' },
  { id: '2', guest: 'Michael Chen', mood: 'calm', score: 8, message: 'Yoga session was amazing today!', time: '4 hours ago', stage: 'on-retreat' },
  { id: '3', guest: 'Anna Rodriguez', mood: 'distressed', score: 2, message: 'Flight delayed, stuck at airport', time: '30 min ago', stage: 'traveling' },
  { id: '4', guest: 'Emma Wilson', mood: 'excited', score: 9, message: 'Can\'t wait for my retreat!', time: '1 day ago', stage: 'preparing' },
  { id: '5', guest: 'David Park', mood: 'neutral', score: 5, message: 'Packing done, ready to go', time: '2 days ago', stage: 'preparing' },
];

const moodConfig = {
  calm: { icon: Smile, color: 'text-emerald-500', bg: 'bg-emerald-100' },
  excited: { icon: Smile, color: 'text-blue-500', bg: 'bg-blue-100' },
  neutral: { icon: Meh, color: 'text-slate-500', bg: 'bg-slate-100' },
  anxious: { icon: Frown, color: 'text-amber-500', bg: 'bg-amber-100' },
  distressed: { icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-100' },
};

const trendData = [
  { day: 'Mon', avg: 7.2 },
  { day: 'Tue', avg: 6.8 },
  { day: 'Wed', avg: 7.5 },
  { day: 'Thu', avg: 6.2 },
  { day: 'Fri', avg: 7.8 },
  { day: 'Sat', avg: 8.1 },
  { day: 'Sun', avg: 7.9 },
];

export function WellbeingCheckins() {
  const [filter, setFilter] = useState<string>('all');

  const filteredCheckins = filter === 'all' 
    ? checkins 
    : checkins.filter(c => c.mood === filter);

  const needsAttention = checkins.filter(c => c.score <= 3).length;

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">7.2</p>
                <p className="text-xs text-muted-foreground">Avg Wellbeing Score</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">68%</p>
                <p className="text-xs text-muted-foreground">Positive Mood</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-rose-100">
                <AlertTriangle className="h-5 w-5 text-rose-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{needsAttention}</p>
                <p className="text-xs text-muted-foreground">Need Attention</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Sparkles className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">24</p>
                <p className="text-xs text-muted-foreground">Check-ins Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Check-ins List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Recent Check-ins</h3>
            <div className="flex gap-1">
              {['all', 'anxious', 'distressed'].map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={filter === f ? 'default' : 'outline'}
                  onClick={() => setFilter(f)}
                  className="text-xs"
                >
                  {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredCheckins.map((checkin, index) => {
              const MoodIcon = moodConfig[checkin.mood as keyof typeof moodConfig].icon;
              return (
                <motion.div
                  key={checkin.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={cn(
                    "border-border/50",
                    checkin.score <= 3 && "border-l-4 border-l-rose-500"
                  )}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>{checkin.guest.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm">{checkin.guest}</span>
                            <Badge variant="outline" className="text-[10px]">{checkin.stage}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">"{checkin.message}"</p>
                          <div className="flex items-center gap-3">
                            <div className={cn("flex items-center gap-1 px-2 py-1 rounded-full text-xs", moodConfig[checkin.mood as keyof typeof moodConfig].bg)}>
                              <MoodIcon className={cn("h-3 w-3", moodConfig[checkin.mood as keyof typeof moodConfig].color)} />
                              <span className="capitalize">{checkin.mood}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">Score: {checkin.score}/10</span>
                            <span className="text-xs text-muted-foreground">{checkin.time}</span>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" className="gap-1" onClick={() => toast.success('Opening message composer...')}>
                            <Send className="h-3 w-3" />
                            Respond
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Trend Chart */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Weekly Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-40 gap-2 mb-4">
              {trendData.map((day, i) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(day.avg / 10) * 100}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={cn(
                      "w-full rounded-t-md",
                      day.avg >= 7 ? 'bg-emerald-500' : day.avg >= 5 ? 'bg-amber-500' : 'bg-rose-500'
                    )}
                  />
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">AI Insight</p>
              <p className="text-sm">Wellbeing scores dip mid-week. Consider scheduling extra check-ins on Wednesdays and Thursdays.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
