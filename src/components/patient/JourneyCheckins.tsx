import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { 
  MessageSquare, CheckCircle, Clock, Plane, Home, Moon,
  Sparkles, ChevronRight, Send, Heart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type CheckinType = 'before' | 'arrival' | 'mid' | 'lastday' | 'after';

interface Checkin {
  id: CheckinType;
  title: string;
  subtitle: string;
  question: string;
  icon: typeof MessageSquare;
  status: 'completed' | 'available' | 'locked';
}

const checkins: Checkin[] = [
  { id: 'before', title: 'Before Travel', subtitle: 'Pre-departure check-in', question: 'How ready do you feel for your journey?', icon: Plane, status: 'available' },
  { id: 'arrival', title: 'Arrival Day', subtitle: 'Welcome to your retreat', question: 'How was your trip? Anything you need support with?', icon: Home, status: 'locked' },
  { id: 'mid', title: 'Mid-Retreat', subtitle: 'Halfway reflection', question: 'How are you experiencing things so far?', icon: Sparkles, status: 'locked' },
  { id: 'lastday', title: 'Last Day', subtitle: 'Closing reflection', question: 'What is one thing you\'re taking home?', icon: Moon, status: 'locked' },
  { id: 'after', title: '1 Week After', subtitle: 'Integration check-in', question: 'How are you feeling settling back into life?', icon: Heart, status: 'locked' }
];

const arrivalOptions = [
  { id: 'good', label: 'All good ✈️', emoji: '✅' },
  { id: 'luggage', label: 'Lost luggage 🧳', emoji: '😟' },
  { id: 'delayed', label: 'Delayed flight ⏰', emoji: '😓' },
  { id: 'confused', label: 'Airport confusion 🗺', emoji: '🤔' },
  { id: 'overwhelmed', label: 'Feeling overwhelmed 💚', emoji: '🌿' },
];

interface JourneyCheckinsProps {
  currentCheckin?: CheckinType;
  onCheckinComplete?: (checkinId: CheckinType, data: any) => void;
}

export const JourneyCheckins = ({ currentCheckin = 'before', onCheckinComplete }: JourneyCheckinsProps) => {
  const [activeCheckin, setActiveCheckin] = useState<CheckinType | null>(null);
  const [readinessLevel, setReadinessLevel] = useState([5]);
  const [arrivalStatus, setArrivalStatus] = useState('');
  const [reflection, setReflection] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (activeCheckin) {
      onCheckinComplete?.(activeCheckin, { readinessLevel: readinessLevel[0], arrivalStatus, reflection });
      setSubmitted(true);
      toast.success('Check-in submitted! Thank you for sharing. 💚');
      setTimeout(() => {
        setActiveCheckin(null);
        setSubmitted(false);
        setReflection('');
      }, 2000);
    }
  };

  const renderCheckinContent = (checkin: Checkin) => {
    switch (checkin.id) {
      case 'before':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{checkin.question}</p>
            <div className="space-y-3">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Not ready at all</span>
                <span>Completely ready</span>
              </div>
              <Slider value={readinessLevel} onValueChange={setReadinessLevel} max={10} min={1} step={1} className="w-full" />
              <div className="text-center">
                <span className="text-2xl font-outfit font-semibold text-primary">{readinessLevel[0]}/10</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
              <p className="text-sm text-muted-foreground">
                {readinessLevel[0] <= 3 && "Don't worry, we're here to help you prepare. Check your progress tracker for next steps. 🌿"}
                {readinessLevel[0] > 3 && readinessLevel[0] <= 7 && "You're making great progress! A few more preparations and you'll be all set. ✨"}
                {readinessLevel[0] > 7 && "Wonderful! You're well prepared for your transformative journey. 🙏"}
              </p>
            </div>
          </div>
        );
      case 'arrival':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{checkin.question}</p>
            <RadioGroup value={arrivalStatus} onValueChange={setArrivalStatus}>
              {arrivalOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50">
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id} className="flex items-center gap-2 cursor-pointer">
                    <span>{option.emoji}</span><span>{option.label}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {arrivalStatus && arrivalStatus !== 'good' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                <p className="text-sm text-foreground">We're sorry you're experiencing difficulties. Our team has been notified and will reach out to help. 💚</p>
              </motion.div>
            )}
          </div>
        );
      default:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{checkin.question}</p>
            <Textarea placeholder="Share your thoughts..." value={reflection} onChange={(e) => setReflection(e.target.value)} className="min-h-24" />
          </div>
        );
    }
  };

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
            <MessageSquare className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-lg font-outfit">Journey Check-ins</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Stay connected throughout your experience</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-3">
        <AnimatePresence mode="wait">
          {!activeCheckin ? (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              {checkins.map((checkin, index) => {
                const isAvailable = checkin.id === currentCheckin || checkin.status === 'completed';
                const Icon = checkin.icon;
                return (
                  <motion.button
                    key={checkin.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={isAvailable ? { x: 4 } : {}}
                    onClick={() => isAvailable && setActiveCheckin(checkin.id)}
                    disabled={!isAvailable}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                      isAvailable ? "bg-card hover:bg-muted/50 border-border hover:border-primary/30" : "bg-muted/30 border-border/50 opacity-60"
                    )}
                  >
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", isAvailable ? "bg-primary/10" : "bg-muted")}>
                      <Icon className={cn("w-5 h-5", isAvailable ? "text-primary" : "text-muted-foreground")} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{checkin.title}</p>
                        {checkin.status === 'completed' && <CheckCircle className="w-4 h-4 text-primary" />}
                      </div>
                      <p className="text-xs text-muted-foreground">{checkin.subtitle}</p>
                    </div>
                    {isAvailable ? <ChevronRight className="w-4 h-4 text-muted-foreground" /> : <Clock className="w-4 h-4 text-muted-foreground/50" />}
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div key="active" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              <div className={cn("flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10")}>
                {(() => {
                  const checkin = checkins.find(c => c.id === activeCheckin);
                  const Icon = checkin?.icon || MessageSquare;
                  return (
                    <>
                      <Icon className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium">{checkin?.title}</p>
                        <p className="text-xs text-muted-foreground">{checkin?.subtitle}</p>
                      </div>
                    </>
                  );
                })()}
              </div>
              {renderCheckinContent(checkins.find(c => c.id === activeCheckin)!)}
              <div className="flex gap-2 pt-2">
                <Button variant="ghost" onClick={() => setActiveCheckin(null)} disabled={submitted}>Back</Button>
                <Button className="flex-1 gap-2 bg-primary hover:bg-primary/90" onClick={handleSubmit} disabled={submitted}>
                  {submitted ? <>Submitted <CheckCircle className="w-4 h-4" /></> : <>Submit <Send className="w-4 h-4" /></>}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};
