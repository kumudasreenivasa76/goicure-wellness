import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Heart, TrendingUp, BookOpen, Sparkles, X, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type Mood = 'peaceful' | 'calm' | 'neutral' | 'anxious' | 'overwhelmed' | 'excited' | 'exhausted';

interface MoodOption {
  id: Mood;
  emoji: string;
  label: string;
}

const moodOptions: MoodOption[] = [
  { id: 'peaceful', emoji: '😊', label: 'Peaceful' },
  { id: 'calm', emoji: '😌', label: 'Calm' },
  { id: 'neutral', emoji: '😐', label: 'Neutral' },
  { id: 'anxious', emoji: '😟', label: 'Anxious' },
  { id: 'overwhelmed', emoji: '😭', label: 'Overwhelmed' },
  { id: 'excited', emoji: '😃', label: 'Excited' },
  { id: 'exhausted', emoji: '💤', label: 'Exhausted' },
];

const aiResponses: Record<Mood, { message: string; action: string; actionLabel: string }> = {
  peaceful: {
    message: "How wonderful! This sense of peace is your natural state. Let's honor it with a moment of gratitude. ✨",
    action: 'gratitude',
    actionLabel: 'Start Gratitude Practice'
  },
  calm: {
    message: "Beautiful. Calmness is the foundation of clarity. Would you like to deepen this feeling with a short meditation? 🌿",
    action: 'meditation',
    actionLabel: 'Try 3-min Meditation'
  },
  neutral: {
    message: "A neutral state is a perfect canvas. Small shifts can create beautiful ripples. How about a gentle breathing exercise? 🌊",
    action: 'breathing',
    actionLabel: 'Breathing Exercise'
  },
  anxious: {
    message: "That makes sense. Travel and transformation can bring up feelings. Here's a 2-minute grounding exercise to help you feel more centered. 🌿",
    action: 'grounding',
    actionLabel: 'Grounding Exercise'
  },
  overwhelmed: {
    message: "I hear you. These feelings are valid and temporary. Let's take one small step together. You are safe, you are supported. 💚",
    action: 'support',
    actionLabel: 'Get Support Resources'
  },
  excited: {
    message: "Beautiful! Let's channel this energy into intention setting. What do you want to manifest on this journey? ✨",
    action: 'intention',
    actionLabel: 'Set Intention'
  },
  exhausted: {
    message: "Rest is not just okay — it's essential. Your body is asking for care. Here's a gentle body scan to help you release tension. 🌙",
    action: 'bodyscan',
    actionLabel: 'Body Scan Relaxation'
  },
};

interface WellbeingCheckinProps {
  onMoodSelected?: (mood: Mood) => void;
  onActionClick?: (action: string) => void;
}

export const WellbeingCheckin = ({ onMoodSelected, onActionClick }: WellbeingCheckinProps) => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [showReflection, setShowReflection] = useState(false);
  const [reflection, setReflection] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    onMoodSelected?.(mood);
  };

  const handleSubmitReflection = () => {
    if (reflection.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setShowReflection(false);
        setReflection('');
        setSubmitted(false);
      }, 2000);
    }
  };

  const resetCheckin = () => {
    setSelectedMood(null);
    setShowReflection(false);
    setReflection('');
  };

  return (
    <Card className="border-border/50 shadow-sm overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg font-outfit">How are you feeling today?</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">Your wellbeing matters to us</p>
            </div>
          </div>
          {selectedMood && (
            <Button variant="ghost" size="icon" onClick={resetCheckin} className="h-8 w-8">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        <AnimatePresence mode="wait">
          {!selectedMood ? (
            <motion.div
              key="mood-selection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-4 md:grid-cols-7 gap-2"
            >
              {moodOptions.map((mood, index) => (
                <motion.button
                  key={mood.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMoodSelect(mood.id)}
                  className="flex flex-col items-center gap-1 p-3 rounded-xl border border-border bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                >
                  <span className="text-2xl">{mood.emoji}</span>
                  <span className="text-xs font-medium text-muted-foreground">{mood.label}</span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="ai-response"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Selected mood display */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
                <span className="text-3xl">{moodOptions.find(m => m.id === selectedMood)?.emoji}</span>
                <div>
                  <p className="text-sm font-medium text-foreground">You're feeling {selectedMood}</p>
                  <p className="text-xs text-muted-foreground">Thank you for sharing</p>
                </div>
              </div>

              {/* AI Response */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-4 border border-primary/10"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground leading-relaxed">
                      {aiResponses[selectedMood].message}
                    </p>
                    <Button 
                      size="sm" 
                      className="mt-3 bg-primary hover:bg-primary/90"
                      onClick={() => {
                        onActionClick?.(aiResponses[selectedMood].action);
                        toast.success(`Starting ${aiResponses[selectedMood].actionLabel.toLowerCase()}...`);
                      }}
                    >
                      {aiResponses[selectedMood].actionLabel}
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={() => setShowReflection(!showReflection)}
                >
                  <BookOpen className="w-4 h-4" />
                  Write Reflection
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={() => toast.info('Mood trends feature coming soon!')}
                >
                  <TrendingUp className="w-4 h-4" />
                  View Mood Trends
                </Button>
              </div>

              {/* Reflection textarea */}
              <AnimatePresence>
                {showReflection && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    <Textarea
                      placeholder="What's on your mind? This is your private space to reflect..."
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                      className="min-h-24 resize-none"
                    />
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setShowReflection(false)}>
                        Cancel
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={handleSubmitReflection}
                        disabled={!reflection.trim() || submitted}
                      >
                        {submitted ? 'Saved ✓' : 'Save Reflection'}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Privacy notice */}
        <p className="text-[10px] text-muted-foreground text-center pt-2 border-t border-border/50">
          🔒 Private • Secure • Optional • Trauma-sensitive
        </p>
      </CardContent>
    </Card>
  );
};
