import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { IntakeFormData } from '@/hooks/useGuestIntake';

const TRAVEL_WILLINGNESS_OPTIONS = [
  { value: 'domestic', label: 'Domestic only' },
  { value: 'international', label: 'International OK' },
  { value: 'nearby', label: 'Prefer nearby' },
  { value: 'depends', label: 'Depends on the experience' },
];

const PASSPORT_OPTIONS = [
  { value: 'valid', label: 'Valid passport' },
  { value: 'renewal', label: 'Need to renew' },
  { value: 'none', label: 'No passport' },
  { value: 'domestic-only', label: 'Domestic travel only' },
];

const TRAVEL_SUPPORT = [
  'Airport pickup',
  'Visa assistance',
  'Travel planning',
  'Accommodation help',
  'I\'ll manage myself',
];

const COMPANION_OPTIONS = [
  { value: 'alone', label: 'Traveling alone' },
  { value: 'partner', label: 'With partner' },
  { value: 'friend', label: 'With friend' },
  { value: 'group', label: 'Group' },
];

interface TravelReadinessStepProps {
  formData: IntakeFormData;
  updateFormData: (updates: Partial<IntakeFormData>) => void;
}

export const TravelReadinessStep = ({ formData, updateFormData }: TravelReadinessStepProps) => {
  const toggleSupport = (item: string) => {
    const current = formData.travel_support || [];
    if (current.includes(item)) {
      updateFormData({ travel_support: current.filter(i => i !== item) });
    } else {
      if (item === "I'll manage myself") {
        updateFormData({ travel_support: [item] });
      } else {
        const filtered = current.filter(i => i !== "I'll manage myself");
        updateFormData({ travel_support: [...filtered, item] });
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Travel Willingness */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Travel willingness</Label>
        <RadioGroup
          value={formData.travel_willingness || ''}
          onValueChange={(value) => updateFormData({ travel_willingness: value })}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {TRAVEL_WILLINGNESS_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.travel_willingness === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ travel_willingness: option.value })}
            >
              <RadioGroupItem value={option.value} id={`travel-${option.value}`} />
              <Label htmlFor={`travel-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Passport Status */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Passport status</Label>
        <RadioGroup
          value={formData.passport_status || ''}
          onValueChange={(value) => updateFormData({ passport_status: value })}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {PASSPORT_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.passport_status === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ passport_status: option.value })}
            >
              <RadioGroupItem value={option.value} id={`passport-${option.value}`} />
              <Label htmlFor={`passport-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Travel Support */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">What travel support would you like?</Label>
          <p className="text-sm text-muted-foreground mt-1">Select all that apply</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {TRAVEL_SUPPORT.map((item) => {
            const isSelected = formData.travel_support?.includes(item);
            return (
              <Badge
                key={item}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleSupport(item)}
              >
                {item}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Companion */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Who are you traveling with?</Label>
        <RadioGroup
          value={formData.companion_status || ''}
          onValueChange={(value) => updateFormData({ companion_status: value })}
          className="grid grid-cols-2 gap-3"
        >
          {COMPANION_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.companion_status === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ companion_status: option.value })}
            >
              <RadioGroupItem value={option.value} id={`companion-${option.value}`} />
              <Label htmlFor={`companion-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Final Message */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-xl p-4 text-center">
        <p className="text-sm text-muted-foreground">
          🎉 You're almost done! Click <strong>"Get My Results"</strong> to receive your personalized retreat recommendations.
        </p>
      </div>
    </div>
  );
};
