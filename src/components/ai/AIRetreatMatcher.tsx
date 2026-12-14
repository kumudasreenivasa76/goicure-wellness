import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { 
  Sparkles, 
  Target, 
  MapPin, 
  Calendar, 
  DollarSign,
  ChevronRight,
  ChevronLeft,
  Loader2,
  Heart,
  Zap,
  Moon,
  Leaf,
  Mountain,
  Waves,
  Sun
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const SUPABASE_URL = "https://zrgpjylzfqipfsgqczaz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZ3BqeWx6ZnFpcGZzZ3FjemF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMDAxNDAsImV4cCI6MjA3Mzg3NjE0MH0.Agc4bUU4Bh1NZVila3HHICHLBsgCwQMUA5MZERaAEAo";

const goals = [
  { id: "stress", label: "Stress Relief", icon: Heart },
  { id: "fitness", label: "Fitness & Energy", icon: Zap },
  { id: "sleep", label: "Better Sleep", icon: Moon },
  { id: "detox", label: "Detox & Cleanse", icon: Leaf },
  { id: "spiritual", label: "Spiritual Growth", icon: Sun },
  { id: "adventure", label: "Adventure", icon: Mountain },
];

const environments = [
  { id: "beach", label: "Beach", icon: Waves },
  { id: "mountain", label: "Mountain", icon: Mountain },
  { id: "forest", label: "Forest", icon: Leaf },
  { id: "desert", label: "Desert", icon: Sun },
];

const activities = [
  "Yoga", "Meditation", "Spa", "Hiking", "Breathwork", 
  "Sound Healing", "Ayurveda", "Fitness", "Nutrition"
];

interface MatchedRetreat {
  id: string;
  name: string;
  location: string;
  price: number;
  matchScore: number;
  image: string;
  highlights: string[];
}

export const AIRetreatMatcher = () => {
  const [step, setStep] = useState(1);
  const [isMatching, setIsMatching] = useState(false);
  const [matches, setMatches] = useState<MatchedRetreat[]>([]);
  const navigate = useNavigate();

  // Form state
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedEnvironments, setSelectedEnvironments] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [budget, setBudget] = useState([1500]);
  const [duration, setDuration] = useState([7]);
  const [stressLevel, setStressLevel] = useState([5]);

  const toggleGoal = (id: string) => {
    setSelectedGoals(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id].slice(0, 3)
    );
  };

  const toggleEnvironment = (id: string) => {
    setSelectedEnvironments(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id].slice(0, 2)
    );
  };

  const toggleActivity = (activity: string) => {
    setSelectedActivities(prev => 
      prev.includes(activity) ? prev.filter(a => a !== activity) : [...prev, activity].slice(0, 4)
    );
  };

  const findMatches = async () => {
    setIsMatching(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/ai-retreat-finder`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          goals: selectedGoals,
          environments: selectedEnvironments,
          activities: selectedActivities,
          budget: budget[0],
          duration: duration[0],
          stressLevel: stressLevel[0],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to find matches");
      }

      const data = await response.json();
      setMatches(data.matches || []);
      setStep(5);
    } catch (error) {
      console.error("Matching error:", error);
      toast.error("Couldn't find matches. Please try again.");
    } finally {
      setIsMatching(false);
    }
  };

  const progress = (step / 4) * 100;

  const canProceed = () => {
    switch (step) {
      case 1: return selectedGoals.length > 0;
      case 2: return selectedEnvironments.length > 0;
      case 3: return selectedActivities.length > 0;
      case 4: return true;
      default: return false;
    }
  };

  return (
    <Card className="max-w-2xl mx-auto border-2 border-primary/20 shadow-xl">
      <CardHeader className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/20">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">AI Retreat Matcher</CardTitle>
            <p className="text-sm text-muted-foreground">
              Answer a few questions and let AI find your perfect retreat
            </p>
          </div>
        </div>
        {step <= 4 && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span>Step {step} of 4</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardHeader>

      <CardContent className="p-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Goals */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-semibold mb-1">What are your wellness goals?</h3>
                <p className="text-sm text-muted-foreground">Select up to 3 goals</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      selectedGoals.includes(goal.id)
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <goal.icon className={`h-6 w-6 ${selectedGoals.includes(goal.id) ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-medium">{goal.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Environment */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-semibold mb-1">Preferred environment?</h3>
                <p className="text-sm text-muted-foreground">Select up to 2 environments</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {environments.map((env) => (
                  <button
                    key={env.id}
                    onClick={() => toggleEnvironment(env.id)}
                    className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-3 ${
                      selectedEnvironments.includes(env.id)
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <env.icon className={`h-8 w-8 ${selectedEnvironments.includes(env.id) ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="font-medium">{env.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Activities */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-semibold mb-1">What activities interest you?</h3>
                <p className="text-sm text-muted-foreground">Select up to 4 activities</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {activities.map((activity) => (
                  <button
                    key={activity}
                    onClick={() => toggleActivity(activity)}
                    className={`px-4 py-2 rounded-full border-2 transition-all text-sm font-medium ${
                      selectedActivities.includes(activity)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {activity}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Budget & Preferences */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Budget per person</span>
                    <span className="text-sm text-primary font-semibold">${budget[0].toLocaleString()}</span>
                  </div>
                  <Slider
                    value={budget}
                    onValueChange={setBudget}
                    min={500}
                    max={10000}
                    step={100}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>$500</span>
                    <span>$10,000+</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Duration</span>
                    <span className="text-sm text-primary font-semibold">{duration[0]} days</span>
                  </div>
                  <Slider
                    value={duration}
                    onValueChange={setDuration}
                    min={3}
                    max={30}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>3 days</span>
                    <span>30 days</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Current stress level</span>
                    <span className="text-sm text-primary font-semibold">{stressLevel[0]}/10</span>
                  </div>
                  <Slider
                    value={stressLevel}
                    onValueChange={setStressLevel}
                    min={1}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Results */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="text-center mb-6">
                <Sparkles className="h-10 w-10 text-primary mx-auto mb-2" />
                <h3 className="text-lg font-semibold">Your AI-Matched Retreats</h3>
                <p className="text-sm text-muted-foreground">
                  Based on your preferences, here are your top matches
                </p>
              </div>

              {matches.length > 0 ? (
                <div className="space-y-3">
                  {matches.map((retreat, i) => (
                    <Card 
                      key={retreat.id} 
                      className="p-4 cursor-pointer hover:border-primary/50 transition-all"
                      onClick={() => navigate(`/retreat/${retreat.id}`)}
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                          {retreat.image && (
                            <img src={retreat.image} alt={retreat.name} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-medium truncate">{retreat.name}</h4>
                            <Badge variant="secondary" className="flex-shrink-0">
                              {retreat.matchScore}% match
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                            <MapPin className="h-3 w-3" />
                            {retreat.location}
                          </div>
                          <div className="flex items-center gap-1 text-sm font-medium text-primary mt-1">
                            <DollarSign className="h-3 w-3" />
                            From ${retreat.price}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No perfect matches found. Try adjusting your preferences.</p>
                  <Button variant="outline" className="mt-4" onClick={() => setStep(1)}>
                    Start Over
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {step <= 4 && (
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setStep(s => s - 1)}
              disabled={step === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
            
            {step < 4 ? (
              <Button
                onClick={() => setStep(s => s + 1)}
                disabled={!canProceed()}
              >
                Continue
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            ) : (
              <Button
                onClick={findMatches}
                disabled={isMatching}
                className="gap-2"
              >
                {isMatching ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Finding Matches...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Find My Retreats
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AIRetreatMatcher;
