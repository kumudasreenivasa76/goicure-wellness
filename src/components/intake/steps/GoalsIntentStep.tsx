import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { IntakeFormData } from '@/hooks/useGuestIntake';

const PRIMARY_REASONS = [
  'Reduce stress / burnout',
  'Mental clarity & emotional reset',
  'Physical health & immunity',
  'Yoga & meditation deepening',
  'Detox / cleanse',
  'Trauma / grief healing',
  'Spiritual growth',
  'Digital detox',
  'Longevity / biohacking',
  'Just need a break',
];

const URGENCY_OPTIONS = [
  { value: 'urgent', label: 'I need this urgently' },
  { value: '1-3-months', label: 'In the next 1–3 months' },
  { value: '3-6-months', label: 'In 3–6 months' },
  { value: 'exploring', label: 'Just exploring' },
];

interface GoalsIntentStepProps {
  formData: IntakeFormData;
  updateFormData: (updates: Partial<IntakeFormData>) => void;
}

export const GoalsIntentStep = ({ formData, updateFormData }: GoalsIntentStepProps) => {
  const toggleReason = (reason: string) => {
    const current = formData.primary_reasons || [];
    if (current.includes(reason)) {
      updateFormData({ primary_reasons: current.filter(r => r !== reason) });
    } else if (current.length < 3) {
      updateFormData({ primary_reasons: [...current, reason] });
    }
  };

  return (
    <div className="space-y-8">
      {/* Primary Reasons */}
      <div className="space-y-4">
        <div>
          <Label className="text-base font-semibold">What brings you to a retreat? *</Label>
          <p className="text-sm text-muted-foreground mt-1">Select up to 3 reasons</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRIMARY_REASONS.map((reason) => {
            const isSelected = formData.primary_reasons?.includes(reason);
            return (
              <Badge
                key={reason}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleReason(reason)}
              >
                {reason}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Stress Level */}
      <div className="space-y-4">
        <div>
          <Label className="text-base font-semibold">How are you feeling right now?</Label>
          <p className="text-sm text-muted-foreground mt-1">Rate your current stress level</p>
        </div>
        <div className="px-4">
          <Slider
            value={[formData.stress_level || 3]}
            onValueChange={(value) => updateFormData({ stress_level: value[0] })}
            min={1}
            max={5}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Very calm</span>
            <span>Somewhat stressed</span>
            <span>Extremely overwhelmed</span>
          </div>
        </div>
        <div className="text-center">
          <Badge variant="secondary" className="px-4 py-1.5 text-[15px] font-medium">
            {formData.stress_level === 1 && 'Very calm'}
            {formData.stress_level === 2 && 'Mild stress'}
            {formData.stress_level === 3 && 'Moderate stress'}
            {formData.stress_level === 4 && 'High stress'}
            {formData.stress_level === 5 && 'Overwhelmed'}
          </Badge>
        </div>
      </div>

      {/* Free Text Intent */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Tell us more (optional but encouraged)</Label>
          <p className="text-sm text-muted-foreground mt-1">
            Share in your own words what you're going through or hoping to achieve
          </p>
        </div>
        <Textarea
          value={formData.free_text_intent || ''}
          onChange={(e) => updateFormData({ free_text_intent: e.target.value })}
          placeholder="I've been feeling burnt out from work and need time to reset. I want to reconnect with myself and find some peace..."
          className="min-h-[120px] resize-none"
        />
      </div>

      {/* Urgency */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">When are you looking to go?</Label>
        <RadioGroup
          value={formData.urgency || ''}
          onValueChange={(value) => updateFormData({ urgency: value })}
          className="grid grid-cols-2 gap-3"
        >
          {URGENCY_OPTIONS.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={option.value} />
              <Label htmlFor={option.value} className="cursor-pointer text-sm">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
};
