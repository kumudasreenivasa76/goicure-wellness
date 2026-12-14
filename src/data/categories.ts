import { 
  Activity, 
  Heart, 
  Leaf, 
  Mountain, 
  Sparkles, 
  Waves, 
  Users, 
  Zap,
  Wind,
  Sun,
  Droplets,
  TreePine,
  Flower2,
  Brain,
  ShieldCheck,
  Home,
  Laptop,
  Palette,
  Calendar,
  Baby,
  Wifi,
  LucideIcon
} from 'lucide-react';

export interface Subcategory {
  id: string;
  name: string;
  keywords: string[];
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
  description: string;
  subcategories: Subcategory[];
  path: string;
}

export const wellnessCategories: Category[] = [
  {
    id: 'yoga-mindfulness',
    name: 'Yoga & Mindfulness',
    icon: Activity,
    color: 'text-purple-600',
    gradient: 'from-purple-500 to-pink-500',
    description: 'Transform your practice with diverse yoga styles',
    path: '/category/yoga-mindfulness',
    subcategories: [
      { id: 'gentle-yoga', name: 'Gentle Yoga', keywords: ['Beginners', 'Calm', 'Relaxation'], description: 'Perfect for beginners and those seeking gentle practice' },
      { id: 'vinyasa-flow', name: 'Vinyasa Flow', keywords: ['Dynamic', 'Energy', 'Movement'], description: 'Dynamic flowing sequences synchronized with breath' },
      { id: 'restorative-yoga', name: 'Restorative Yoga', keywords: ['Deep Rest', 'Healing', 'Props'], description: 'Deep relaxation using props and long holds' },
      { id: 'power-yoga', name: 'Power Yoga', keywords: ['Strength', 'Challenge', 'Fitness'], description: 'Intense strength-building practice' },
      { id: 'kundalini-yoga', name: 'Kundalini Yoga', keywords: ['Energy', 'Awakening', 'Breathwork'], description: 'Awaken inner energy through breath and movement' },
      { id: 'yoga-beginners', name: 'Yoga for Beginners', keywords: ['Introduction', 'Basics', 'Foundations'], description: 'Start your yoga journey with confidence' },
      { id: 'yoga-stress', name: 'Yoga for Stress Relief', keywords: ['Anxiety', 'Calm', 'Relaxation'], description: 'Release tension and find peace' },
      { id: 'yoga-meditation', name: 'Yoga + Meditation', keywords: ['Holistic', 'Mindfulness', 'Balance'], description: 'Combined yoga and meditation practice' },
      { id: 'beach-yoga', name: 'Beach or Outdoor Yoga', keywords: ['Nature', 'Ocean', 'Fresh Air'], description: 'Practice yoga in beautiful natural settings' },
      { id: 'yoga-ttc', name: 'Yoga Teacher Training', keywords: ['Certification', '200hr', 'Professional'], description: 'Become a certified yoga instructor' }
    ]
  },
  {
    id: 'meditation-breathwork',
    name: 'Meditation & Breathwork',
    icon: Wind,
    color: 'text-blue-600',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Find inner peace through meditation practices',
    path: '/category/meditation-breathwork',
    subcategories: [
      { id: 'guided-meditation', name: 'Guided Meditation', keywords: ['Instruction', 'Support', 'Beginners'], description: 'Led meditation for all levels' },
      { id: 'silent-meditation', name: 'Silent Meditation', keywords: ['Vipassana', 'Stillness', 'Retreat'], description: 'Deep silence for inner clarity' },
      { id: 'sound-bath', name: 'Sound Bath or Gong Relaxation', keywords: ['Vibration', 'Healing', 'Relaxation'], description: 'Therapeutic sound experiences' },
      { id: 'breathwork', name: 'Deep Breathing & Breathwork', keywords: ['Pranayama', 'Energy', 'Release'], description: 'Transform through breath' },
      { id: 'yoga-nidra', name: 'Yoga Nidra (Deep Sleep Practice)', keywords: ['Rest', 'Relaxation', 'Healing'], description: 'Conscious deep relaxation' },
      { id: 'mindfulness-focus', name: 'Mindfulness for Focus', keywords: ['Concentration', 'Productivity', 'Clarity'], description: 'Enhance mental clarity' },
      { id: 'meditation-anxiety', name: 'Meditation for Anxiety', keywords: ['Calm', 'Peace', 'Relief'], description: 'Find relief from anxiety' },
      { id: 'evening-calm', name: 'Evening Calm Meditation', keywords: ['Sleep', 'Relaxation', 'Night'], description: 'Wind down for restful sleep' }
    ]
  },
  {
    id: 'detox-cleanse',
    name: 'Detox & Cleanse',
    icon: Droplets,
    color: 'text-green-600',
    gradient: 'from-green-500 to-emerald-500',
    description: 'Refresh and renew your body and mind',
    path: '/category/detox-cleanse',
    subcategories: [
      { id: 'juice-cleanse', name: 'Juice or Smoothie Cleanse', keywords: ['Fasting', 'Nutrition', 'Energy'], description: 'Liquid nutrition cleansing' },
      { id: 'plant-detox', name: 'Plant-Based Detox', keywords: ['Vegan', 'Whole Foods', 'Clean'], description: 'Pure plant-based cleansing' },
      { id: 'weight-loss', name: 'Weight Loss Retreat', keywords: ['Fitness', 'Nutrition', 'Support'], description: 'Sustainable weight management' },
      { id: 'digital-detox', name: 'Digital Detox (No Screens)', keywords: ['Unplug', 'Nature', 'Mindful'], description: 'Disconnect to reconnect' },
      { id: 'gut-health', name: 'Gut Health Reset', keywords: ['Digestion', 'Microbiome', 'Healing'], description: 'Restore digestive wellness' },
      { id: 'mind-body-cleanse', name: 'Mind & Body Cleanse', keywords: ['Holistic', 'Complete', 'Renewal'], description: 'Total system refresh' },
      { id: 'weekend-refresh', name: 'Weekend Refresh Retreat', keywords: ['Quick', 'Reset', 'Recharge'], description: 'Short rejuvenation escapes' },
      { id: 'sleep-detox', name: 'Detox for Better Sleep', keywords: ['Rest', 'Recovery', 'Circadian'], description: 'Restore healthy sleep patterns' }
    ]
  },
  {
    id: 'ayurveda-holistic',
    name: 'Ayurveda & Holistic Healing',
    icon: Leaf,
    color: 'text-amber-600',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Ancient wisdom for modern wellness',
    path: '/category/ayurveda-holistic',
    subcategories: [
      { id: 'ayurveda-treatments', name: 'Ayurveda Body Treatments', keywords: ['Massage', 'Therapy', 'Traditional'], description: 'Authentic Ayurvedic therapies' },
      { id: 'herbal-oil', name: 'Herbal & Oil Therapies', keywords: ['Natural', 'Healing', 'Medicine'], description: 'Traditional herbal healing' },
      { id: 'panchakarma', name: 'Full-Body Detox (Panchakarma)', keywords: ['Cleansing', 'Deep', 'Authentic'], description: 'Complete Ayurvedic detox' },
      { id: 'ayurveda-nutrition', name: 'Ayurvedic Massage & Nutrition', keywords: ['Dosha', 'Diet', 'Wellness'], description: 'Holistic Ayurvedic care' },
      { id: 'immunity-boost', name: 'Natural Immunity Boost', keywords: ['Health', 'Prevention', 'Vitality'], description: 'Strengthen natural defenses' },
      { id: 'holistic-coaching', name: 'Holistic Health Coaching', keywords: ['Lifestyle', 'Guidance', 'Support'], description: 'Comprehensive wellness guidance' },
      { id: 'mind-body-balance', name: 'Mind–Body Balance Programs', keywords: ['Integration', 'Harmony', 'Wellness'], description: 'Integrate mind and body' }
    ]
  },
  {
    id: 'luxury-spa',
    name: 'Luxury Spa & Rejuvenation',
    icon: Sparkles,
    color: 'text-purple-600',
    gradient: 'from-purple-500 to-pink-500',
    description: 'Premium spa experiences and ultimate relaxation',
    path: '/category/luxury-spa',
    subcategories: [
      { id: 'five-star-spa', name: '5-Star Spa Resorts', keywords: ['Luxury', 'Premium', 'Exclusive'], description: 'World-class spa destinations' },
      { id: 'oceanfront', name: 'Oceanfront Wellness Hotels', keywords: ['Beach', 'Sea', 'Views'], description: 'Luxury by the ocean' },
      { id: 'thermal-baths', name: 'Thermal Baths & Hot Springs', keywords: ['Natural', 'Mineral', 'Healing'], description: 'Natural mineral therapy' },
      { id: 'luxury-retreat', name: 'Luxury Mind–Body Retreats', keywords: ['Holistic', 'Premium', 'Wellness'], description: 'High-end holistic experiences' },
      { id: 'sleep-recovery', name: 'Rest & Sleep Recovery', keywords: ['Rejuvenation', 'Rest', 'Renewal'], description: 'Deep restorative programs' },
      { id: 'couples-spa', name: 'Couples Spa Weekends', keywords: ['Romance', 'Together', 'Bonding'], description: 'Romantic spa experiences' },
      { id: 'full-rejuvenation', name: 'Full Rejuvenation Programs', keywords: ['Complete', 'Transformation', 'Renewal'], description: 'Total wellness transformation' }
    ]
  },
  {
    id: 'womens-empowerment',
    name: "Women's Wellness & Empowerment",
    icon: Flower2,
    color: 'text-rose-600',
    gradient: 'from-rose-500 to-pink-500',
    description: 'Holistic health programs for women',
    path: '/category/womens-empowerment',
    subcategories: [
      { id: 'women-only', name: 'Women-Only Retreats', keywords: ['Sisterhood', 'Safe Space', 'Community'], description: 'Exclusive women\'s circles' },
      { id: 'self-love', name: 'Self-Love & Confidence Workshops', keywords: ['Empowerment', 'Growth', 'Strength'], description: 'Build self-confidence' },
      { id: 'hormone-menopause', name: 'Hormone & Menopause Support', keywords: ['Health', 'Balance', 'Natural'], description: 'Natural hormone balance' },
      { id: 'mother-daughter', name: 'Mother–Daughter Retreats', keywords: ['Family', 'Bonding', 'Love'], description: 'Strengthen maternal bonds' },
      { id: 'womens-circles', name: 'Women\'s Circles & Sisterhood', keywords: ['Community', 'Support', 'Connection'], description: 'Connect with other women' },
      { id: 'mindful-leadership', name: 'Mindful Leadership for Women', keywords: ['Career', 'Leadership', 'Growth'], description: 'Leadership development' },
      { id: 'emotional-healing', name: 'Emotional Healing for Women', keywords: ['Trauma', 'Recovery', 'Growth'], description: 'Heal and transform' }
    ]
  },
  {
    id: 'couples-retreats',
    name: 'Couples & Relationship Retreats',
    icon: Heart,
    color: 'text-red-600',
    gradient: 'from-red-500 to-pink-500',
    description: 'Deepen connection and intimacy',
    path: '/category/couples-retreats',
    subcategories: [
      { id: 'romantic-getaway', name: 'Romantic Wellness Getaways', keywords: ['Romance', 'Love', 'Escape'], description: 'Romantic wellness escapes' },
      { id: 'couples-yoga', name: 'Couples Yoga & Meditation', keywords: ['Together', 'Practice', 'Connection'], description: 'Practice together' },
      { id: 'communication', name: 'Reconnect & Communication Workshops', keywords: ['Trust', 'Dialogue', 'Understanding'], description: 'Improve communication' },
      { id: 'relationship-healing', name: 'Relationship Healing', keywords: ['Therapy', 'Growth', 'Repair'], description: 'Heal relationship wounds' },
      { id: 'intimacy-trust', name: 'Intimacy & Trust Building', keywords: ['Connection', 'Closeness', 'Love'], description: 'Deepen intimacy' },
      { id: 'marriage-renewal', name: 'Marriage Renewal Weekends', keywords: ['Commitment', 'Celebration', 'Love'], description: 'Renew your vows' }
    ]
  },
  {
    id: 'mental-emotional',
    name: 'Mental Health & Emotional Healing',
    icon: Brain,
    color: 'text-cyan-600',
    gradient: 'from-cyan-500 to-blue-500',
    description: 'Professional mental health support and emotional growth',
    path: '/category/mental-emotional',
    subcategories: [
      { id: 'burnout-recovery', name: 'Burnout Recovery', keywords: ['Stress', 'Exhaustion', 'Reset'], description: 'Recover from burnout' },
      { id: 'stress-anxiety', name: 'Stress & Anxiety Management', keywords: ['Calm', 'Tools', 'Support'], description: 'Manage stress effectively' },
      { id: 'depression-support', name: 'Depression Support Retreats', keywords: ['Healing', 'Hope', 'Therapy'], description: 'Professional depression support' },
      { id: 'grief-loss', name: 'Grief & Loss Healing', keywords: ['Compassion', 'Support', 'Recovery'], description: 'Navigate loss with support' },
      { id: 'emotional-balance', name: 'Emotional Balance & Inner Calm', keywords: ['Stability', 'Peace', 'Equilibrium'], description: 'Find emotional balance' },
      { id: 'trauma-healing', name: 'Trauma Healing & Support', keywords: ['Safety', 'Recovery', 'Resilience'], description: 'Heal from trauma' },
      { id: 'mindfulness-mental', name: 'Mindfulness for Mental Health', keywords: ['Awareness', 'Practice', 'Wellness'], description: 'Mindfulness for mental wellness' }
    ]
  },
  {
    id: 'spiritual-energy',
    name: 'Spiritual & Energy Healing',
    icon: Sparkles,
    color: 'text-violet-600',
    gradient: 'from-violet-500 to-purple-500',
    description: 'Deep spiritual awakening journeys',
    path: '/category/spiritual-energy',
    subcategories: [
      { id: 'chakra-balancing', name: 'Chakra Balancing', keywords: ['Energy', 'Centers', 'Alignment'], description: 'Balance energy centers' },
      { id: 'reiki-healing', name: 'Reiki Healing', keywords: ['Energy', 'Hands-on', 'Therapy'], description: 'Energy healing practice' },
      { id: 'sound-vibration', name: 'Sound & Vibration Therapy', keywords: ['Frequency', 'Healing', 'Sound'], description: 'Healing through sound' },
      { id: 'moon-ceremonies', name: 'Full Moon & Fire Ceremonies', keywords: ['Ritual', 'Sacred', 'Ceremony'], description: 'Sacred ceremonial practices' },
      { id: 'shamanic', name: 'Shamanic Journeys', keywords: ['Ancient', 'Spirit', 'Journey'], description: 'Traditional shamanic work' },
      { id: 'energy-cleansing', name: 'Energy Cleansing & Meditation', keywords: ['Purification', 'Clearing', 'Reset'], description: 'Cleanse your energy field' },
      { id: 'manifestation', name: 'Manifestation & Mindset Work', keywords: ['Goals', 'Creation', 'Intention'], description: 'Manifest your desires' }
    ]
  },
  {
    id: 'nature-adventure',
    name: 'Nature & Adventure Wellness',
    icon: Mountain,
    color: 'text-emerald-600',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Outdoor adventures combined with wellness',
    path: '/category/nature-adventure',
    subcategories: [
      { id: 'yoga-hiking', name: 'Yoga + Hiking', keywords: ['Trail', 'Nature', 'Movement'], description: 'Combine yoga with hiking' },
      { id: 'forest-bathing', name: 'Forest Bathing (Mindful Walks)', keywords: ['Trees', 'Nature', 'Immersion'], description: 'Immerse in forest healing' },
      { id: 'beach-surf', name: 'Beach or Surf + Mindfulness', keywords: ['Ocean', 'Waves', 'Balance'], description: 'Ocean wellness activities' },
      { id: 'eco-farmstay', name: 'Eco & Farmstay Wellness', keywords: ['Sustainable', 'Farm', 'Nature'], description: 'Eco-friendly farm experiences' },
      { id: 'mountain-countryside', name: 'Mountain or Countryside Retreats', keywords: ['Peace', 'Nature', 'Scenic'], description: 'Peaceful nature retreats' },
      { id: 'outdoor-meditation', name: 'Outdoor Meditation & Cold Water Therapy', keywords: ['Ice', 'Nature', 'Resilience'], description: 'Natural wellness practices' },
      { id: 'nature-connection', name: 'Nature Connection Retreats', keywords: ['Wild', 'Earth', 'Connection'], description: 'Reconnect with nature' }
    ]
  },
  {
    id: 'corporate-leadership',
    name: 'Corporate & Leadership Wellness',
    icon: Users,
    color: 'text-slate-600',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Executive wellness and team development',
    path: '/category/corporate-leadership',
    subcategories: [
      { id: 'executive-reset', name: 'Executive Stress Reset', keywords: ['Leadership', 'Burnout', 'Recovery'], description: 'Reset for leaders' },
      { id: 'team-offsites', name: 'Team Wellness Offsites', keywords: ['Team Building', 'Bonding', 'Culture'], description: 'Team wellness experiences' },
      { id: 'mindful-leadership', name: 'Mindful Leadership Training', keywords: ['Skills', 'Awareness', 'Growth'], description: 'Leadership mindfulness' },
      { id: 'workplace-balance', name: 'Workplace Balance & Focus', keywords: ['Productivity', 'Wellness', 'Performance'], description: 'Work-life integration' },
      { id: 'creative-thinking', name: 'Creative Thinking & Clarity', keywords: ['Innovation', 'Clarity', 'Strategy'], description: 'Enhance creativity' },
      { id: 'corporate-programs', name: 'Corporate Wellness Programs', keywords: ['Employee', 'Health', 'Benefits'], description: 'Custom corporate wellness' }
    ]
  },
  {
    id: 'fitness-movement',
    name: 'Fitness, Pilates & Movement',
    icon: Zap,
    color: 'text-orange-600',
    gradient: 'from-orange-500 to-red-500',
    description: 'Dynamic fitness and movement practices',
    path: '/category/fitness-movement',
    subcategories: [
      { id: 'pilates-core', name: 'Pilates for Core Strength', keywords: ['Core', 'Strength', 'Posture'], description: 'Build core power' },
      { id: 'dance-flow', name: 'Dance & Flow Classes', keywords: ['Movement', 'Joy', 'Expression'], description: 'Express through dance' },
      { id: 'functional-movement', name: 'Functional Movement & Stretch', keywords: ['Mobility', 'Flexibility', 'Performance'], description: 'Improve movement quality' },
      { id: 'tai-chi', name: 'Tai Chi & Martial Arts Balance', keywords: ['Flow', 'Balance', 'Mind-Body'], description: 'Mindful martial arts' },
      { id: 'yoga-strength', name: 'Yoga + Strength Workouts', keywords: ['Hybrid', 'Power', 'Fitness'], description: 'Combined strength training' },
      { id: 'fitness-camps', name: 'Weight Loss Fitness Camps', keywords: ['Transform', 'Results', 'Motivation'], description: 'Intensive fitness programs' }
    ]
  },
  {
    id: 'medical-longevity',
    name: 'Medical Wellness & Longevity',
    icon: ShieldCheck,
    color: 'text-red-600',
    gradient: 'from-red-500 to-orange-500',
    description: 'Medical-grade wellness and longevity programs',
    path: '/category/medical-longevity',
    subcategories: [
      { id: 'functional-medicine', name: 'Functional Medicine Programs', keywords: ['Root Cause', 'Testing', 'Clinical'], description: 'Address root causes' },
      { id: 'sleep-hormone', name: 'Sleep & Hormone Balance', keywords: ['Optimization', 'Health', 'Vitality'], description: 'Optimize hormones and sleep' },
      { id: 'healthy-aging', name: 'Healthy Aging & Longevity', keywords: ['Anti-Aging', 'Vitality', 'Life Extension'], description: 'Age gracefully' },
      { id: 'pain-mobility', name: 'Pain Management & Mobility', keywords: ['Relief', 'Movement', 'Therapy'], description: 'Manage chronic pain' },
      { id: 'recovery-rehab', name: 'Recovery & Rehabilitation', keywords: ['Healing', 'Physical Therapy', 'Post-Surgery'], description: 'Medical recovery support' },
      { id: 'chronic-illness', name: 'Chronic Illness Support', keywords: ['Management', 'Quality of Life', 'Support'], description: 'Live well with illness' },
      { id: 'lifestyle-medicine', name: 'Nutrition & Lifestyle Medicine', keywords: ['Prevention', 'Wellness', 'Diet'], description: 'Evidence-based lifestyle change' }
    ]
  },
  {
    id: 'creative-art',
    name: 'Creative & Art Therapy',
    icon: Palette,
    color: 'text-fuchsia-600',
    gradient: 'from-fuchsia-500 to-pink-500',
    description: 'Healing through creative expression',
    path: '/category/creative-art',
    subcategories: [
      { id: 'painting-drawing', name: 'Painting & Drawing for Relaxation', keywords: ['Art', 'Expression', 'Mindful'], description: 'Create and relax' },
      { id: 'journaling', name: 'Journaling & Self-Discovery', keywords: ['Writing', 'Reflection', 'Growth'], description: 'Write your way to wellness' },
      { id: 'writing-poetry', name: 'Writing or Poetry Retreats', keywords: ['Creative Writing', 'Expression', 'Voice'], description: 'Express through words' },
      { id: 'music-sound', name: 'Music & Sound Creation', keywords: ['Music', 'Therapy', 'Creation'], description: 'Create healing music' },
      { id: 'pottery-craft', name: 'Pottery & Mindful Crafting', keywords: ['Hands-on', 'Meditative', 'Creation'], description: 'Craft mindfully' },
      { id: 'photography', name: 'Photography in Nature', keywords: ['Visual', 'Art', 'Nature'], description: 'Capture natural beauty' }
    ]
  },
  {
    id: 'family-teen',
    name: 'Family & Teen Wellness',
    icon: Baby,
    color: 'text-indigo-600',
    gradient: 'from-indigo-500 to-purple-500',
    description: 'Wellness programs for all ages',
    path: '/category/family-teen',
    subcategories: [
      { id: 'family-yoga', name: 'Family Yoga & Fun Retreats', keywords: ['Together', 'Bonding', 'All Ages'], description: 'Wellness for the whole family' },
      { id: 'teen-mindfulness', name: 'Teen Mindfulness Camps', keywords: ['Youth', 'Awareness', 'Growth'], description: 'Mindfulness for teens' },
      { id: 'parent-child', name: 'Parent–Child Bonding Retreats', keywords: ['Connection', 'Quality Time', 'Love'], description: 'Strengthen family bonds' },
      { id: 'kids-play', name: 'Kids Mindful Play', keywords: ['Children', 'Fun', 'Awareness'], description: 'Mindful activities for kids' },
      { id: 'family-adventure', name: 'Family Adventure + Nature Wellness', keywords: ['Outdoor', 'Activities', 'Fun'], description: 'Active family wellness' }
    ]
  },
  {
    id: 'seasonal-holiday',
    name: 'Seasonal & Holiday Retreats',
    icon: Calendar,
    color: 'text-yellow-600',
    gradient: 'from-yellow-500 to-amber-500',
    description: 'Special seasonal wellness experiences',
    path: '/category/seasonal-holiday',
    subcategories: [
      { id: 'new-year', name: 'New Year Reset', keywords: ['Fresh Start', 'Goals', 'Intention'], description: 'Start the year right' },
      { id: 'spring-cleanse', name: 'Spring Cleanse', keywords: ['Renewal', 'Detox', 'Fresh'], description: 'Spring renewal programs' },
      { id: 'summer-beach', name: 'Summer Beach Wellness', keywords: ['Sun', 'Ocean', 'Vacation'], description: 'Summer wellness escapes' },
      { id: 'autumn-gratitude', name: 'Autumn Gratitude Retreat', keywords: ['Thanksgiving', 'Reflection', 'Harvest'], description: 'Cultivate gratitude' },
      { id: 'winter-recharge', name: 'Winter Rest & Recharge', keywords: ['Cozy', 'Restoration', 'Hibernation'], description: 'Winter wellness' },
      { id: 'christmas-holiday', name: 'Christmas or Thanksgiving Getaways', keywords: ['Holiday', 'Celebration', 'Family'], description: 'Holiday wellness retreats' },
      { id: 'moon-solstice', name: 'Full Moon or Solstice Celebrations', keywords: ['Ceremony', 'Ritual', 'Sacred'], description: 'Celebrate natural cycles' }
    ]
  },
  {
    id: 'digital-conscious',
    name: 'Digital Detox & Conscious Living',
    icon: Wifi,
    color: 'text-teal-600',
    gradient: 'from-teal-500 to-cyan-500',
    description: 'Unplug and live consciously',
    path: '/category/digital-conscious',
    subcategories: [
      { id: 'screen-free', name: 'Screen-Free Retreats', keywords: ['No Phones', 'Disconnect', 'Present'], description: 'Complete digital detox' },
      { id: 'minimalist', name: 'Minimalist Lifestyle Weekends', keywords: ['Simple', 'Less', 'Essential'], description: 'Embrace simplicity' },
      { id: 'off-grid', name: 'Off-Grid Eco Lodges', keywords: ['Nature', 'Sustainable', 'Remote'], description: 'Remote eco experiences' },
      { id: 'nature-immersion', name: 'Nature Immersion Experiences', keywords: ['Wild', 'Forest', 'Earth'], description: 'Deep nature connection' },
      { id: 'silence-retreat', name: 'Peaceful Silence Retreats', keywords: ['Quiet', 'Stillness', 'Meditation'], description: 'Silent meditation retreats' }
    ]
  },
  {
    id: 'online-hybrid',
    name: 'Online & Hybrid Wellness Programs',
    icon: Laptop,
    color: 'text-blue-600',
    gradient: 'from-blue-500 to-indigo-500',
    description: 'Flexible virtual and hybrid wellness',
    path: '/category/online-hybrid',
    subcategories: [
      { id: 'live-online', name: 'Live Online Classes', keywords: ['Virtual', 'Real-Time', 'Interactive'], description: 'Live virtual wellness' },
      { id: 'virtual-yoga', name: 'Virtual Yoga or Meditation', keywords: ['Home Practice', 'Online', 'Convenient'], description: 'Practice from home' },
      { id: 'mindfulness-challenge', name: '21-Day Mindfulness Challenge', keywords: ['Program', 'Structured', 'Guided'], description: 'Guided wellness challenges' },
      { id: 'hybrid-retreat', name: 'Hybrid Retreat (Online + In-Person)', keywords: ['Flexible', 'Blended', 'Best of Both'], description: 'Combined experience' },
      { id: 'wellness-coaching', name: 'Wellness Coaching via Video', keywords: ['Support', 'Guidance', 'Personal'], description: 'One-on-one coaching' },
      { id: 'on-demand', name: 'On-Demand Retreat Library', keywords: ['Anytime', 'Access', 'Flexible'], description: 'Access programs anytime' }
    ]
  },
];

// Helper functions
export const getAllSubcategories = (): Subcategory[] => {
  return wellnessCategories.flatMap(cat => cat.subcategories);
};

export const getCategoryById = (id: string): Category | undefined => {
  return wellnessCategories.find(cat => cat.id === id);
};

export const getSubcategoryById = (categoryId: string, subcategoryId: string): Subcategory | undefined => {
  const category = getCategoryById(categoryId);
  return category?.subcategories.find(sub => sub.id === subcategoryId);
};

export const searchCategories = (query: string): Category[] => {
  const lowerQuery = query.toLowerCase();
  return wellnessCategories.filter(cat => 
    cat.name.toLowerCase().includes(lowerQuery) ||
    cat.description.toLowerCase().includes(lowerQuery) ||
    cat.subcategories.some(sub => 
      sub.name.toLowerCase().includes(lowerQuery) ||
      sub.keywords.some(kw => kw.toLowerCase().includes(lowerQuery))
    )
  );
};
