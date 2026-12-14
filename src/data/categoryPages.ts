import {
  Activity, Apple, Award, Brain, Droplets, Flower, Gem, Heart, Leaf, Mountain, Palette,
  Shield, ShieldCheck, Sparkles, Stethoscope, Sun, Sunrise, Thermometer, TreePine, Users2,
  Utensils, Waves, Wind, Zap,
} from 'lucide-react';
import type { CategoryPageConfig, CategoryRetreat } from '@/components/category/CategoryLandingPage';

import mountainLuxury from '@/assets/destination-mountain-luxury.jpg';
import retreatSpa from '@/assets/retreat-spa.jpg';
import gallerySpa from '@/assets/retreat-gallery-spa.jpg';
import spaTreatment from '@/assets/about-spa-treatment.jpg';
import icelandThermal from '@/assets/retreat-iceland-thermal.jpg';
import austriaThermal from '@/assets/retreat-austria-thermal.jpg';
import retreatThermal from '@/assets/retreat-thermal.jpg';
import retreatDetox from '@/assets/retreat-detox.jpg';
import detoxNutrition from '@/assets/retreat-detox-nutrition.jpg';
import galleryDetox from '@/assets/retreat-gallery-detox.jpg';
import ayurvedaGarden from '@/assets/retreat-ayurveda-garden.jpg';
import keralaAyurveda from '@/assets/retreat-kerala-ayurveda.jpg';
import galleryAyurveda from '@/assets/retreat-gallery-ayurveda.jpg';
import mindfulGanges from '@/assets/retreat-mindful-ganges.jpg';
import retreatMountain from '@/assets/retreat-mountain.jpg';
import swissMountain from '@/assets/retreat-swiss-mountain.jpg';
import forestCabin from '@/assets/corporate-forest-cabin.jpg';
import aboutMountain from '@/assets/about-mountain-retreat.jpg';
import retreatMedical from '@/assets/retreat-medical.jpg';
import medicalExecutive from '@/assets/retreat-medical-executive.jpg';
import retreatMindfulness from '@/assets/retreat-mindfulness.jpg';
import meditationGarden from '@/assets/about-meditation-garden.jpg';
import bigSurMindful from '@/assets/retreat-bigsur-mindful.jpg';
import galleryMeditation from '@/assets/retreat-gallery-meditation.jpg';
import womensWellness from '@/assets/category-womens-wellness.jpg';
import womensCircle from '@/assets/retreat-womens-circle.jpg';
import baliFeminine from '@/assets/retreat-bali-feminine.jpg';
import retreatWomens from '@/assets/retreat-womens.jpg';
import yogaGroup from '@/assets/retreat-yoga-group.jpg';
import retreatYoga from '@/assets/retreat-yoga.jpg';
import galleryYoga from '@/assets/retreat-gallery-yoga.jpg';
import mysoreStudio from '@/assets/retreat-mysore-studio.jpg';

const retreat = (
  id: number, name: string, location: string, duration: string, price: string,
  rating: number, reviewCount: number, image: string, tag: string, highlights: string[],
): CategoryRetreat => ({ id, name, location, duration, price, rating, reviewCount, image, tag, highlights });

const style = (name: string, count: number, description: string) => ({ name, count, description });

