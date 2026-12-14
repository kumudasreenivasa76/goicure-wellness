import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, User, UtensilsCrossed, Home, FileText, 
  Plane, CreditCard, Backpack, Calendar, Users, Sparkles, 
  Moon, BookOpen, Heart, Lightbulb, MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  icon: typeof CheckCircle2;
  required?: boolean;
}

interface ProgressPhase {
  id: 'before' | 'during' | 'after';
  label: string;
  emoji: string;
  items: ChecklistItem[];
}

const defaultPhases: ProgressPhase[] = [
  {
    id: 'before',
    label: 'Before Travel',
    emoji: '🔵',
    items: [
      { id: 'profile', label: 'Profile complete', completed: true, icon: User, required: true },
      { id: 'dietary', label: 'Dietary needs submitted', completed: true, icon: UtensilsCrossed, required: true },
      { id: 'room', label: 'Room confirmed', completed: true, icon: Home, required: true },
      { id: 'waivers', label: 'Waivers signed', completed: false, icon: FileText, required: true },
      { id: 'travel', label: 'Travel planned', completed: false, icon: Plane },
      { id: 'balance', label: 'Balance paid', completed: false, icon: CreditCard, required: true },
      { id: 'packing', label: 'Packing prep', completed: false, icon: Backpack },
    ]
  },
  {
    id: 'during',
    label: 'During Retreat',
    emoji: '🟢',
    items: [
      { id: 'arrival', label: 'Day 1 arrival', completed: false, icon: Calendar },
      { id: 'welcome', label: 'Welcome circle', completed: false, icon: Users },
      { id: 'workshops', label: 'Core workshops', completed: false, icon: Sparkles },
      { id: 'freetime', label: 'Free time', completed: false, icon: Moon },
      { id: 'closing', label: 'Closing ceremony', completed: false, icon: Heart },
    ]
  },
  {
    id: 'after',
    label: 'After Retreat',
    emoji: '🌙',
    items: [
      { id: 'journal', label: 'Reflection journal', completed: false, icon: BookOpen },
      { id: 'postcare', label: 'Post-care plan', completed: false, icon: Heart },
      { id: 'reminders', label: 'Integration reminders', completed: false, icon: Lightbulb },
      { id: 'coaching', label: 'Optional coaching', completed: false, icon: MessageSquare },
    ]
  }
];

interface RetreatProgressTrackerProps {
  phases?: ProgressPhase[];
  onItemToggle?: (phaseId: string, itemId: string, completed: boolean) => void;
}

export const RetreatProgressTracker = ({ 
  phases = defaultPhases,
  onItemToggle 
}: RetreatProgressTrackerProps) => {
  const [localPhases, setLocalPhases] = useState(phases);
  
  const calculatePhaseProgress = (phase: ProgressPhase) => {
    const completed = phase.items.filter(i => i.completed).length;
    return Math.round((completed / phase.items.length) * 100);
  };
  
  const calculateOverallProgress = () => {
    const allItems = localPhases.flatMap(p => p.items);
    const completed = allItems.filter(i => i.completed).length;
    return Math.round((completed / allItems.length) * 100);
  };

  const handleToggle = (phaseId: string, itemId: string) => {
    setLocalPhases(prev => prev.map(phase => {
      if (phase.id === phaseId) {
        return {
          ...phase,
          items: phase.items.map(item => {
            if (item.id === itemId) {
              const newCompleted = !item.completed;
              onItemToggle?.(phaseId, itemId, newCompleted);
              return { ...item, completed: newCompleted };
            }
            return item;
          })
        };
      }
      return phase;
    }));
  };

  const overallProgress = calculateOverallProgress();

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
              <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg font-outfit">Retreat Progress</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                {overallProgress}% ready • You're doing great!
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-outfit font-semibold text-primary">{overallProgress}%</span>
          </div>
        </div>
        
        {/* Overall progress bar */}
        <div className="mt-4">
          <Progress value={overallProgress} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        {localPhases.map((phase, phaseIndex) => {
          const phaseProgress = calculatePhaseProgress(phase);
          
          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: phaseIndex * 0.1 }}
              className="rounded-xl border border-border p-4 bg-card"
            >
              {/* Phase header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-0">
                    {phase.emoji} {phase.label}
                  </Badge>
                </div>
                <span className="text-sm font-medium text-primary">
                  {phaseProgress}%
                </span>
              </div>
              
              {/* Phase progress bar */}
              <Progress value={phaseProgress} className="h-1.5 mb-3" />
              
              {/* Checklist items */}
              <div className="space-y-2">
                {phase.items.map((item) => {
                  const Icon = item.icon;
                  
                  return (
                    <motion.div
                      key={item.id}
                      whileHover={{ x: 2 }}
                      className={cn(
                        "flex items-center gap-3 p-2 rounded-lg transition-colors cursor-pointer",
                        item.completed ? "bg-primary/5" : "hover:bg-muted/50"
                      )}
                      onClick={() => handleToggle(phase.id, item.id)}
                    >
                      <Checkbox 
                        checked={item.completed}
                        onCheckedChange={() => handleToggle(phase.id, item.id)}
                        className="border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <Icon className={cn(
                        "w-4 h-4",
                        item.completed ? "text-primary" : "text-muted-foreground"
                      )} />
                      <span className={cn(
                        "text-sm flex-1",
                        item.completed ? "text-muted-foreground line-through" : "text-foreground"
                      )}>
                        {item.label}
                      </span>
                      {item.required && !item.completed && (
                        <Badge variant="outline" className="text-[10px] h-5 text-amber-600 border-amber-300 bg-amber-50">
                          Required
                        </Badge>
                      )}
                      {item.completed && (
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
        
        {/* Feeling indicators */}
        <div className="flex items-center justify-center gap-6 pt-4 border-t border-border/50">
          {[
            { label: 'Safe', emoji: '✔' },
            { label: 'Guided', emoji: '✔' },
            { label: 'In Control', emoji: '✔' },
            { label: 'Supported', emoji: '✔' },
          ].map((feeling) => (
            <div key={feeling.label} className="flex items-center gap-1 text-xs text-muted-foreground">
              <span className="text-primary">{feeling.emoji}</span>
              {feeling.label}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
