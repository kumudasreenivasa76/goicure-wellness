// Retreat Onboarding Type Definitions

// System/Auto fields
export interface RetreatSystemInfo {
  id: string;
  host_id: string;
  status: 'draft' | 'submitted' | 'approved' | 'live';
  created_at: string;
  updated_at: string;
  completion_percentage: number;
}

// 1. Retreat Basics
export interface RetreatBasics {
  // 1.1 Retreat Identity
  title: string;
  tagline: string;
  retreat_types: string[];
  duration_days: number;
  duration_nights: number;
  min_guests: number;
  max_guests: number;
  languages: string[];
  /** Arrival dates the retreat runs on, as YYYY-MM-DD. */
  start_dates: string[];
  
  // 1.2 Guest Fit & Eligibility
  ideal_for: string[];
  fitness_level: string;
  age_requirement: string;
  mobility_level: string;
  
  // 1.3 Retreat Highlights
  highlights: string[];
}

// 2. Badges & Tags
export interface RetreatBadges {
  trust_quality: string[];
  wellness_focus: string[];
  style_comfort: string[];
}

// 3. Photos & Media
export interface RetreatMedia {
  hero_image: string;
  gallery_images: string[];
  retreat_experience_photos: string[];
  accommodation_photos: string[];
  room_photos: { room_type: string; photos: string[] }[];
  food_dining_photos: string[];
  location_nature_photos: string[];
}

// 4. About the Retreat
export interface RetreatAbout {
  description: string;
  program_philosophy: string;
  what_youll_learn: string[];
  what_guests_take_home: string[];
}

// 5. Program & Schedule
export interface ProgramSession {
  session_name: string;
  session_type: string;
  start_time: string;
  end_time: string;
  facilitator: string;
  location: string;
  is_optional: boolean;
}

export interface DaySchedule {
  day_number: number;
  day_title: string;
  is_arrival_day: boolean;
  is_departure_day: boolean;
  sessions: ProgramSession[];
}

export interface RetreatProgram {
  modalities: string[];
  daily_schedule: DaySchedule[];
}

// 6. Team & Facilitators
export interface TeamMember {
  id: string;
  full_name: string;
  role: string;
  profile_photo: string;
  short_bio: string;
  full_bio?: string;
  credentials: string[];
  specialties: string[];
  years_experience: string;
}

// 7. Accommodation (Property Level)
export interface RetreatAccommodation {
  accommodation_type: string;
  property_name: string;
  property_description: string;
  environment: string[];
  amenities: string[];
  house_rules: string[];
}

// 8. Rooms & Pricing
export interface RetreatRoom {
  id: string;
  room_name: string;
  room_category: string;
  occupancy: string;
  bed_type: string;
  bathroom_type: string;
  view: string;
  in_room_amenities: string[];
  pricing_type: 'per_person' | 'per_room';
  price: number;
  inventory_count: number;
  photos: string[];
}

// 9. Food & Nutrition
export interface RetreatFood {
  meal_type: string[];
  nutrition_philosophy: string;
  meals_included: string[];
  dining_style: string;
  chef_name: string;
  chef_bio: string;
  sample_menu: string;
  food_photos: string[];
}

// 10. Location & Travel
export interface RetreatLocation {
  venue_name: string;
  full_address: string;
  latitude?: number;
  longitude?: number;
  environment_tags: string[];
  nearby_activities: string[];
  nearby_attractions: string[];
  nearest_airport: string;
  airport_transfer: 'included' | 'paid' | 'not_available';
  transfer_info: string;
  local_transport_options: string[];
  wifi_availability: string;
}

// 11. Policies & Legal
export interface RetreatPolicies {
  cancellation_policy_type: 'free' | 'flexible' | 'moderate' | 'strict' | 'custom';
  custom_cancellation_policy?: string;
  deposit_amount: number;
  deposit_type: 'percentage' | 'fixed';
  balance_due_days: number;
  refund_rules: string;
  health_disclaimer: string;
  contraindications: string[];
  liability_waiver_required: boolean;
  privacy_policy_acknowledgment: boolean;
}

// 12. Add-ons
export interface RetreatAddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  pricing_unit: 'per_person' | 'per_session';
  pre_book_required: boolean;
}

// 13. Trust & Sustainability
export interface RetreatTrust {
  certifications: string[];
  years_active: number;
  guests_served: number;
  average_rating: number;
  is_carbon_neutral: boolean;
  sustainability_practices: string[];
}

// Complete Retreat Onboarding Data
export interface RetreatOnboardingData {
  system: RetreatSystemInfo;
  basics: RetreatBasics;
  badges: RetreatBadges;
  media: RetreatMedia;
  about: RetreatAbout;
  program: RetreatProgram;
  team: TeamMember[];
  accommodation: RetreatAccommodation;
  rooms: RetreatRoom[];
  food: RetreatFood;
  location: RetreatLocation;
  policies: RetreatPolicies;
  addons: RetreatAddOn[];
  trust: RetreatTrust;
}

// Options/Constants
export const RETREAT_TYPES = [
  "Yoga Retreat",
  "Wellness Retreat",
  "Meditation Retreat",
  "Detox & Cleanse",
  "Ayurveda Retreat",
  "Spiritual Retreat",
  "Fitness Retreat",
  "Mental Health / Burnout",
  "Women's Retreat",
  "Men's Retreat",
  "Couples Retreat",
  "Silent Retreat",
  "Digital Detox",
  "Longevity / Biohacking",
  "Nature Immersion",
];

export const LANGUAGES = [
  "English", "Spanish", "French", "German", "Portuguese", "Hindi", "Italian", "Dutch", "Japanese", "Mandarin"
];