export const categoryPages = {
  yoga: {
    slug: 'yoga',
    route: '/yoga',
    label: 'Yoga Retreats',
    tileImage: yogaGroup,
    headline: 'Deepen Your Yoga Practice',
    subtitle: 'Join thousands who have deepened their yoga journey through authentic, transformative retreats led by experienced teachers.',
    heroImage: yogaGroup,
    heroAlt: 'Group yoga practice at a retreat',
    stylesTitle: 'Yoga Styles',
    styles: [
      style('Hatha Yoga', 45, 'Gentle, slow-paced practice'),
      style('Vinyasa Flow', 38, 'Dynamic, breath-synchronized movement'),
      style('Ashtanga', 22, 'Traditional, disciplined practice'),
      style('Yin Yoga', 31, 'Deep, meditative stretches'),
      style('Kundalini', 18, 'Spiritual awakening practice'),
      style('Restorative', 26, 'Therapeutic, healing-focused'),
    ],
    retreatsTitle: 'Featured yoga retreats',
    retreats: [
      retreat(1, 'Traditional Hatha Yoga Immersion', 'Rishikesh, India', '7 days', '$899', 4.9, 142, retreatYoga, 'All Levels', ['Traditional Asanas', 'Pranayama', 'Philosophy', 'Sacred Ganges']),
      retreat(2, 'Vinyasa Flow & Meditation Retreat', 'Ubud, Bali', '10 days', '$1,299', 4.8, 89, galleryYoga, 'Intermediate', ['Dynamic Flow', 'Daily Meditation', 'Jungle Setting', 'Balinese Culture']),
      retreat(3, 'Ashtanga Yoga Intensive', 'Mysore, India', '14 days', '$1,799', 4.9, 67, mysoreStudio, 'Advanced', ['Mysore Style', 'Traditional Teaching', 'Self-Practice', 'Ancient Wisdom']),
    ],
    benefitsTitle: 'Benefits of a yoga retreat',
    benefits: [
      { icon: Heart, title: 'Strength & Flexibility', description: 'Daily guided practice' },
      { icon: Wind, title: 'Breath & Calm', description: 'Pranayama and meditation' },
      { icon: Award, title: 'Expert Teachers', description: 'Experienced, certified instructors' },
      { icon: Users2, title: 'Community', description: 'Practice with like-minded people' },
    ],
    ctaTitle: 'Ready to deepen your practice?',
    ctaText: 'Find a yoga retreat that matches your level, your style, and the kind of place you want to practice in.',
  },

  spa: {
    slug: 'spa',
    route: '/spa',
    label: 'Spa & Wellness',
    tileImage: retreatSpa,
    headline: 'Luxurious Spa Experiences',
    subtitle: 'Indulge in world-class spa treatments and therapeutic wellness experiences. From traditional healing to modern luxury, restore your body and soul.',
    heroImage: retreatSpa,
    heroAlt: 'Luxury spa relaxation environment',
    stylesTitle: 'Spa Experience Types',
    styles: [
      style('Traditional Spa', 42, 'Classic wellness treatments'),
      style('Thermal Springs', 28, 'Natural hot spring therapy'),
      style('Medical Spa', 35, 'Therapeutic treatments'),
      style('Luxury Resort', 51, 'Five-star spa experiences'),
      style('Holistic Healing', 33, 'Mind-body wellness'),
      style('Detox Spa', 26, 'Cleansing treatments'),
    ],
    retreatsTitle: 'Featured spa retreats',
    retreats: [
      retreat(1, 'Luxury Balinese Spa Sanctuary', 'Ubud, Bali', '8 days', '$2,199', 4.9, 203, gallerySpa, 'Luxury', ['Traditional Balinese Massage', 'Flower Bath Rituals', 'Organic Spa Cuisine', 'Jungle Setting']),
      retreat(2, 'Thermal Springs Spa Escape', 'Blue Lagoon, Iceland', '5 days', '$2,499', 4.8, 89, icelandThermal, 'Premium', ['Geothermal Spa', 'Silica Mud Masks', 'Nordic Treatments', 'Northern Lights']),
      retreat(3, 'Mediterranean Wellness Oasis', 'Santorini, Greece', '7 days', '$1,899', 4.7, 156, spaTreatment, 'Boutique', ['Sea Salt Treatments', 'Olive Oil Therapy', 'Sunset Massages', 'Cliffside Views']),
    ],
    benefitsTitle: 'Spa & wellness benefits',
    benefits: [
      { icon: Waves, title: 'Stress Relief', description: 'Deep relaxation and tension release' },
      { icon: Sparkles, title: 'Skin Rejuvenation', description: 'Glowing, healthy skin' },
      { icon: Heart, title: 'Improved Circulation', description: 'Enhanced blood flow' },
      { icon: Palette, title: 'Mental Clarity', description: 'Clear mind and focus' },
    ],
    ctaTitle: 'Ready to relax & rejuvenate?',
    ctaText: 'Discover world-class spa treatments and wellness experiences designed to restore your vitality.',
  },

  detox: {
    slug: 'detox',
    route: '/detox',
    label: 'Detox Programs',
    tileImage: detoxNutrition,
    headline: 'Cleanse Your Body & Mind',
    subtitle: 'Reset your health with expertly guided detox programs. From gentle cleanses to intensive purification journeys in beautiful natural settings.',
    heroImage: retreatDetox,
    heroAlt: 'Fresh, healthy detox retreat setting',
    stylesTitle: 'Detox Program Types',
    styles: [
      style('Juice Cleanse', 28, 'Fresh cold-pressed juices'),
      style('Raw Food', 22, 'Uncooked, natural foods'),
      style('Ayurvedic', 19, 'Traditional Indian detox'),
      style('Intermittent', 15, 'Timed eating patterns'),
      style('Digital', 31, 'Technology-free retreat'),
      style('Colon Cleanse', 12, 'Specialized cleansing'),
    ],
    retreatsTitle: 'Featured detox programs',
    retreats: [
      retreat(1, '7-Day Juice Cleanse & Detox', 'Costa Rica', '7 days', '$1,299', 4.8, 95, detoxNutrition, 'Juice Cleanse', ['Organic Juices', 'Colon Hydrotherapy', 'Yoga Classes', 'Beach Location']),
      retreat(2, 'Ayurvedic Panchakarma Detox', 'Kerala, India', '14 days', '$2,299', 4.9, 67, keralaAyurveda, 'Ayurvedic', ['Traditional Treatments', 'Herbal Medicine', 'Dosha Analysis', 'Expert Guidance']),
      retreat(3, 'Raw Food & Digital Detox', 'Tuscany, Italy', '10 days', '$1,899', 4.7, 103, galleryDetox, 'Raw Food', ['Raw Cuisine', 'No Technology', 'Organic Farm', 'Cooking Classes']),
    ],
    benefitsTitle: 'Benefits of detox programs',
    benefits: [
      { icon: Droplets, title: 'Improved Hydration', description: 'Better cellular function' },
      { icon: Apple, title: 'Enhanced Nutrition', description: 'Nutrient-dense foods' },
      { icon: Heart, title: 'Increased Energy', description: 'Natural vitality boost' },
      { icon: Leaf, title: 'Mental Clarity', description: 'Clearer thinking' },
    ],
    ctaTitle: 'Ready to reset your health?',
    ctaText: 'Start your transformation journey with professionally guided detox programs in stunning locations.',
  },

  ayurveda: {
    slug: 'ayurveda',
    route: '/ayurveda',
    label: 'Ayurveda Wellness',
    tileImage: ayurvedaGarden,
    headline: 'Ancient Healing Wisdom',
    subtitle: 'Experience the 5,000-year-old science of Ayurveda. Balance your doshas, restore natural harmony, and discover holistic healing in its birthplace.',
    heroImage: ayurvedaGarden,
    heroAlt: 'Ayurvedic retreat garden',
    stylesTitle: 'Ayurvedic Treatment Approaches',
    styles: [
      style('Panchakarma', 28, 'Deep detoxification therapy'),
      style('Abhyanga', 35, 'Full body oil massage'),
      style('Shirodhara', 24, 'Oil pouring therapy'),
      style('Rasayana', 19, 'Rejuvenation therapy'),
      style('Dosha Balancing', 31, 'Constitutional healing'),
      style('Herbal Medicine', 26, 'Traditional plant medicine'),
    ],
    retreatsTitle: 'Featured Ayurveda retreats',
    retreats: [
      retreat(1, 'Authentic Panchakarma Detox', 'Kerala, India', '14 days', '$2,299', 4.9, 156, keralaAyurveda, 'Traditional', ['Traditional Panchakarma', 'Dosha Analysis', 'Herbal Medicine', 'Ayurvedic Cuisine']),
      retreat(2, 'Ayurvedic Healing & Yoga Retreat', 'Rishikesh, India', '10 days', '$1,599', 4.8, 203, mindfulGanges, 'Holistic', ['Ayurvedic Massage', 'Yoga Therapy', 'Meditation', 'Sacred Ganges']),
      retreat(3, 'Modern Ayurveda Wellness Escape', 'Goa, India', '8 days', '$1,299', 4.7, 134, galleryAyurveda, 'Modern', ['Modern Ayurveda', 'Beach Setting', 'Organic Treatments', 'Wellness Coaching']),
    ],
    benefitsTitle: 'Ayurveda benefits',
    benefits: [
      { icon: Heart, title: 'Dosha Balance', description: 'Constitutional harmony' },
      { icon: Leaf, title: 'Natural Healing', description: 'Plant-based medicine' },
      { icon: Flower, title: 'Mind-Body Unity', description: 'Holistic wellness approach' },
      { icon: Award, title: 'Longevity', description: 'Enhanced vitality and health' },
    ],
    ctaTitle: 'Discover your Ayurvedic path',
    ctaText: 'Experience authentic Ayurvedic healing with certified practitioners in traditional settings.',
  },

  thermal: {
    slug: 'thermal',
    route: '/thermal',
    label: 'Thermal Springs',
    tileImage: retreatThermal,
    headline: 'Natural Healing Waters',
    subtitle: "Immerse yourself in nature's most therapeutic waters. Experience the healing power of mineral-rich thermal springs in breathtaking natural settings worldwide.",
    heroImage: retreatThermal,
    heroAlt: 'Natural thermal spring pool',
    stylesTitle: 'Types of Thermal Springs',
    styles: [
      style('Geothermal', 23, 'Volcanic heated springs'),
      style('Mineral Rich', 31, 'High mineral content waters'),
      style('Hot Springs', 28, 'Natural heated pools'),
      style('Therapeutic', 19, 'Medical grade treatments'),
      style('Traditional', 15, 'Cultural experiences'),
      style('Luxury Resorts', 27, 'Premium facilities'),
    ],
    retreatsTitle: 'Featured thermal spring retreats',
    retreats: [
      retreat(1, 'Blue Lagoon Geothermal Spa', 'Reykjavik, Iceland', '5 days', '$2,499', 4.9, 189, icelandThermal, 'Premium', ['Silica Mud Masks', 'Geothermal Pools', 'Northern Lights', 'Volcanic Minerals']),
      retreat(2, 'Japanese Onsen Traditional Experience', 'Hakone, Japan', '7 days', '$1,899', 4.8, 156, austriaThermal, 'Authentic', ['Traditional Ryokan', 'Mount Fuji Views', 'Kaiseki Dining', 'Meditation Gardens']),
      retreat(3, 'Pamukkale Cotton Castle Wellness', 'Denizli, Turkey', '6 days', '$1,299', 4.7, 134, gallerySpa, 'Natural Wonder', ['Travertine Terraces', 'Ancient Hierapolis', 'Thermal Pools', 'Mineral Rich Waters']),
    ],
    benefitsTitle: 'Thermal spring benefits',
    benefits: [
      { icon: Droplets, title: 'Mineral Absorption', description: 'Essential minerals through skin' },
      { icon: Heart, title: 'Improved Circulation', description: 'Enhanced blood flow' },
      { icon: Mountain, title: 'Muscle Relaxation', description: 'Natural pain relief' },
      { icon: Thermometer, title: 'Stress Reduction', description: 'Thermal therapy benefits' },
    ],
    ctaTitle: "Experience nature's healing waters",
    ctaText: 'Discover the therapeutic power of thermal springs in stunning natural locations around the world.',
  },

  nature: {
    slug: 'nature',
    route: '/nature',
    label: 'Nature Retreats',
    tileImage: retreatMountain,
    headline: 'Connect with Nature',
    subtitle: 'Immerse yourself in the healing power of nature. From mountain peaks to forest depths, discover wellness through outdoor adventures and natural environments.',
    heroImage: retreatMountain,
    heroAlt: 'Retreat surrounded by mountains and forest',
    stylesTitle: 'Nature Retreat Types',
    styles: [
      style('Mountain Retreats', 32, 'Alpine wellness experiences'),
      style('Forest Bathing', 28, 'Woodland immersion therapy'),
      style('Desert Wellness', 19, 'Arid landscape healing'),
      style('Coastal Retreats', 35, 'Ocean-based wellness'),
      style('River Journeys', 22, 'Waterway adventures'),
      style('Wildlife Encounters', 24, 'Animal connection experiences'),
    ],
    retreatsTitle: 'Featured nature retreats',
    retreats: [
      retreat(1, 'Alpine Wellness & Mountain Yoga', 'Swiss Alps, Switzerland', '7 days', '$2,199', 4.8, 142, swissMountain, 'Mountain Adventure', ['Mountain Hiking', 'Alpine Yoga', 'Fresh Air Therapy', 'Glacier Views']),
      retreat(2, 'Forest Bathing & Mindfulness Retreat', 'Costa Rica Rainforest', '10 days', '$1,799', 4.9, 198, forestCabin, 'Forest Immersion', ['Forest Bathing', 'Wildlife Encounters', 'Canopy Walks', 'Eco Meditation']),
      retreat(3, 'Desert Meditation & Star Gazing', 'Sedona, Arizona', '5 days', '$1,299', 4.7, 156, aboutMountain, 'Desert Spiritual', ['Desert Meditation', 'Red Rock Healing', 'Stargazing', 'Vortex Energy']),
    ],
    benefitsTitle: 'Nature therapy benefits',
    benefits: [
      { icon: TreePine, title: 'Stress Reduction', description: 'Natural cortisol reduction' },
      { icon: Sun, title: 'Vitamin D Boost', description: 'Natural sunlight exposure' },
      { icon: Heart, title: 'Improved Mood', description: 'Natural endorphin release' },
      { icon: Mountain, title: 'Physical Activity', description: 'Enhanced fitness outdoors' },
    ],
    ctaTitle: 'Reconnect with nature',
    ctaText: 'Experience the healing power of natural environments with expert guides in stunning locations.',
  },

  medical: {
    slug: 'medical',
    route: '/medical',
    label: 'Medical Wellness',
    tileImage: retreatMedical,
    headline: 'Evidence-Based Wellness',
    subtitle: 'Combine medical expertise with wellness practices. Experience scientifically-backed health programs led by medical professionals in world-class facilities.',
    heroImage: retreatMedical,
    heroAlt: 'Modern medical wellness facility',
    stylesTitle: 'Medical Wellness Focus Areas',
    styles: [
      style('Preventive Care', 28, 'Early disease prevention'),
      style('Cardiac Health', 22, 'Heart health optimization'),
      style('Metabolic Health', 31, 'Diabetes and metabolism'),
      style('Recovery Programs', 19, 'Post-treatment rehabilitation'),
      style('Executive Health', 15, 'Comprehensive health assessment'),
      style('Longevity Medicine', 24, 'Anti-aging and vitality'),
    ],
    retreatsTitle: 'Featured medical wellness programs',
    retreats: [
      retreat(1, 'Comprehensive Health Assessment Retreat', 'Rochester, Minnesota', '5 days', '$4,999', 4.9, 87, medicalExecutive, 'Executive Health', ['Executive Physical', 'Cardiac Screening', 'Preventive Medicine', 'Nutrition Counseling']),
      retreat(2, 'Cardiac Recovery & Rehabilitation', 'Cleveland, Ohio', '14 days', '$6,799', 4.8, 124, retreatMedical, 'Medical Recovery', ['Cardiac Rehab', 'Exercise Physiology', 'Stress Management', 'Heart-Healthy Nutrition']),
      retreat(3, 'Integrative Medicine & Wellness', 'Baden-Baden, Germany', '10 days', '$3,299', 4.7, 156, austriaThermal, 'Integrative Medicine', ['Medical Diagnostics', 'Thermal Therapy', 'Nutritional Medicine', 'Preventive Care']),
    ],
    benefitsTitle: 'Medical wellness benefits',
    benefits: [
      { icon: Stethoscope, title: 'Medical Supervision', description: 'Professional medical oversight' },
      { icon: Activity, title: 'Health Monitoring', description: 'Continuous health tracking' },
      { icon: ShieldCheck, title: 'Evidence-Based', description: 'Scientifically proven methods' },
      { icon: Heart, title: 'Preventive Care', description: 'Early intervention strategies' },
    ],
    ctaTitle: 'Invest in your health',
    ctaText: 'Experience medical-grade wellness programs designed by healthcare professionals for optimal health.',
  },

  mindfulness: {
    slug: 'mindfulness',
    route: '/mindfulness',
    label: 'Mindfulness Retreats',
    tileImage: retreatMindfulness,
    headline: 'Cultivate Inner Peace',
    subtitle: 'Discover the transformative power of mindfulness meditation. Reduce stress, enhance focus, and find lasting peace through ancient practices and modern techniques.',
    heroImage: retreatMindfulness,
    heroAlt: 'Peaceful meditation setting',
    stylesTitle: 'Mindfulness Practices',
    styles: [
      style('Vipassana', 24, 'Insight meditation practice'),
      style('MBSR', 18, 'Stress reduction program'),
      style('Zen', 15, 'Traditional Zen practice'),
      style('Loving Kindness', 21, 'Compassion meditation'),
      style('Body Scan', 19, 'Mindful body awareness'),
      style('Walking', 16, 'Meditative movement'),
    ],
    retreatsTitle: 'Featured mindfulness retreats',
    retreats: [
      retreat(1, '7-Day Mindfulness & Meditation Intensive', 'Sedona, Arizona', '7 days', '$1,599', 4.9, 124, meditationGarden, 'All Levels', ['Daily Meditation', 'Mindful Walking', 'Silent Periods', 'Nature Immersion']),
      retreat(2, 'Vipassana Silent Retreat', 'Dharamshala, India', '10 days', '$899', 4.8, 89, galleryMeditation, 'Intermediate', ['Noble Silence', 'Traditional Teachings', 'Mountain Setting', 'Authentic Practice']),
      retreat(3, 'Mindfulness-Based Stress Reduction', 'Big Sur, California', '5 days', '$1,299', 4.7, 156, bigSurMindful, 'Beginner', ['MBSR Program', 'Stress Relief', 'Ocean Views', 'Expert Guidance']),
    ],
    benefitsTitle: 'Benefits of mindfulness practice',
    benefits: [
      { icon: Brain, title: 'Enhanced Focus', description: 'Improved concentration and attention' },
      { icon: Shield, title: 'Stress Reduction', description: 'Lower cortisol and anxiety levels' },
      { icon: Heart, title: 'Emotional Balance', description: 'Better emotional regulation' },
      { icon: Zap, title: 'Mental Clarity', description: 'Clearer thinking and decision making' },
    ],
    ctaTitle: 'Ready to find inner peace?',
    ctaText: 'Begin your mindfulness journey with expert teachers in serene, supportive environments.',
  },

  womensHealth: {
    slug: 'womens-health',
    route: '/womens-health',
    label: "Women's Health",
    tileImage: womensWellness,
    headline: "Empowering Women's Wellness",
    subtitle: "Specialized wellness programs designed for women's unique health needs. From hormonal balance to fertility support, nurture your body and spirit.",
    heroImage: womensWellness,
    heroAlt: "Women's wellness retreat",
    stylesTitle: "Women's Health Focus Areas",
    styles: [
      style('Hormonal Health', 32, 'Balance and optimization'),
      style('Fertility Support', 28, 'Conception assistance'),
      style('Menopause Care', 24, 'Transition support'),
      style('Pregnancy Wellness', 19, 'Prenatal and postnatal'),
      style('Mental Health', 35, 'Emotional wellbeing'),
      style('Body Image', 22, 'Self-acceptance journey'),
    ],
    retreatsTitle: "Featured women's health retreats",
    retreats: [
      retreat(1, 'Hormonal Balance & Wellness Retreat', 'Costa Rica', '8 days', '$1,999', 4.8, 142, womensCircle, 'Hormonal Health', ['Hormone Therapy', 'Nutrition Counseling', 'Stress Management', 'Yoga Therapy']),
      retreat(2, 'Fertility & Conception Support Journey', 'Ubud, Bali', '10 days', '$2,299', 4.9, 87, baliFeminine, 'Fertility Support', ['Fertility Acupuncture', 'Prenatal Yoga', 'Nutrition Planning', 'Meditation']),
      retreat(3, 'Menopause Transformation Program', 'Tuscany, Italy', '7 days', '$1,799', 4.7, 156, retreatWomens, 'Menopause Support', ['Menopause Education', 'Herbal Medicine', 'Lifestyle Coaching', 'Support Groups']),
    ],
    benefitsTitle: "Women's wellness benefits",
    benefits: [
      { icon: Heart, title: 'Hormonal Balance', description: 'Natural hormone optimization' },
      { icon: Shield, title: 'Stress Management', description: 'Emotional resilience building' },
      { icon: Flower, title: 'Self-Care Practices', description: 'Personalized wellness routines' },
      { icon: Users2, title: 'Community Support', description: 'Connection with like-minded women' },
    ],
    ctaTitle: 'Prioritize your health',
    ctaText: 'Join specialized programs designed to support women through every stage of life and health.',
  },

  mountain: {
    slug: 'mountain',
    route: '/mountain-escapes',
    label: 'Mountain Wellness',
    tileImage: swissMountain,
    headline: 'Elevate Your Wellness',
    subtitle: 'Discover inner peace and physical renewal in the majestic embrace of mountain wellness retreats. Where altitude meets attitude for transformation.',
    heroImage: mountainLuxury,
    heroAlt: 'Mountain wellness retreat',
    stylesTitle: 'Mountain Wellness Types',
    styles: [
      style('Alpine Retreats', 42, 'High-altitude wellness'),
      style('Forest Mountains', 38, 'Forest bathing experiences'),
      style('Sacred Peaks', 29, 'Spiritual mountain journeys'),
      style('Adventure Therapy', 35, 'Wilderness healing programs'),
      style('Thermal Springs', 26, 'Mountain hot springs'),
      style('Peak Meditation', 31, 'High-altitude meditation'),
    ],
    retreatsTitle: 'Featured mountain retreats',
    retreats: [
      retreat(1, 'Alpine Wellness & Meditation Retreat', 'Swiss Alps, Switzerland', '7 days', '$2,499', 4.9, 167, swissMountain, 'High Altitude Wellness', ['Alpine Yoga', 'Mountain Meditation', 'Forest Bathing', 'Thermal Baths']),
      retreat(2, 'Himalayan Mindfulness Journey', 'Rishikesh, India', '10 days', '$1,899', 4.8, 234, mindfulGanges, 'Spiritual Mountain Journey', ['Mountain Trekking', 'Sacred Sites', 'Meditation Caves', 'Yoga Philosophy']),
      retreat(3, 'Rocky Mountain Adventure Therapy', 'Aspen, Colorado', '6 days', '$1,799', 4.7, 189, aboutMountain, 'Mountain Adventure', ['Adventure Therapy', 'Wilderness Skills', 'Mountain Air Therapy', 'Peak Experiences']),
    ],
    benefitsTitle: 'Mountain wellness benefits',
    benefits: [
      { icon: Mountain, title: 'Altitude Healing', description: 'Fresh mountain air therapy' },
      { icon: TreePine, title: 'Forest Bathing', description: 'Immersive nature connection' },
      { icon: Wind, title: 'Stress Relief', description: 'Natural stress reduction' },
      { icon: Sunrise, title: 'Peak Experiences', description: 'Transformative moments' },
    ],
    ctaTitle: 'Reach new heights of wellness',
    ctaText: 'Elevate your mind, body, and spirit with transformative mountain wellness experiences.',
  },
} satisfies Record<string, CategoryPageConfig>;

export const allCategoryPages: CategoryPageConfig[] = Object.values(categoryPages);
