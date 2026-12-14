import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, Plane, CheckCircle, MapPin, Sparkles, 
  Heart, Sun, ArrowRight, Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type JourneyStage = 'booked' | 'preparing' | 'travel_ready' | 'arrived' | 'retreat_flowing' | 'integration' | 'continuing';

interface JourneyCompassProps {
  currentStage: JourneyStage;
  onStageClick?: (stage: JourneyStage) => void;
}

const stages = [
  { id: 'booked', label: 'Booked', icon: Calendar, phase: 'before', description: 'Your retreat is confirmed' },
  { id: 'preparing', label: 'Preparing', icon: CheckCircle, phase: 'before', description: 'Getting ready for your journey' },
  { id: 'travel_ready', label: 'Travel Ready', icon: Plane, phase: 'before', description: 'All set for departure' },
  { id: 'arrived', label: 'Arrived', icon: MapPin, phase: 'during', description: 'Welcome to your sanctuary' },
  { id: 'retreat_flowing', label: 'Retreat Flowing', icon: Sparkles, phase: 'during', description: 'Immersed in transformation' },
  { id: 'integration', label: 'Integration', icon: Heart, phase: 'after', description: 'Bringing it home' },
  { id: 'continuing', label: 'Continuing Wellness', icon: Sun, phase: 'after', description: 'Your wellness journey continues' },
] as const;

const phaseLabels = {
  before: 'BEFORE',
  during: 'DURING',
  after: 'AFTER',
};

export const JourneyCompass = ({ currentStage, onStageClick }: JourneyCompassProps) => {
  const [hoveredStage, setHoveredStage] = useState<string | null>(null);
  
  const currentIndex = stages.findIndex(s => s.id === currentStage);
  
  const isUnlocked = (stageId: string) => {
    const stageIndex = stages.findIndex(s => s.id === stageId);
    return stageIndex <= currentIndex;
  };
  
  const getPhaseStages = (phase: 'before' | 'during' | 'after') => {
    return stages.filter(s => s.phase === phase);
  };

  return (
    <Card className="border-border/50 shadow-sm overflow-hidden">
      <CardHeader className="pb-4 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-lg font-outfit">AI Journey Compass™</CardTitle>
            <p className="text-xs text-muted-foreground">Your wellness path unfolds</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Desktop: Horizontal Timeline */}
        <div className="hidden md:block">
          <div className="flex items-start justify-between gap-4">
            {(['before', 'during', 'after'] as const).map((phase) => (
              <div key={phase} className="flex-1">
                {/* Phase label */}
                <div className="text-center mb-4 py-1.5 px-4 rounded-full text-xs font-medium uppercase tracking-wider bg-primary/10 text-primary inline-flex mx-auto">
                  {phaseLabels[phase]}
                </div>
                
                {/* Phase stages */}
                <div className="flex items-center justify-around">
                  {getPhaseStages(phase).map((stage, stageIndex) => {
                    const unlocked = isUnlocked(stage.id);
                    const isCurrent = stage.id === currentStage;
                    const Icon = stage.icon;
                    
                    return (
                      <div key={stage.id} className="flex items-center">
                        <motion.button
                          whileHover={unlocked ? { scale: 1.1 } : {}}
                          whileTap={unlocked ? { scale: 0.95 } : {}}
                          onMouseEnter={() => setHoveredStage(stage.id)}
                          onMouseLeave={() => setHoveredStage(null)}
                          onClick={() => unlocked && onStageClick?.(stage.id as JourneyStage)}
                          disabled={!unlocked}
                          className={cn(
                            "relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
                            isCurrent && "bg-primary text-primary-foreground shadow-lg shadow-primary/30",
                            unlocked && !isCurrent && "bg-primary/10 text-primary hover:bg-primary/20",
                            !unlocked && "bg-muted text-muted-foreground/50 cursor-not-allowed"
                          )}
                        >
                          {unlocked ? (
                            <Icon className="w-5 h-5" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                          
                          {isCurrent && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute inset-0 rounded-full border-2 border-primary/50"
                            />
                          )}
                          
                          {/* Tooltip */}
                          {hoveredStage === stage.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="absolute -bottom-16 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground px-3 py-2 rounded-lg shadow-lg border border-border z-10 w-32 text-center"
                            >
                              <p className="text-xs font-medium">{stage.label}</p>
                              <p className="text-[10px] text-muted-foreground mt-0.5">{stage.description}</p>
                            </motion.div>
                          )}
                        </motion.button>
                        
                        {stageIndex < getPhaseStages(phase).length - 1 && (
                          <ArrowRight className="w-4 h-4 text-muted-foreground/30 mx-1" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="md:hidden space-y-4">
          {(['before', 'during', 'after'] as const).map((phase) => (
            <div key={phase}>
              <div className="inline-block mb-3 py-1 px-3 rounded-full text-xs font-medium uppercase tracking-wider bg-primary/10 text-primary">
                {phaseLabels[phase]}
              </div>
              
              <div className="space-y-2 ml-2">
                {getPhaseStages(phase).map((stage) => {
                  const unlocked = isUnlocked(stage.id);
                  const isCurrent = stage.id === currentStage;
                  const Icon = stage.icon;
                  
                  return (
                    <motion.button
                      key={stage.id}
                      whileHover={unlocked ? { x: 4 } : {}}
                      onClick={() => unlocked && onStageClick?.(stage.id as JourneyStage)}
                      disabled={!unlocked}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
                        isCurrent && "bg-primary text-primary-foreground",
                        unlocked && !isCurrent && "bg-primary/5 hover:bg-primary/10",
                        !unlocked && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        isCurrent ? "bg-primary-foreground/20" : "bg-primary/10"
                      )}>
                        {unlocked ? (
                          <Icon className={cn("w-5 h-5", isCurrent ? "text-primary-foreground" : "text-primary")} />
                        ) : (
                          <Lock className="w-4 h-4 text-muted-foreground/50" />
                        )}
                      </div>
                      <div>
                        <p className={cn(
                          "text-sm font-medium",
                          isCurrent ? "text-primary-foreground" : "text-foreground"
                        )}>{stage.label}</p>
                        <p className={cn(
                          "text-xs",
                          isCurrent ? "text-primary-foreground/70" : "text-muted-foreground"
                        )}>{stage.description}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
