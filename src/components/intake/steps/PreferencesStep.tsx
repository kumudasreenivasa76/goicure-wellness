import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { IntakeFormData } from '@/hooks/useGuestIntake';

const RETREAT_STYLES = [
  'Luxury & comfort',
  'Nature immersion',
  'Spiritual / silent',
  'Social & group bonding',
  'Clinical / structured',
  'Holistic & traditional',
  'Minimalist / simple',
];

const LOCATION_TYPES = [
  'Beach',
  'Mountains',
  'Forest',
  'Countryside',
  'Near city',
  'No preference',
];

const DESTINATIONS = [
  'USA',
  'Europe',
  'India',
  'Southeast Asia',
  'Latin America',
  'Middle East',
  'Anywhere',
];

const GROUP_OPTIONS = [
  { value: 'small', label: 'Small intimate group (≤10)' },
  { value: 'medium', label: 'Medium (10–20)' },
  { value: 'large', label: 'Large group' },
  { value: 'private', label: 'Private / 1:1' },
  { value: 'no-preference', label: 'No preference' },
];

const LANGUAGES = [
  'English',
  'Spanish',
  'Hindi',
  'French',
  'German',
  'Mandarin',
];

interface PreferencesStepProps {
  formData: IntakeFormData;
  updateFormData: (updates: Partial<IntakeFormData>) => void;
}

export const PreferencesStep = ({ formData, updateFormData }: PreferencesStepProps) => {
  const toggleItem = (
    field: 'retreat_styles' | 'location_types' | 'destination_preferences' | 'languages', 
    item: string
  ) => {
    const current = formData[field] || [];
    if (current.includes(item)) {
      updateFormData({ [field]: current.filter(i => i !== item) });
    } else {
      // Handle exclusive options
      if (item === 'No preference' || item === 'Anywhere') {
        updateFormData({ [field]: [item] });
      } else {
        const filtered = current.filter(i => i !== 'No preference' && i !== 'Anywhere');
        updateFormData({ [field]: [...filtered, item] });
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Retreat Styles */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Preferred retreat style</Label>
          <p className="text-sm text-muted-foreground mt-1">Select all that appeal to you</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {RETREAT_STYLES.map((style) => {
            const isSelected = formData.retreat_styles?.includes(style);
            return (
              <Badge
                key={style}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('retreat_styles', style)}
              >
                {style}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Location Types */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Preferred location type</Label>
          <p className="text-sm text-muted-foreground mt-1">What environment appeals to you?</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {LOCATION_TYPES.map((type) => {
            const isSelected = formData.location_types?.includes(type);
            return (
              <Badge
                key={type}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('location_types', type)}
              >
                {type}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Destinations */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Destination preferences</Label>
          <p className="text-sm text-muted-foreground mt-1">Where would you like to go?</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {DESTINATIONS.map((dest) => {
            const isSelected = formData.destination_preferences?.includes(dest);
            return (
              <Badge
                key={dest}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('destination_preferences', dest)}
              >
                {dest}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Group Preference */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Group size preference</Label>
        <RadioGroup
          value={formData.group_preference || ''}
          onValueChange={(value) => updateFormData({ group_preference: value })}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {GROUP_OPTIONS.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`group-${option.value}`} />
              <Label htmlFor={`group-${option.value}`} className="cursor-pointer text-sm">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Languages */}
      <div className="space-y-3">
        <div>
          <Label className="text-base font-semibold">Language preference</Label>
          <p className="text-sm text-muted-foreground mt-1">Select languages you're comfortable with</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => {
            const isSelected = formData.languages?.includes(lang);
            return (
              <Badge
                key={lang}
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer py-2 px-4 text-sm transition-all hover:scale-105 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
                }`}
                onClick={() => toggleItem('languages', lang)}
              >
                {lang}
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
};
