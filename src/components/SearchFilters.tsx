import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { CalendarIcon, SearchIcon, X, SlidersHorizontal, Star, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedLocation: string;
  setSelectedLocation: (value: string) => void;
  selectedSetting: string;
  setSelectedSetting: (value: string) => void;
  checkInDate?: Date;
  setCheckInDate?: (date: Date | undefined) => void;
  checkOutDate?: Date;
  setCheckOutDate?: (date: Date | undefined) => void;
  dateFlexibility: string;
  setDateFlexibility: (value: string) => void;
  duration: string;
  setDuration: (value: string) => void;
  priceRange: string;
  setPriceRange: (value: string) => void;
  priceMin: number;
  setPriceMin: (value: number) => void;
  priceMax: number;
  setPriceMax: (value: number) => void;
  roomType: string[];
  setRoomType: (value: string[]) => void;
  foodPreferences: string[];
  setFoodPreferences: (value: string[]) => void;
  amenities: string[];
  setAmenities: (value: string[]) => void;
  languages: string[];
  setLanguages: (value: string[]) => void;
  ageGroup: string;
  setAgeGroup: (value: string) => void;
  healthSafety: string[];
  setHealthSafety: (value: string[]) => void;
  sustainability: string[];
  setSustainability: (value: string[]) => void;
  dealsFlexibility: string[];
  setDealsFlexibility: (value: string[]) => void;
  minRating: number;
  setMinRating: (value: number) => void;
  minReviews: number;
  setMinReviews: (value: number) => void;
  availability: string;
  setAvailability: (value: string) => void;
  onSearch?: () => void;
  showAdvanced?: boolean;
  simpleMode?: boolean;
  className?: string;
}

