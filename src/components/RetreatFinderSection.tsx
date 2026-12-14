import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Heart,
  Brain,
  Leaf,
  Flower,
  Sun,
  Moon,
  Mountain,
  Waves,
  TreePine,
  Zap,
  Target,
  Clock,
  MapPin,
  DollarSign,
  Check
} from 'lucide-react';

const PRIMARY_REASONS = [
  { label: 'Reduce stress / burnout', icon: Brain },
  { label: 'Mental clarity & reset', icon: Sparkles },
  { label: 'Physical health', icon: Heart },
  { label: 'Yoga & meditation', icon: Flower },
  { label: 'Detox / cleanse', icon: Leaf },
  { label: 'Spiritual growth', icon: Sun },
  { label: 'Digital detox', icon: Zap },
  { label: 'Just need a break', icon: Moon },
];

const RETREAT_TYPES = [
  { label: 'Yoga Retreat', icon: Flower },
  { label: 'Meditation', icon: Brain },
  { label: 'Wellness Spa', icon: Waves },
  { label: 'Nature Escape', icon: TreePine },
  { label: 'Detox Program', icon: Leaf },
  { label: 'Adventure', icon: Mountain },
];

const DURATION_OPTIONS = [
  { value: 'weekend', label: '2-3 days' },
  { value: 'week', label: '5-7 days' },
  { value: 'extended', label: '10-14 days' },
  { value: 'flexible', label: 'Flexible' },
];

const BUDGET_OPTIONS = [
  { value: 'budget', label: 'Under $1,000' },
  { value: 'mid', label: '$1,000 - $2,500' },
  { value: 'premium', label: '$2,500 - $5,000' },
  { value: 'luxury', label: '$5,000+' },
];

export const RetreatFinderSection = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [stressLevel, setStressLevel] = useState(3);
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');

  const toggleReason = (reason: string) => {
    if (selectedReasons.includes(reason)) {
      setSelectedReasons(selectedReasons.filter(r => r !== reason));
    } else if (selectedReasons.length < 3) {
      setSelectedReasons([...selectedReasons, reason]);
    }
  };

  const toggleType = (type: string) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter(t => t !== type));
    } else if (selectedTypes.length < 2) {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleFindRetreats = () => {
    const params = new URLSearchParams();
    if (selectedTypes.length > 0) {
      params.set('category', selectedTypes[0].toLowerCase().replace(' ', '-'));
    }
    if (budget) {
      params.set('budget', budget);
    }
    if (duration) {
      params.set('duration', duration);
    }
    navigate(`/search?${params.toString()}`);
  };

  const canProceed = () => {
    if (currentStep === 0) return selectedReasons.length > 0;
    if (currentStep === 1) return selectedTypes.length > 0;
    return true;
  };

  const steps = [
    {
      title: "What brings you here?",
      subtitle: "Select up to 3 reasons",
      content: (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRIMARY_REASONS.map((reason) => {
            const isSelected = selectedReasons.includes(reason.label);
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-300 h-full ${
                    isSelected 
                      ? 'border-primary bg-primary/10 shadow-lg ring-2 ring-primary/30' 
                      : 'border-border/50 hover:border-primary/50 hover:bg-accent/50'
                  }`}
                  onClick={() => toggleReason(reason.label)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className={`text-xs font-medium ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                      {reason.label}
                    </p>
                    {isSelected && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 right-2"
                      >
                        <Check className="w-4 h-4 text-primary" />
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )
    },
    {
      title: "What type of retreat?",
      subtitle: "Select up to 2 types",
      content: (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {RETREAT_TYPES.map((type) => {
            const isSelected = selectedTypes.includes(type.label);
            const Icon = type.icon;
            return (
              <motion.div
                key={type.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? 'border-primary bg-primary/10 shadow-lg ring-2 ring-primary/30' 
                      : 'border-border/50 hover:border-primary/50 hover:bg-accent/50'
                  }`}
                  onClick={() => toggleType(type.label)}
                >
                  <CardContent className="p-5 text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className={`text-sm font-medium ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                      {type.label}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )
    },
    {
      title: "Duration & Budget",
      subtitle: "Help us find the perfect match",
      content: (
        <div className="space-y-8">
          {/* Stress Level */}
          <div className="space-y-4">
            <Label className="text-sm font-semibold flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              How stressed are you feeling?
            </Label>
            <div className="px-2">
              <Slider
                value={[stressLevel]}
                onValueChange={(value) => setStressLevel(value[0])}
                min={1}
                max={5}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>😌 Calm</span>
                <span>😐 Moderate</span>
                <span>😰 Overwhelmed</span>
              </div>
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Preferred duration
            </Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DURATION_OPTIONS.map((option) => (
                <Button
                  key={option.value}
                  variant={duration === option.value ? 'default' : 'outline'}
                  size="sm"
                  className="w-full"
                  onClick={() => setDuration(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-primary" />
              Budget range
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {BUDGET_OPTIONS.map((option) => (
                <Button
                  key={option.value}
                  variant={budget === option.value ? 'default' : 'outline'}
                  size="sm"
                  className="w-full"
                  onClick={() => setBudget(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-gradient-primary rounded-full px-5 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <span className="text-white text-sm font-semibold">AI-Powered Matching</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Find Retreats That Truly Fit You
              </span>
            </h2>
            <p className="text-muted-foreground text-base max-w-2xl mx-auto">
              Answer a few quick questions and our AI will recommend the perfect wellness retreat for your unique needs
            </p>
          </div>

          {/* Form Card */}
          <Card className="border-2 border-border/50 shadow-xl bg-card/95 backdrop-blur-sm overflow-hidden">
            {/* Progress Bar */}
            <div className="h-1.5 bg-muted">
              <motion.div 
                className="h-full bg-gradient-primary"
                initial={{ width: '33%' }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <CardContent className="p-6 md:p-8">
              {/* Step Indicators */}
              <div className="flex justify-center gap-3 mb-8">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      index === currentStep
                        ? 'bg-primary text-primary-foreground shadow-lg scale-110'
                        : index < currentStep
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
                  </button>
                ))}
              </div>

              {/* Step Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold mb-1">{steps[currentStep].title}</h3>
                    <p className="text-sm text-muted-foreground">{steps[currentStep].subtitle}</p>
                  </div>
                  {steps[currentStep].content}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/50">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </Button>

                <div className="flex gap-1">
                  {steps.map((_, index) => (
                    <div 
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentStep ? 'bg-primary w-6' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>

                {currentStep < steps.length - 1 ? (
                  <Button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleFindRetreats}
                    className="gap-2 bg-gradient-primary hover:opacity-90"
                  >
                    <Sparkles className="w-4 h-4" />
                    Find My Retreats
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Selected Summary */}
          {(selectedReasons.length > 0 || selectedTypes.length > 0) && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center"
            >
              <div className="flex flex-wrap justify-center gap-2">
                {selectedReasons.map((reason) => (
                  <Badge key={reason} variant="secondary" className="text-xs">
                    {reason}
                  </Badge>
                ))}
                {selectedTypes.map((type) => (
                  <Badge key={type} className="text-xs bg-primary/20 text-primary">
                    {type}
                  </Badge>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RetreatFinderSection;