export const IDEAL_FOR = [
  "Individuals", "Solo Travelers", "Couples", "Friends", "Corporate Groups", 
  "LGBTQ+ Friendly", "Women Only", "Men Only"
];

export const FITNESS_LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export const AGE_REQUIREMENTS = ["18+", "16+ with Guardian", "21+", "No Restriction"];

export const MOBILITY_LEVELS = ["Fully Accessible", "Moderate Walking Required", "Not Wheelchair Accessible"];

export const HIGHLIGHT_PRESETS = [
  "Nervous System Reset", "Immune Support", "Deep Rest & Recovery", "Nature Immersion",
  "Small Group Experience", "Expert-Led Sessions", "Sustainable Practices", 
  "Community & Connection", "Personalized Attention"
];

export const TRUST_QUALITY_BADGES = [
  "Verified", "Top Rated", "Guest Favorite", "Best Seller", "Best Value"
];

export const WELLNESS_FOCUS_BADGES = [
  "Yoga Focused", "Meditation Focused", "Breathwork", "Sound Healing", 
  "Nervous System Regulation", "Trauma-Informed", "Burnout Recovery", "Detox & Cleanse"
];

export const STYLE_COMFORT_BADGES = [
  "Luxury", "Boutique", "Eco-Friendly", "Sustainable", "Nature Immersion", "Digital Detox"
];

export const PROGRAM_MODALITIES = [
  "Yoga", "Meditation", "Breathwork", "Sound Healing", "Forest Bathing",
  "Workshops", "Free Time", "Ceremonies", "Nature Walks", "Massage/Spa"
];

export const SESSION_TYPES = [
  "Yoga Class", "Meditation", "Breathwork", "Workshop", "Group Activity",
  "Free Time", "Meal", "Ceremony", "Nature Activity", "Spa/Treatment"
];

export const TEAM_ROLES = [
  "Retreat Founder", "Lead Instructor", "Yoga Teacher", "Meditation Guide",
  "Breathwork Facilitator", "Wellness Coach", "Ayurvedic Practitioner", "Guest Teacher"
];

export const EXPERIENCE_LEVELS = ["1-3 years", "3-5 years", "5-10 years", "10+ years"];

export const ACCOMMODATION_TYPES = [
  "Retreat Center", "Wellness Resort", "Eco-Lodge", "Boutique Hotel", 
  "Ashram", "Private Villa", "Farm Stay"
];

export const ENVIRONMENTS = [
  "Forest", "Mountains", "Countryside", "Beach", "Lake", "Desert", "Tropical", "Coastal"
];

export const PROPERTY_AMENITIES = [
  "Yoga Shala", "Meditation Hall", "Spa", "Sauna", "Steam Room", "Cold Plunge",
  "Swimming Pool", "Gym", "Nature Trails", "Wi-Fi", "Cowork Space", "Medical Room",
  "Library", "Garden", "Outdoor Terrace", "Fire Pit"
];

export const HOUSE_RULES = [
  "Alcohol-Free", "Smoke-Free", "Digital Detox", "Quiet Hours", 
  "Adults Only", "Shoes-Off Indoors", "No Pets"
];

export const ROOM_CATEGORIES = [
  "Private Room", "Shared Room", "Suite", "Cabin", "Villa", "Dormitory", "Glamping"
];

export const OCCUPANCY_TYPES = ["Single", "Double", "Triple", "Quad"];

export const BED_TYPES = ["Twin", "Queen", "King", "Bunk"];

export const BATHROOM_TYPES = ["Ensuite", "Shared"];

export const VIEW_TYPES = ["Forest", "Garden", "Mountain", "Ocean", "Pool", "None"];

export const ROOM_AMENITIES = [
  "AC", "Heating", "Balcony", "Desk", "Wardrobe", "Safe", "Mini Fridge",
  "Mosquito Net", "Fan", "Daily Housekeeping"
];

export const MEAL_TYPES = [
  "Vegan", "Vegetarian", "Plant-Based", "Ayurvedic", "Gluten-Free", 
  "Dairy-Free", "Mixed/Omnivore"
];

export const NUTRITION_PHILOSOPHIES = [
  "Ayurvedic", "Anti-Inflammatory", "Gut Healing", "Longevity", "Raw Food",
  "Macrobiotic", "Farm-to-Table", "Organic"
];

export const MEALS_INCLUDED = [
  "Breakfast", "Lunch", "Dinner", "Snacks", "Juices", "Smoothies", "Tea/Coffee"
];

export const DINING_STYLES = ["Buffet", "Community Table", "Plated", "À la carte"];

export const CANCELLATION_POLICIES = [
  { value: 'free', label: 'Free Cancellation' },
  { value: 'flexible', label: 'Flexible - Full refund 7 days before' },
  { value: 'moderate', label: 'Moderate - Full refund 14 days before' },
  { value: 'strict', label: 'Strict - Full refund 30 days before' },
  { value: 'custom', label: 'Custom Policy' },
];

export const CONTRAINDICATIONS = [
  "Pregnancy", "Heart Conditions", "Recent Surgery", "Severe Mental Health Issues",
  "Mobility Limitations", "Certain Medications"
];

export const CERTIFICATIONS = [
  "Yoga Alliance RYT-200", "Yoga Alliance RYT-500", "Wellness Coach Certified",
  "Ayurveda Practitioner", "Meditation Teacher Certified", "First Aid Certified"
];

export const SUSTAINABILITY_PRACTICES = [
  "Solar Power", "Rainwater Harvesting", "Composting", "Plastic-Free",
  "Local Sourcing", "Carbon Offset", "Waste Reduction", "Organic Gardens"
];
