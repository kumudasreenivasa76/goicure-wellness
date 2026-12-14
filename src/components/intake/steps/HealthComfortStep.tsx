import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { IntakeFormData } from '@/hooks/useGuestIntake';

const PHYSICAL_COMFORT = [
  'Low stamina',
  'Joint or back discomfort',
  'Digestive sensitivity',
  'Sleep issues',
  'None of the above',
];

const MENTAL_COMFORT = [
  'High stress',
  'Anxiety',
  'Emotional exhaustion',
  'Difficulty focusing',
  'Prefer calm & quiet',
  'No concerns',
];

const MOBILITY_OPTIONS = [
  { value: 'gentle', label: 'Very gentle activities only' },
  { value: 'moderate', label: 'Moderate (yoga, walking)' },
  { value: 'active', label: 'Active (hiking, fitness)' },
  { value: 'no-preference', label: 'No preference' },
];

const FOOD_PREFERENCES = [
  'Vegetarian',
  'Vegan',
  'Gluten-free',
  'Dairy-free',
  'Ayurvedic',
  'No preference',
];

interface HealthComfortStepProps {
  formData: IntakeFormData;
  updateFormData: (updates: Partial<IntakeFormData>) => void;
}

export const HealthComfortStep = ({ formData, updateFormData }: HealthComfortStepProps) => {
  const toggleItem = (field: 'physical_comfort' | 'mental_comfort' | 'food_preferences', item: string) => {
    const current = formData[field] || [];
    if (current.includes(item)) {
      updateFormData({ [field]: current.filter(i => i !== item) });
    } else {
      // Handle "None" options
      if (item === 'None of the above' || item === 'No concerns' || item === 'No preference') {
        updateFormData({ [field]: [item] });
      } else {
        const filtered = current.filter(i => 
          i !== 'None of the above' && i !== 'No concerns' && i !== 'No preference'
        );
        updateFormData({ [field]: [...filtered, item] });
      }
    }
  };

  const showSafetyWarning = 
    formData.physical_comfort?.some(p => ['Low stamina', 'Joint or back discomfort'].includes(p)) ||
    formData.mental_comfort?.some(m => ['High stress', 'Anxiety', 'Emotional exhaustion'].includes(m));

  return (
    <div className="space-y-8">
      {/* Disclaimer */}
      <Alert className="bg-amber-50 border-amber-200">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800 text-sm">
          We don't provide medical advice. This helps us recommend safe and comfortable retreats for you.
        </AlertDescription>
      </Alert>

      {/* Physical Comfort */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Physical comfort considerations</Label>
          <p className="text-sm text-muted-foreground mt-1">Select any that apply</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {PHYSICAL_COMFORT.map((item) => {
            const isSelected = formData.physical_comfort?.includes(item);
            return (
              <Badge
                key={item}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('physical_comfort', item)}
              >
                {item}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Mental/Emotional Comfort */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Mental / Emotional considerations</Label>
          <p className="text-sm text-muted-foreground mt-1">Select any that apply</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {MENTAL_COMFORT.map((item) => {
            const isSelected = formData.mental_comfort?.includes(item);
            return (
              <Badge
                key={item}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('mental_comfort', item)}
              >
                {item}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Mobility Level */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Activity tolerance</Label>
        <RadioGroup
          value={formData.mobility_level || ''}
          onValueChange={(value) => updateFormData({ mobility_level: value })}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {MOBILITY_OPTIONS.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`mobility-${option.value}`} />
              <Label htmlFor={`mobility-${option.value}`} className="cursor-pointer text-sm">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Food Preferences */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Dietary preferences</Label>
          <p className="text-sm text-muted-foreground mt-1">Select all that apply</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {FOOD_PREFERENCES.map((item) => {
            const isSelected = formData.food_preferences?.includes(item);
            return (
              <Badge
                key={item}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('food_preferences', item)}
              >
                {item}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Safety Notice */}
      {showSafetyWarning && (
        <Alert className="bg-blue-50 border-blue-200">
          <AlertDescription className="text-blue-800 text-sm">
            Some retreats may be intense. We'll prioritize options designed for your comfort and safety.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};
