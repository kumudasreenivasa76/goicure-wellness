import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { IntakeFormData } from '@/hooks/useGuestIntake';

const BUDGET_OPTIONS = [
  { value: 'under-1000', label: 'Under $1,000' },
  { value: '1000-2500', label: '$1,000 – $2,500' },
  { value: '2500-5000', label: '$2,500 – $5,000' },
  { value: 'over-5000', label: '$5,000+' },
  { value: 'flexible', label: 'Flexible / unsure' },
];

const DURATION_OPTIONS = [
  { value: 'weekend', label: 'Weekend (2–3 days)' },
  { value: '4-7-days', label: '4–7 days' },
  { value: '7-14-days', label: '7–14 days' },
  { value: 'over-14-days', label: '14+ days' },
  { value: 'flexible', label: 'Flexible' },
];

const DATE_OPTIONS = [
  { value: 'specific', label: 'I have specific dates in mind' },
  { value: 'month', label: 'I have a month/season in mind' },
  { value: 'flexible', label: 'I\'m flexible with dates' },
];

const PAYMENT_OPTIONS = [
  { value: 'full', label: 'Pay in full now' },
  { value: 'deposit', label: 'Deposit + pay later' },
  { value: 'depends', label: 'Depends on the retreat' },
];

interface BudgetTimingStepProps {
  formData: IntakeFormData;
  updateFormData: (updates: Partial<IntakeFormData>) => void;
}

export const BudgetTimingStep = ({ formData, updateFormData }: BudgetTimingStepProps) => {
  return (
    <div className="space-y-8">
      {/* Budget */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Budget range (per retreat)</Label>
          <p className="text-sm text-muted-foreground mt-1">This helps us show relevant options first</p>
        </div>
        <RadioGroup
          value={formData.budget_range || ''}
          onValueChange={(value) => updateFormData({ budget_range: value })}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {BUDGET_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.budget_range === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ budget_range: option.value })}
            >
              <RadioGroupItem value={option.value} id={`budget-${option.value}`} />
              <Label htmlFor={`budget-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Duration */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Preferred duration</Label>
        <RadioGroup
          value={formData.duration_preference || ''}
          onValueChange={(value) => updateFormData({ duration_preference: value })}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {DURATION_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.duration_preference === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ duration_preference: option.value })}
            >
              <RadioGroupItem value={option.value} id={`duration-${option.value}`} />
              <Label htmlFor={`duration-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Date Preference */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">When would you like to go?</Label>
        <RadioGroup
          value={formData.preferred_dates?.type || 'flexible'}
          onValueChange={(value) => updateFormData({ preferred_dates: { type: value } })}
          className="space-y-2"
        >
          {DATE_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.preferred_dates?.type === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ preferred_dates: { type: option.value } })}
            >
              <RadioGroupItem value={option.value} id={`date-${option.value}`} />
              <Label htmlFor={`date-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Payment Preference */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Payment preference</Label>
        <RadioGroup
          value={formData.payment_preference || ''}
          onValueChange={(value) => updateFormData({ payment_preference: value })}
          className="space-y-2"
        >
          {PAYMENT_OPTIONS.map((option) => (
            <div 
              key={option.value} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                formData.payment_preference === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ payment_preference: option.value })}
            >
              <RadioGroupItem value={option.value} id={`payment-${option.value}`} />
              <Label htmlFor={`payment-${option.value}`} className="cursor-pointer text-sm font-medium flex-1">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
};