const SearchFilters = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  selectedSetting,
  setSelectedSetting,
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
  dateFlexibility,
  setDateFlexibility,
  duration,
  setDuration,
  priceRange,
  setPriceRange,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  roomType,
  setRoomType,
  foodPreferences,
  setFoodPreferences,
  amenities,
  setAmenities,
  languages,
  setLanguages,
  ageGroup,
  setAgeGroup,
  healthSafety,
  setHealthSafety,
  sustainability,
  setSustainability,
  dealsFlexibility,
  setDealsFlexibility,
  minRating,
  setMinRating,
  minReviews,
  setMinReviews,
  availability,
  setAvailability,
  onSearch,
  showAdvanced = false,
  simpleMode = false,
  className
}: SearchFiltersProps) => {
  const [showFilters, setShowFilters] = useState(showAdvanced);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const categories = [
    { value: 'all', label: 'All Types', icon: '🌟', group: 'All' },
    // Yoga & Mindfulness
    { value: 'gentle-yoga', label: 'Gentle Yoga', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'vinyasa-flow', label: 'Vinyasa Flow', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'restorative-yoga', label: 'Restorative Yoga', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'power-yoga', label: 'Power Yoga', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'kundalini-yoga', label: 'Kundalini Yoga', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'yoga-beginners', label: 'Yoga for Beginners', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'yoga-stress', label: 'Yoga for Stress Relief', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'yoga-meditation', label: 'Yoga + Meditation', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'beach-yoga', label: 'Beach or Outdoor Yoga', icon: '🧘', group: 'Yoga & Mindfulness' },
    { value: 'yoga-ttc', label: 'Yoga Teacher Training', icon: '🧘', group: 'Yoga & Mindfulness' },
    // Meditation & Breathwork
    { value: 'guided-meditation', label: 'Guided Meditation', icon: '🕯️', group: 'Meditation & Breathwork' },
    { value: 'silent-meditation', label: 'Silent Meditation', icon: '🕯️', group: 'Meditation & Breathwork' },
    { value: 'sound-bath', label: 'Sound Bath', icon: '🕯️', group: 'Meditation & Breathwork' },
    { value: 'breathwork', label: 'Deep Breathing & Breathwork', icon: '🕯️', group: 'Meditation & Breathwork' },
    { value: 'yoga-nidra', label: 'Yoga Nidra', icon: '🕯️', group: 'Meditation & Breathwork' },
    { value: 'mindfulness-focus', label: 'Mindfulness for Focus', icon: '🕯️', group: 'Meditation & Breathwork' },
    { value: 'meditation-anxiety', label: 'Meditation for Anxiety', icon: '🕯️', group: 'Meditation & Breathwork' },
    // Detox & Cleanse
    { value: 'juice-cleanse', label: 'Juice or Smoothie Cleanse', icon: '🥬', group: 'Detox & Cleanse' },
    { value: 'plant-detox', label: 'Plant-Based Detox', icon: '🥬', group: 'Detox & Cleanse' },
    { value: 'weight-loss', label: 'Weight Loss Retreat', icon: '🥬', group: 'Detox & Cleanse' },
    { value: 'digital-detox', label: 'Digital Detox', icon: '🥬', group: 'Detox & Cleanse' },
    { value: 'gut-health', label: 'Gut Health Reset', icon: '🥬', group: 'Detox & Cleanse' },
    // Ayurveda & Holistic
    { value: 'ayurveda-treatments', label: 'Ayurveda Body Treatments', icon: '🌸', group: 'Ayurveda & Holistic' },
    { value: 'herbal-oil', label: 'Herbal & Oil Therapies', icon: '🌸', group: 'Ayurveda & Holistic' },
    { value: 'panchakarma', label: 'Full-Body Detox (Panchakarma)', icon: '🌸', group: 'Ayurveda & Holistic' },
    { value: 'ayurveda-nutrition', label: 'Ayurvedic Massage & Nutrition', icon: '🌸', group: 'Ayurveda & Holistic' },
    { value: 'immunity-boost', label: 'Natural Immunity Boost', icon: '🌸', group: 'Ayurveda & Holistic' },
    // Luxury Spa
    { value: 'five-star-spa', label: '5-Star Spa Resorts', icon: '✨', group: 'Luxury Spa' },
    { value: 'oceanfront', label: 'Oceanfront Wellness Hotels', icon: '✨', group: 'Luxury Spa' },
    { value: 'thermal-baths', label: 'Thermal Baths & Hot Springs', icon: '✨', group: 'Luxury Spa' },
    { value: 'couples-spa', label: 'Couples Spa Weekends', icon: '✨', group: 'Luxury Spa' },
    // Women's Wellness
    { value: 'women-only', label: 'Women-Only Retreats', icon: '👩', group: "Women's Wellness" },
    { value: 'self-love', label: 'Self-Love & Confidence', icon: '👩', group: "Women's Wellness" },
    { value: 'hormone-menopause', label: 'Hormone & Menopause Support', icon: '👩', group: "Women's Wellness" },
    { value: 'mother-daughter', label: 'Mother–Daughter Retreats', icon: '👩', group: "Women's Wellness" },
    // Corporate & Leadership
    { value: 'executive-reset', label: 'Executive Stress Reset', icon: '🏢', group: 'Corporate & Leadership' },
    { value: 'team-offsites', label: 'Team Wellness Offsites', icon: '🏢', group: 'Corporate & Leadership' },
    { value: 'mindful-leadership', label: 'Mindful Leadership Training', icon: '🏢', group: 'Corporate & Leadership' },
    // Fitness & Movement
    { value: 'pilates-core', label: 'Pilates for Core Strength', icon: '💪', group: 'Fitness & Movement' },
    { value: 'dance-flow', label: 'Dance & Flow Classes', icon: '💪', group: 'Fitness & Movement' },
    { value: 'fitness-camps', label: 'Weight Loss Fitness Camps', icon: '💪', group: 'Fitness & Movement' },
    // Nature & Adventure
    { value: 'yoga-hiking', label: 'Yoga + Hiking', icon: '🏔️', group: 'Nature & Adventure' },
    { value: 'forest-bathing', label: 'Forest Bathing', icon: '🏔️', group: 'Nature & Adventure' },
    { value: 'beach-surf', label: 'Beach or Surf + Mindfulness', icon: '🏔️', group: 'Nature & Adventure' },
    { value: 'mountain-countryside', label: 'Mountain Retreats', icon: '🏔️', group: 'Nature & Adventure' },
    // Spiritual & Energy
    { value: 'chakra-balancing', label: 'Chakra Balancing', icon: '🔮', group: 'Spiritual & Energy' },
    { value: 'reiki-healing', label: 'Reiki Healing', icon: '🔮', group: 'Spiritual & Energy' },
    { value: 'sound-vibration', label: 'Sound & Vibration Therapy', icon: '🔮', group: 'Spiritual & Energy' },
    // Medical & Longevity
    { value: 'functional-medicine', label: 'Functional Medicine', icon: '🏥', group: 'Medical & Longevity' },
    { value: 'sleep-hormone', label: 'Sleep & Hormone Balance', icon: '🏥', group: 'Medical & Longevity' },
    { value: 'healthy-aging', label: 'Healthy Aging & Longevity', icon: '🏥', group: 'Medical & Longevity' }
  ];

  const locations = [
    { value: 'all', label: 'All Destinations', country: 'All' },
    // USA
    { value: 'usa-california', label: 'California', country: 'USA' },
    { value: 'usa-arizona', label: 'Arizona (Sedona)', country: 'USA' },
    { value: 'usa-new-york', label: 'New York', country: 'USA' },
    { value: 'usa-hawaii', label: 'Hawaii', country: 'USA' },
    { value: 'usa-colorado', label: 'Colorado', country: 'USA' },
    { value: 'usa-florida', label: 'Florida', country: 'USA' },
    // UK
    { value: 'uk-london', label: 'London', country: 'UK' },
    { value: 'uk-scotland', label: 'Scotland', country: 'UK' },
    { value: 'uk-cotswolds', label: 'Cotswolds', country: 'UK' },
    { value: 'uk-cornwall', label: 'Cornwall', country: 'UK' },
    // India
    { value: 'india-rishikesh', label: 'Rishikesh', country: 'India' },
    { value: 'india-goa', label: 'Goa', country: 'India' },
    { value: 'india-kerala', label: 'Kerala', country: 'India' },
    { value: 'india-mysore', label: 'Mysore', country: 'India' },
    { value: 'india-dharamshala', label: 'Dharamshala', country: 'India' },
    // Indonesia
    { value: 'bali-ubud', label: 'Ubud, Bali', country: 'Indonesia' },
    { value: 'bali-canggu', label: 'Canggu, Bali', country: 'Indonesia' },
    { value: 'bali-seminyak', label: 'Seminyak, Bali', country: 'Indonesia' },
    // Thailand
    { value: 'thailand-koh-samui', label: 'Koh Samui', country: 'Thailand' },
    { value: 'thailand-chiang-mai', label: 'Chiang Mai', country: 'Thailand' },
    { value: 'thailand-phuket', label: 'Phuket', country: 'Thailand' },
    { value: 'thailand-bangkok', label: 'Bangkok', country: 'Thailand' },
    // Costa Rica
    { value: 'costa-rica-nosara', label: 'Nosara', country: 'Costa Rica' },
    { value: 'costa-rica-santa-teresa', label: 'Santa Teresa', country: 'Costa Rica' },
    { value: 'costa-rica-monteverde', label: 'Monteverde', country: 'Costa Rica' },
    // Mexico
    { value: 'mexico-tulum', label: 'Tulum', country: 'Mexico' },
    { value: 'mexico-playa-del-carmen', label: 'Playa del Carmen', country: 'Mexico' },
    { value: 'mexico-oaxaca', label: 'Oaxaca', country: 'Mexico' },
    { value: 'mexico-cabo', label: 'Cabo San Lucas', country: 'Mexico' },
    // Greece
    { value: 'greece-santorini', label: 'Santorini', country: 'Greece' },
    { value: 'greece-mykonos', label: 'Mykonos', country: 'Greece' },
    { value: 'greece-crete', label: 'Crete', country: 'Greece' },
    // Spain
    { value: 'spain-barcelona', label: 'Barcelona', country: 'Spain' },
    { value: 'spain-ibiza', label: 'Ibiza', country: 'Spain' },
    { value: 'spain-mallorca', label: 'Mallorca', country: 'Spain' },
    // Italy
    { value: 'italy-tuscany', label: 'Tuscany', country: 'Italy' },
    { value: 'italy-amalfi', label: 'Amalfi Coast', country: 'Italy' },
    { value: 'italy-sicily', label: 'Sicily', country: 'Italy' },
    // France
    { value: 'france-provence', label: 'Provence', country: 'France' },
    { value: 'france-paris', label: 'Paris', country: 'France' },
    { value: 'france-alps', label: 'French Alps', country: 'France' },
    // Switzerland
    { value: 'switzerland-alps', label: 'Swiss Alps', country: 'Switzerland' },
    { value: 'switzerland-zurich', label: 'Zurich', country: 'Switzerland' },
    // Peru
    { value: 'peru-cusco', label: 'Cusco (Sacred Valley)', country: 'Peru' },
    { value: 'peru-lima', label: 'Lima', country: 'Peru' },
    { value: 'peru-machu-picchu', label: 'Machu Picchu', country: 'Peru' },
    // Brazil
    { value: 'brazil-bahia', label: 'Bahia', country: 'Brazil' },
    { value: 'brazil-rio', label: 'Rio de Janeiro', country: 'Brazil' },
    // Other Popular
    { value: 'portugal-algarve', label: 'Algarve, Portugal', country: 'Portugal' },
    { value: 'morocco-marrakech', label: 'Marrakech, Morocco', country: 'Morocco' },
    { value: 'sri-lanka', label: 'Sri Lanka', country: 'Sri Lanka' },
    { value: 'iceland', label: 'Iceland', country: 'Iceland' },
    { value: 'australia-byron-bay', label: 'Byron Bay, Australia', country: 'Australia' },
    { value: 'new-zealand', label: 'New Zealand', country: 'New Zealand' },
    { value: 'japan', label: 'Japan', country: 'Japan' },
    { value: 'maldives', label: 'Maldives', country: 'Maldives' }
  ];

  const settings = [
    { value: 'all', label: 'Any Setting' },
    { value: 'beach', label: 'Beach 🏖️' },
    { value: 'mountain', label: 'Mountain 🏔️' },
    { value: 'forest', label: 'Forest 🌲' },
    { value: 'jungle', label: 'Jungle 🌿' },
    { value: 'desert', label: 'Desert 🏜️' },
    { value: 'island', label: 'Island 🏝️' },
    { value: 'urban', label: 'Urban 🏙️' },
    { value: 'countryside', label: 'Countryside 🌾' }
  ];

  const flexibilityOptions = [
    { value: 'fixed', label: 'Fixed Dates' },
    { value: 'weekend', label: 'This Weekend' },
    { value: 'week', label: 'Next Week' },
    { value: 'month', label: 'Next Month' },
    { value: '3months', label: 'Next 3 Months' },
    { value: 'flexible', label: 'Flexible / Anytime' }
  ];

  const durations = [
    { value: 'all', label: 'Any Duration' },
    { value: 'weekend', label: 'Weekend (1-3 days)' },
    { value: 'short', label: 'Short (4-7 days)' },
    { value: 'week', label: 'One Week+ (8-14 days)' },
    { value: 'long', label: 'Long Stay (15+ days)' }
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'budget', label: 'Budget (<$1,000)' },
    { value: 'mid', label: 'Mid ($1,000-$2,500)' },
    { value: 'premium', label: 'Premium ($2,500-$5,000)' },
    { value: 'luxury', label: 'Luxury ($5,000+)' }
  ];

  const roomTypes = [
    { value: 'private', label: 'Private Room' },
    { value: 'shared', label: 'Shared Room' },
    { value: 'women-only', label: 'Women-only' },
    { value: 'couples', label: 'Couples-only' },
    { value: 'family', label: 'Family-friendly' },
    { value: 'solo', label: 'Solo-traveler friendly' }
  ];

  const foodOptions = [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'raw-organic', label: 'Raw / Organic' },
    { value: 'gluten-free', label: 'Gluten-free' },
    { value: 'dairy-free', label: 'Dairy-free' },
    { value: 'ayurvedic', label: 'Ayurvedic meals' },
    { value: 'detox', label: 'Detox juices / fasting' },
    { value: 'halal', label: 'Halal' },
    { value: 'kosher', label: 'Kosher' }
  ];

  const amenitiesList = [
    { value: 'meals-included', label: 'Meals included' },
    { value: 'free-cancellation', label: 'Free cancellation' },
    { value: 'airport-pickup', label: 'Airport pickup' },
    { value: 'pool-jacuzzi', label: 'Pool / Jacuzzi' },
    { value: 'spa-massage', label: 'Spa & massage center' },
    { value: 'sauna-steam', label: 'Sauna / Steam' },
    { value: 'gym-fitness', label: 'Gym / Fitness center' },
    { value: 'workspace-wifi', label: 'Workspace / Wi-Fi' },
    { value: 'nature-trails', label: 'Nature trails' },
    { value: 'beach-access', label: 'Beach access' }
  ];

  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'portuguese', label: 'Portuguese' },
    { value: 'french', label: 'French' },
    { value: 'german', label: 'German' },
    { value: 'hindi', label: 'Hindi' },
    { value: 'italian', label: 'Italian' }
  ];

  const ageGroups = [
    { value: 'all', label: 'All Ages' },
    { value: '18-24', label: '18-24' },
    { value: '25-40', label: '25-40' },
    { value: '41-60', label: '41-60' },
    { value: '60+', label: '60+' }
  ];

  const healthSafetyOptions = [
    { value: 'medical-staff', label: 'On-site medical staff' },
    { value: 'health-screening', label: 'Health screening required' },
    { value: 'contraindications', label: 'Contraindications check' },
    { value: 'pregnancy-safe', label: 'Pregnancy-safe retreats' }
  ];

  const sustainabilityOptions = [
    { value: 'eco-certified', label: 'Eco-certified property' },
    { value: 'plastic-free', label: 'Plastic-free policy' },
    { value: 'renewable-energy', label: 'Solar / renewable energy' },
    { value: 'community-giveback', label: 'Community give-back programs' }
  ];

  const dealsOptions = [
    { value: 'early-bird', label: 'Early bird discounts' },
    { value: 'last-minute', label: 'Last-minute deals' },
    { value: 'free-cancel', label: 'Free cancellation' },
    { value: 'flexible-dates', label: 'Flexible dates' },
    { value: 'installments', label: 'Pay in installments' }
  ];

  const availabilityOptions = [
    { value: 'all', label: 'All Availability' },
    { value: 'available-now', label: 'Available now' },
    { value: 'waitlist', label: 'Waitlist available' },
    { value: 'custom-dates', label: 'Custom/private dates' }
  ];

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedCategory !== 'all') count++;
    if (selectedLocation !== 'all') count++;
    if (selectedSetting !== 'all') count++;
    if (priceRange !== 'all') count++;
    if (duration !== 'all') count++;
    if (dateFlexibility !== 'fixed') count++;
    if (ageGroup !== 'all') count++;
    if (availability !== 'all') count++;
    if (roomType?.length > 0) count++;
    if (foodPreferences?.length > 0) count++;
    if (amenities?.length > 0) count++;
    if (languages?.length > 0) count++;
    if (healthSafety?.length > 0) count++;
    if (sustainability?.length > 0) count++;
    if (dealsFlexibility?.length > 0) count++;
    if (minRating > 0) count++;
    if (checkInDate || checkOutDate) count++;
    return count;
  };

  const handleQuickFilter = (type: string, value: string) => {
    if (type === 'category') {
      setSelectedCategory(selectedCategory === value ? 'all' : value);
    } else if (type === 'price') {
      setPriceRange(priceRange === value ? 'all' : value);
    } else if (type === 'duration') {
      setDuration(duration === value ? 'all' : value);
    }
  };

  const handleArrayToggle = (array: string[], setArray: (value: string[]) => void, value: string) => {
    const safeArray = array || [];
    if (safeArray.includes(value)) {
      setArray(safeArray.filter(item => item !== value));
    } else {
      setArray([...safeArray, value]);
    }
  };

  const handleClear = () => {
    setSelectedCategory('all');
    setSelectedLocation('all');
    setSelectedSetting('all');
    setPriceRange('all');
    setDuration('all');
    setDateFlexibility('fixed');
    setAgeGroup('all');
    setAvailability('all');
    setRoomType([]);
    setFoodPreferences([]);
    setAmenities([]);
    setLanguages([]);
    setHealthSafety([]);
    setSustainability([]);
    setDealsFlexibility([]);
    setMinRating(0);
    setMinReviews(0);
    setPriceMin(0);
    setPriceMax(10000);
    setCheckInDate?.(undefined);
    setCheckOutDate?.(undefined);
  };

  const quickCategories = [
    { value: 'yoga', label: 'Yoga', icon: '🧘' },
    { value: 'ayahuasca', label: 'Ayahuasca', icon: '🌿' },
    { value: 'wellness', label: 'Wellness', icon: '💚' },
    { value: 'spa', label: 'Spa', icon: '🛀' },
    { value: 'detox', label: 'Detox', icon: '🥬' }
  ];

  const quickPrices = [
    { value: 'budget', label: 'Budget' },
    { value: 'mid', label: 'Mid-Range' },
    { value: 'luxury', label: 'Luxury' }
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {/* Main Search Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/20">
        <div className="space-y-6">
          {/* Search Input */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-white/90 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center">
                <div className="flex items-center flex-1 p-4">
                  <SearchIcon className="w-5 h-5 text-primary mr-3" />
                  <Input
                    placeholder="Search destinations, retreat types, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border-0 bg-transparent text-base placeholder:text-muted-foreground focus:ring-0 focus:outline-none p-0"
                  />
                </div>
                {onSearch && (
                  <Button 
                    onClick={onSearch}
                    className="m-2 px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg"
                  >
                    Search
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Main Filters Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Location</Label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="bg-white/90 border-white/25">
                  <SelectValue placeholder="All Destinations" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50 max-h-[400px]">
                  {Object.entries(
                    locations.reduce((acc, location) => {
                      const country = location.country || 'Other';
                      if (!acc[country]) acc[country] = [];
                      acc[country].push(location);
                      return acc;
                    }, {} as Record<string, typeof locations>)
                  ).map(([country, countryLocations]) => (
                    <div key={country}>
                      {country !== 'All' && (
                        <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                          {country}
                        </div>
                      )}
                      {countryLocations.map((location) => (
                        <SelectItem key={location.value} value={location.value}>
                          {location.label}
                        </SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Check-in Date */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Check-in Date</Label>
              {setCheckInDate ? (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-white/90 border-white/25",
                        !checkInDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkInDate ? format(checkInDate, "PPP") : "Check-in Date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white z-50">
                    <CalendarComponent
                      mode="single"
                      selected={checkInDate}
                      onSelect={setCheckInDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              ) : (
                <div className="h-10 bg-white/50 rounded-md border border-white/25 flex items-center px-3 text-muted-foreground text-sm">
                  Check-in Date
                </div>
              )}
            </div>

            {/* Check-out Date */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Check-out Date</Label>
              {setCheckOutDate ? (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-white/90 border-white/25",
                        !checkOutDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkOutDate ? format(checkOutDate, "PPP") : "Check-out Date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white z-50">
                    <CalendarComponent
                      mode="single"
                      selected={checkOutDate}
                      onSelect={setCheckOutDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              ) : (
                <div className="h-10 bg-white/50 rounded-md border border-white/25 flex items-center px-3 text-muted-foreground text-sm">
                  Check-out Date
                </div>
              )}
            </div>

            {/* Advanced Filters Button */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">More Filters</Label>
              <Button
                variant="outline"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="w-full gap-2 bg-white/90 border-white/25 hover:bg-white"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Advanced Filters</span>
                {getActiveFiltersCount() > 0 && (
                  <Badge variant="destructive" className="ml-1 px-1.5 py-0.5 text-xs rounded-full">
                    {getActiveFiltersCount()}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Filters Section - Collapsible */}
      {showAdvancedFilters && (
        <div className="bg-white/50 backdrop-blur-sm rounded-xl border border-white/30 p-6 shadow-sm space-y-6">
          {/* Basic Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Retreat Type */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Retreat Type</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      <span className="mr-2">{category.icon}</span>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Setting */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Setting</Label>
              <Select value={selectedSetting} onValueChange={setSelectedSetting}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue placeholder="Any Setting" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {settings.map((setting) => (
                    <SelectItem key={setting.value} value={setting.value}>
                      {setting.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Duration */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue placeholder="Any Duration" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {durations.map((duration) => (
                    <SelectItem key={duration.value} value={duration.value}>
                      {duration.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date Flexibility */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Date Flexibility</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select value={dateFlexibility} onValueChange={setDateFlexibility}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {flexibilityOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Price Range</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {priceRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {priceRange === 'custom' && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm">${priceMin}</span>
                  <Slider
                    value={[priceMin, priceMax]}
                    onValueChange={([min, max]) => {
                      setPriceMin(min);
                      setPriceMax(max);
                    }}
                    max={10000}
                    step={100}
                    className="flex-1"
                  />
                  <span className="text-sm">${priceMax}</span>
                </div>
              )}
            </div>
          </div>

          {/* Room Type & Atmosphere */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Room Type & Atmosphere</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {roomTypes.map(room => (
                <div key={room.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`advanced-${room.value}`}
                    checked={roomType.includes(room.value)}
                    onCheckedChange={() => handleArrayToggle(roomType, setRoomType, room.value)}
                  />
                  <Label htmlFor={`advanced-${room.value}`} className="text-sm font-normal">
                    {room.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Food Preferences */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Food Preferences</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {foodOptions.map(food => (
                <div key={food.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`advanced-${food.value}`}
                    checked={foodPreferences.includes(food.value)}
                    onCheckedChange={() => handleArrayToggle(foodPreferences, setFoodPreferences, food.value)}
                  />
                  <Label htmlFor={`advanced-${food.value}`} className="text-sm font-normal">
                    {food.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities & Features */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Amenities & Features</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {amenitiesList.map(amenity => (
                <div key={amenity.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`advanced-${amenity.value}`}
                    checked={amenities.includes(amenity.value)}
                    onCheckedChange={() => handleArrayToggle(amenities, setAmenities, amenity.value)}
                  />
                  <Label htmlFor={`advanced-${amenity.value}`} className="text-sm font-normal">
                    {amenity.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Age Group</Label>
              <Select value={ageGroup} onValueChange={setAgeGroup}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue placeholder="All Ages" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {ageGroups.map(age => (
                    <SelectItem key={age.value} value={age.value}>
                      {age.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Availability</Label>
              <Select value={availability} onValueChange={setAvailability}>
                <SelectTrigger className="bg-white/90">
                  <SelectValue placeholder="All Availability" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {availabilityOptions.map(avail => (
                    <SelectItem key={avail.value} value={avail.value}>
                      {avail.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Minimum Rating</Label>
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4, 5].map((rating) => (
                <div key={rating} className="flex items-center space-x-1">
                  <Checkbox
                    id={`rating-${rating}`}
                    checked={minRating >= rating}
                    onCheckedChange={() => setMinRating(minRating === rating ? 0 : rating)}
                  />
                  <Label htmlFor={`rating-${rating}`} className="flex items-center">
                    {Array(rating).fill(0).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {getActiveFiltersCount() > 0 && (
            <div className="flex justify-center pt-4 border-t border-white/20">
              <Button
                variant="ghost"
                onClick={handleClear}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear All Filters ({getActiveFiltersCount()})
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Advanced Filters - Sheet (Original complex filters) */}
      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent side="right" className="w-full sm:max-w-2xl bg-background text-foreground border-l border-border p-0 overflow-y-auto">
          <SheetHeader className="p-6 border-b border-border">
            <SheetTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Refine Your Search
            </SheetTitle>
            <SheetDescription>
              Use these filters to find your perfect retreat experience
            </SheetDescription>
          </SheetHeader>

          <div className="p-6 space-y-8">
            {/* Basic Filters */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Basic Filters</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Retreat Type</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select retreat type" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {categories.map(cat => (
                        <SelectItem key={cat.value} value={cat.value}>
                          <div className="flex items-center gap-2">
                            <span>{cat.icon}</span>
                            {cat.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select country/region" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {locations.map(loc => (
                        <SelectItem key={loc.value} value={loc.value}>
                          {loc.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Setting</Label>
                  <Select value={selectedSetting} onValueChange={setSelectedSetting}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select setting" />
                    </SelectTrigger>
                    <SelectContent>
                      {settings.map(setting => (
                        <SelectItem key={setting.value} value={setting.value}>
                          {setting.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {durations.map(dur => (
                        <SelectItem key={dur.value} value={dur.value}>
                          {dur.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Dates & Flexibility</h3>
              
              <div className="space-y-2">
                <Label>Date Flexibility</Label>
                <Select value={dateFlexibility} onValueChange={setDateFlexibility}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Choose date option" />
                  </SelectTrigger>
                  <SelectContent>
                    {flexibilityOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {dateFlexibility === 'fixed' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {setCheckInDate && (
                    <div className="space-y-2">
                      <Label>Check-in Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "h-11 w-full justify-start text-left font-normal",
                              !checkInDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkInDate ? format(checkInDate, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={checkInDate}
                            onSelect={setCheckInDate}
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}

                  {setCheckOutDate && (
                    <div className="space-y-2">
                      <Label>Check-out Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "h-11 w-full justify-start text-left font-normal",
                              !checkOutDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkOutDate ? format(checkOutDate, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={checkOutDate}
                            onSelect={setCheckOutDate}
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Price */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Price Range</h3>
              
              <div className="space-y-2">
                <Label>Price Category</Label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select price range" />
                  </SelectTrigger>
                  <SelectContent>
                    {priceRanges.map(price => (
                      <SelectItem key={price.value} value={price.value}>
                        {price.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Custom Price Range: ${priceMin} - ${priceMax}</Label>
                <div className="px-3">
                  <Slider
                    value={[priceMin, priceMax]}
                    onValueChange={([min, max]) => {
                      setPriceMin(min);
                      setPriceMax(max);
                    }}
                    max={15000}
                    min={0}
                    step={100}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Room & Atmosphere */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Room Type & Atmosphere</h3>
              <div className="grid grid-cols-2 gap-3">
                {roomTypes.map(room => (
                  <div key={room.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={room.value}
                      checked={roomType.includes(room.value)}
                      onCheckedChange={() => handleArrayToggle(roomType, setRoomType, room.value)}
                    />
                    <Label htmlFor={room.value} className="text-sm font-normal">
                      {room.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Food Preferences */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Food Preferences</h3>
              <div className="grid grid-cols-2 gap-3">
                {foodOptions.map(food => (
                  <div key={food.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={food.value}
                      checked={foodPreferences.includes(food.value)}
                      onCheckedChange={() => handleArrayToggle(foodPreferences, setFoodPreferences, food.value)}
                    />
                    <Label htmlFor={food.value} className="text-sm font-normal">
                      {food.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities & Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Amenities & Features</h3>
              <div className="grid grid-cols-2 gap-3">
                {amenitiesList.map(amenity => (
                  <div key={amenity.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={amenity.value}
                      checked={amenities.includes(amenity.value)}
                      onCheckedChange={() => handleArrayToggle(amenities, setAmenities, amenity.value)}
                    />
                    <Label htmlFor={amenity.value} className="text-sm font-normal">
                      {amenity.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Filters */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Additional Preferences</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Age Group</Label>
                  <Select value={ageGroup} onValueChange={setAgeGroup}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select age group" />
                    </SelectTrigger>
                    <SelectContent>
                      {ageGroups.map(age => (
                        <SelectItem key={age.value} value={age.value}>
                          {age.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Availability</Label>
                  <Select value={availability} onValueChange={setAvailability}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select availability" />
                    </SelectTrigger>
                    <SelectContent>
                      {availabilityOptions.map(avail => (
                        <SelectItem key={avail.value} value={avail.value}>
                          {avail.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Minimum Rating</Label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(rating => (
                    <Button
                      key={rating}
                      variant={minRating >= rating ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                      className="gap-1"
                    >
                      <Star className={cn("w-4 h-4", minRating >= rating && "fill-current")} />
                      {rating}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Language */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Instruction Language</h3>
              <div className="grid grid-cols-2 gap-3">
                {languageOptions.map(lang => (
                  <div key={lang.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={lang.value}
                      checked={languages.includes(lang.value)}
                      onCheckedChange={() => handleArrayToggle(languages, setLanguages, lang.value)}
                    />
                    <Label htmlFor={lang.value} className="text-sm font-normal">
                      {lang.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Health & Safety */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Health & Safety</h3>
              <div className="grid grid-cols-1 gap-3">
                {healthSafetyOptions.map(health => (
                  <div key={health.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={health.value}
                      checked={healthSafety.includes(health.value)}
                      onCheckedChange={() => handleArrayToggle(healthSafety, setHealthSafety, health.value)}
                    />
                    <Label htmlFor={health.value} className="text-sm font-normal">
                      {health.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Sustainability */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Sustainability</h3>
              <div className="grid grid-cols-1 gap-3">
                {sustainabilityOptions.map(sustain => (
                  <div key={sustain.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={sustain.value}
                      checked={sustainability.includes(sustain.value)}
                      onCheckedChange={() => handleArrayToggle(sustainability, setSustainability, sustain.value)}
                    />
                    <Label htmlFor={sustain.value} className="text-sm font-normal">
                      {sustain.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Deals & Flexibility */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Deals & Flexibility</h3>
              <div className="grid grid-cols-1 gap-3">
                {dealsOptions.map(deal => (
                  <div key={deal.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={deal.value}
                      checked={dealsFlexibility.includes(deal.value)}
                      onCheckedChange={() => handleArrayToggle(dealsFlexibility, setDealsFlexibility, deal.value)}
                    />
                    <Label htmlFor={deal.value} className="text-sm font-normal">
                      {deal.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SheetFooter className="p-6 border-t border-border">
            <div className="flex w-full items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="w-4 h-4" />
                {getActiveFiltersCount()} filters applied
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleClear}>
                  Clear All
                </Button>
                <Button onClick={() => { onSearch?.(); setShowFilters(false); }}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default SearchFilters;