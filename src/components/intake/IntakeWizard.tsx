import { useState, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  Heart, 
  Sparkles, 
  DollarSign, 
  Plane,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X
} from 'lucide-react';
import { useGuestIntake } from '@/hooks/useGuestIntake';
import { GoalsIntentStep } from './steps/GoalsIntentStep';
import { HealthComfortStep } from './steps/HealthComfortStep';
import { PreferencesStep } from './steps/PreferencesStep';
import { BudgetTimingStep } from './steps/BudgetTimingStep';
import { TravelReadinessStep } from './steps/TravelReadinessStep';
import { IntakeResults } from './IntakeResults';

const GREEN_VARS = { '--primary': '159 54% 20%', '--ring': '159 54% 20%' } as CSSProperties;

const STEP_HEADINGS = [
  'What do you want from a retreat?',
  'Your health and comfort',
  'The style of retreat you like',
  'Your budget and dates',
  'Getting there',
];

const STEPS = [
  { id: 1, title: 'Goals', icon: Target },
  { id: 2, title: 'Health', icon: Heart },
  { id: 3, title: 'Style', icon: Sparkles },
  { id: 4, title: 'Budget', icon: DollarSign },
  { id: 5, title: 'Travel', icon: Plane },
];

interface IntakeWizardProps {
  onClose: () => void;
  embedded?: boolean;
}

export const IntakeWizard = ({ onClose, embedded = false }: IntakeWizardProps) => {
  const {
    currentStep,
    formData,
    aiResult,
    isLoading,
    isSaving,
    isAnalyzing,
    updateFormData,
    nextStep,
    prevStep,
    goToStep,
    submitForAnalysis,
    resetForm,
  } = useGuestIntake();

  const [showResults, setShowResults] = useState(false);

  const progress = (currentStep / 5) * 100;

  const handleNext = async () => {
    if (currentStep === 5) {
      await submitForAnalysis();
      setShowResults(true);
    } else {
      await nextStep();
    }
  };

  const handleStartOver = () => {
    resetForm();
    setShowResults(false);
  };

  const handleStepClick = (stepId: number) => {
    if (stepId <= currentStep) {
      goToStep(stepId);
    }
  };

  if (isLoading) {
    const loadingCard = (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center py-6">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground text-sm">Loading...</span>
        </CardContent>
      </Card>
    );

    if (embedded) return loadingCard;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">{loadingCard}</div>
      </div>
    );
  }

  if (showResults && aiResult) {
    return (
      <IntakeResults 
        result={aiResult} 
        onClose={onClose}
        onStartOver={handleStartOver}
        embedded={embedded}
      />
    );
  }

  const wizardCard = (
    <Card
      style={GREEN_VARS}
      className="flex max-h-full flex-col overflow-hidden rounded-[22px] border border-neutral-200/80 bg-white font-jakarta shadow-[0_2px_4px_rgba(16,24,40,0.05),0_30px_60px_-24px_rgba(16,24,40,0.35)]"
    >
      <div className="border-b border-neutral-200/80 bg-[#F6F8F5] px-5 pb-7 pt-6 md:px-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]">Step {currentStep} of 5</p>
            <h2 className="mt-1 font-outfit text-[22px] font-semibold leading-tight text-[#0F2F25] md:text-2xl">{STEP_HEADINGS[currentStep - 1]}</h2>
          </div>
          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:bg-neutral-100"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-6 flex items-center gap-2">
          {STEPS.map((step) => {
            const StepIcon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            const isClickable = step.id <= currentStep;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepClick(step.id)}
                disabled={!isClickable || isSaving}
                aria-current={isActive ? 'step' : undefined}
                className={`flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border px-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'border-[#174D3A] bg-[#174D3A] text-white'
                    : isCompleted
                    ? 'border-[#CFE3D6] bg-[#EAF2EA] text-[#174D3A] hover:bg-[#DDEBE0]'
                    : 'cursor-not-allowed border-neutral-200 bg-white text-neutral-400'
                }`}
              >
                <StepIcon className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden text-[13px] sm:inline">{step.title}</span>
              </button>
            );
          })}
        </div>
        <Progress value={progress} className="mt-6 h-1.5 bg-neutral-200" />
      </div>

      <CardContent className="min-h-[260px] flex-1 overflow-y-auto px-5 py-6 md:px-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.15 }}
          >
            {currentStep === 1 && (
              <GoalsIntentStep formData={formData} updateFormData={updateFormData} />
            )}
            {currentStep === 2 && (
              <HealthComfortStep formData={formData} updateFormData={updateFormData} />
            )}
            {currentStep === 3 && (
              <PreferencesStep formData={formData} updateFormData={updateFormData} />
            )}
            {currentStep === 4 && (
              <BudgetTimingStep formData={formData} updateFormData={updateFormData} />
            )}
            {currentStep === 5 && (
              <TravelReadinessStep formData={formData} updateFormData={updateFormData} />
            )}
          </motion.div>
        </AnimatePresence>
      </CardContent>

      <div className="flex items-center justify-between gap-3 border-t border-neutral-200/80 bg-[#F6F8F5] px-5 py-4 md:px-7">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1 || isSaving}
          className="h-11 gap-1.5 rounded-full border-neutral-300 bg-white px-5 text-[15px] font-medium text-[#0F2F25]"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        <Button
          onClick={handleNext}
          disabled={isSaving || isAnalyzing}
          className="h-11 min-w-[150px] gap-1.5 rounded-full bg-[#174D3A] px-6 text-[15px] font-medium text-white hover:bg-[#123E2F]"
        >
          {isSaving || isAnalyzing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {isAnalyzing ? 'Finding matches...' : 'Saving...'}
            </>
          ) : currentStep === 5 ? (
            <>
              See my retreats
              <ChevronRight className="h-4 w-4" />
            </>
          ) : (
            <>
              Next
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </Card>
  );

  if (embedded) {
    return wizardCard;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F18]/55 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="flex max-h-[calc(100vh-2rem)] w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Find a retreat that fits you"
      >
        <div className="flex w-full flex-col">{wizardCard}</div>
      </motion.div>
    </div>
  );
};