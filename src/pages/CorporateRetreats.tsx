import { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { 
  Users, Globe, Calendar, ArrowRight, Star, 
  Send, ChevronDown, Check, MapPin, Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import heroImage from '@/assets/corporate-team-outdoor.jpg';
import beachYogaImage from '@/assets/corporate-beach-yoga.jpg';
import meditationRoomImage from '@/assets/corporate-meditation-room.jpg';
import forestCabinImage from '@/assets/corporate-forest-cabin.jpg';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const CorporateRetreats = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);
  
  // AI Planner State
  const [plannerStep, setPlannerStep] = useState(0);
  const [plannerData, setPlannerData] = useState({
    retreatType: '',
    teamSize: [30],
    duration: [5],
    budget: [50000],
    goals: [] as string[],
    destination: '',
    activities: [] as string[]
  });

  const [proposalForm, setProposalForm] = useState({
    companyName: '', contactName: '', email: '', phone: '', 
    employeeCount: '', goals: '', budget: '', timeline: '', industry: ''
  });

  const stats = [
    { value: "73%", label: "Burnout Reduction" },
    { value: "4.2x", label: "ROI Average" },
    { value: "89%", label: "Team Satisfaction" },
    { value: "500+", label: "Companies Served" }
  ];

  const retreatTypes = [
    { id: 'wellness', name: 'Wellness Reset', desc: 'Deep relaxation and stress relief' },
    { id: 'leadership', name: 'Leadership Offsite', desc: 'Strategic planning and team alignment' },
    { id: 'teambuilding', name: 'Team Bonding', desc: 'Strengthen connections and culture' },
    { id: 'mindfulness', name: 'Mindfulness Focus', desc: 'Meditation and mental clarity' }
  ];

  const destinations = [
    { id: 'bali', name: 'Bali, Indonesia', image: beachYogaImage },
    { id: 'alps', name: 'Swiss Alps', image: forestCabinImage },
    { id: 'sedona', name: 'Sedona, Arizona', image: heroImage },
    { id: 'costarica', name: 'Costa Rica', image: meditationRoomImage }
  ];

  const goalOptions = [
    'Reduce burnout', 'Improve communication', 'Leadership development',
    'Team bonding', 'Stress management', 'Creativity boost',
    'Physical wellness', 'Mental health', 'Employee retention'
  ];

  const activityOptions = [
    'Yoga & Meditation', 'Nature Hikes', 'Spa & Massage',
    'Team Workshops', 'Executive Coaching', 'Mindful Dining',
    'Sound Healing', 'Digital Detox', 'Adventure Sports'
  ];

  const features = [
    {
      title: 'Personalized Planning',
      desc: 'We analyze your team needs and create personalized retreat programs',
      image: meditationRoomImage
    },
    {
      title: 'Curated Destinations',
      desc: 'Hand-picked wellness retreats across 35+ countries worldwide',
      image: forestCabinImage
    },
    {
      title: 'Measurable Results',
      desc: 'Track wellness metrics and ROI with our post-retreat analytics',
      image: beachYogaImage
    }
  ];

  const services = [
    {
      title: 'Executive Wellness Retreats',
      desc: 'Curated sanctuary experiences for discerning leaders. Restore clarity and purpose through personalized wellness programs in exceptional destinations.',
      features: ['Private wellness consultations', 'Executive coaching sessions', 'Bespoke restoration programs']
    },
    {
      title: 'Team Cohesion Experiences',
      desc: 'Transform workplace dynamics through shared wellness journeys. Build authentic connections and lasting trust in inspiring natural settings.',
      features: ['Guided group activities', 'Connection workshops', 'Shared wellness rituals']
    },
    {
      title: 'Burnout Recovery Programs',
      desc: 'Gentle yet profound healing journeys for depleted teams. Rediscover balance through time-honored wellness practices and expert guidance.',
      features: ['Holistic restoration', 'Mindfulness practices', 'Nutritional renewal']
    },
    {
      title: 'Innovation & Creativity Retreats',
      desc: 'Unlock fresh perspectives in serene environments. Where stillness meets inspiration, breakthrough thinking naturally emerges.',
      features: ['Creative immersion', 'Nature-led ideation', 'Mindful innovation']
    },
    {
      title: 'Strategic Planning Offsites',
      desc: 'Elevate strategic thinking through wellness integration. Gain clarity and alignment in thoughtfully designed retreat environments.',
      features: ['Focused visioning', 'Aligned planning', 'Reflective strategy']
    },
    {
      title: 'Employee Recognition Retreats',
      desc: 'Honor excellence with meaningful wellness experiences. Celebrate achievement while nurturing the culture that drives success.',
      features: ['Recognition ceremonies', 'Gratitude practices', 'Team celebration']
    }
  ];

  const retreatExamples = [
    {
      title: 'Tech Startup Reset',
      company: '50-person tech team',
      location: 'Bali, Indonesia',
      duration: '5 days',
      focus: 'Burnout recovery & team bonding',
      image: beachYogaImage,
      results: ['32% stress reduction', '95% satisfaction', 'Improved retention']
    },
    {
      title: 'Executive Leadership Summit',
      company: 'Fortune 500 C-Suite',
      location: 'Swiss Alps',
      duration: '3 days',
      focus: 'Strategic visioning & wellness',
      image: forestCabinImage,
      results: ['Enhanced decision making', 'Leadership alignment', 'Renewed energy']
    },
    {
      title: 'Remote Team Reunion',
      company: '120+ distributed team',
      location: 'Costa Rica',
      duration: '7 days',
      focus: 'Connection & collaboration',
      image: meditationRoomImage,
      results: ['40% better communication', 'Team cohesion', 'Culture boost']
    },
    {
      title: 'Sales Team Recharge',
      company: 'Enterprise sales org',
      location: 'Sedona, Arizona',
      duration: '4 days',
      focus: 'Performance & motivation',
      image: heroImage,
      results: ['28% productivity increase', 'Goal clarity', 'Motivation surge']
    }
  ];

  const proposalPackages = [
    {
      name: 'Essential',
      price: 'From $1,500',
      perPerson: 'per person',
      description: 'Perfect for small teams looking for a wellness boost',
      features: [
        'Up to 30 team members',
        '3-day retreat program',
        'Accommodation included',
        'Daily wellness activities',
        'Group meals',
        'Basic transportation'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: 'From $3,000',
      perPerson: 'per person',
      description: 'Comprehensive program for growing teams',
      features: [
        'Up to 100 team members',
        '5-day retreat program',
        'Premium accommodation',
        'Executive wellness coaching',
        'Team building workshops',
        'Airport transfers included',
        'Post-retreat wellness report'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      perPerson: 'tailored pricing',
      description: 'Fully customized for large organizations',
      features: [
        'Unlimited team size',
        'Flexible duration',
        'Private venue options',
        'Dedicated wellness team',
        'Multi-location programs',
        'ROI tracking & analytics',
        '24/7 concierge support',
        'Annual wellness strategy'
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      quote: "This wasn't just a retreat — it was a turning point for our company culture.",
      author: "Sarah Chen", role: "VP People Ops", company: "Stripe"
    },
    {
      quote: "The recommendations were spot-on. Our team came back transformed.",
      author: "Marcus Johnson", role: "CPO", company: "Salesforce"
    },
    {
      quote: "Best investment we've made in employee wellness. The ROI was immediate.",
      author: "Emily Rodriguez", role: "CEO", company: "Figma"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalForm.companyName || !proposalForm.email) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    toast({ 
      title: "Proposal request submitted!", 
      description: "Our team will contact you within 24 hours." 
    });
  };

  const nextPlannerStep = () => setPlannerStep(prev => Math.min(prev + 1, 4));
  const prevPlannerStep = () => setPlannerStep(prev => Math.max(prev - 1, 0));

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Corporate wellness" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/60" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Corporate Wellness</p>
              <h1 className="text-4xl md:text-5xl font-outfit font-medium text-stone-900 mb-5 leading-tight">
                Transform Your Team's Wellbeing
              </h1>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Curated retreat experiences that reduce burnout, strengthen teams, and create lasting positive change. Trusted by 500+ leading companies.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Button 
                  size="lg" 
                  className="h-12 px-8 bg-stone-700 hover:bg-stone-600 rounded-full"
                  onClick={() => document.getElementById('ai-planner')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Plan Your Retreat
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-12 px-8 border-stone-300 rounded-full"
                  onClick={() => document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get Proposal
                </Button>
              </div>

              <div className="flex flex-wrap gap-8">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl font-semibold text-stone-900">{stat.value}</div>
                    <div className="text-sm text-stone-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-stone-400" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900 mb-4">
              Comprehensive Wellness Solutions
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              From executive retreats to company-wide wellness programs, we design experiences that deliver real results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="group p-6 h-full bg-white border border-stone-200 hover:border-stone-300 hover:shadow-lg transition-all duration-300 rounded-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-sm font-outfit font-medium text-stone-600 group-hover:bg-stone-200 transition-colors">
                      0{i + 1}
                    </span>
                    <div className="h-px flex-1 bg-stone-200 group-hover:bg-stone-300 transition-colors" />
                  </div>
                  <h3 className="font-outfit text-lg font-medium text-stone-900 mb-3 group-hover:text-stone-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-stone-600 mb-5 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-2.5">
                    {service.features.map((feature, fi) => (
                      <li key={fi} className="flex items-center gap-2.5 text-sm text-stone-600">
                        <Check className="w-4 h-4 text-stone-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse Retreat Examples */}
      <section id="examples" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Browse Examples</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900 mb-4">
              Real Retreat Experiences
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              See how leading companies have transformed their teams with our curated wellness retreats.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {retreatExamples.map((example, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden border-stone-200 hover:shadow-xl transition-all duration-300 group cursor-pointer rounded-2xl">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={example.image} 
                      alt={example.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-outfit text-xl font-medium text-white mb-1">{example.title}</h3>
                      <p className="text-sm text-white/80">{example.company}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-stone-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-stone-500" />
                        {example.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-stone-500" />
                        {example.duration}
                      </span>
                    </div>
                    <p className="text-stone-700 mb-4">{example.focus}</p>
                    <div className="flex flex-wrap gap-2">
                      {example.results.map((result, ri) => (
                        <Badge key={ri} className="bg-stone-100 text-stone-700 border-0 hover:bg-stone-200">
                          {result}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => navigate('/search?category=corporate')}
              className="rounded-full border-stone-300"
            >
              View All Corporate Retreats
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Retreat Planner */}
      <section id="ai-planner" className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Plan Your Retreat</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900 mb-4">
              Plan Your Retreat in Minutes
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto">
              Answer a few questions and we'll create a personalized retreat plan for your team
            </p>
          </motion.div>

          <Card className="p-8 md:p-12 border-stone-200 shadow-xl bg-white rounded-2xl">
            {/* Progress Bar */}
            <div className="flex items-center gap-2 mb-10">
              {[0, 1, 2, 3, 4].map((step) => (
                <div 
                  key={step} 
                  className={`h-1.5 flex-1 rounded-full transition-colors ${plannerStep >= step ? 'bg-stone-700' : 'bg-stone-200'}`} 
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {/* Step 0: Retreat Type */}
              {plannerStep === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="font-outfit text-xl font-medium text-stone-900 mb-6">What type of retreat are you looking for?</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {retreatTypes.map((type) => (
                      <div
                        key={type.id}
                        onClick={() => setPlannerData({ ...plannerData, retreatType: type.id })}
                        className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                          plannerData.retreatType === type.id 
                            ? 'border-stone-700 bg-stone-50' 
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <h4 className="font-outfit font-medium text-stone-900 mb-1">{type.name}</h4>
                        <p className="text-sm text-stone-600">{type.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 1: Team & Duration */}
              {plannerStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <div className="flex justify-between mb-4">
                      <h4 className="font-outfit font-medium text-stone-900">Team Size</h4>
                      <span className="text-stone-700 font-medium">{plannerData.teamSize[0]} people</span>
                    </div>
                    <Slider
                      value={plannerData.teamSize}
                      onValueChange={(v) => setPlannerData({ ...plannerData, teamSize: v })}
                      max={500}
                      min={5}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex justify-between mt-2 text-xs text-stone-500">
                      <span>5</span><span>500+</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-4">
                      <h4 className="font-outfit font-medium text-stone-900">Duration</h4>
                      <span className="text-stone-700 font-medium">{plannerData.duration[0]} days</span>
                    </div>
                    <Slider
                      value={plannerData.duration}
                      onValueChange={(v) => setPlannerData({ ...plannerData, duration: v })}
                      max={14}
                      min={2}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between mt-2 text-xs text-stone-500">
                      <span>2 days</span><span>14 days</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-4">
                      <h4 className="font-outfit font-medium text-stone-900">Budget (per person)</h4>
                      <span className="text-stone-700 font-medium">${plannerData.budget[0].toLocaleString()}</span>
                    </div>
                    <Slider
                      value={plannerData.budget}
                      onValueChange={(v) => setPlannerData({ ...plannerData, budget: v })}
                      max={10000}
                      min={500}
                      step={100}
                      className="w-full"
                    />
                    <div className="flex justify-between mt-2 text-xs text-stone-500">
                      <span>$500</span><span>$10,000+</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Goals */}
              {plannerStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="font-outfit text-xl font-medium text-stone-900 mb-6">What are your main goals? (Select 3-5)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {goalOptions.map((goal) => (
                      <div
                        key={goal}
                        onClick={() => {
                          const newGoals = plannerData.goals.includes(goal)
                            ? plannerData.goals.filter(g => g !== goal)
                            : [...plannerData.goals, goal];
                          setPlannerData({ ...plannerData, goals: newGoals });
                        }}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                          plannerData.goals.includes(goal)
                            ? 'border-stone-700 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <span className="text-sm text-stone-700">{goal}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Destination */}
              {plannerStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="font-outfit text-xl font-medium text-stone-900 mb-6">Choose your preferred destination</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {destinations.map((dest) => (
                      <div
                        key={dest.id}
                        onClick={() => setPlannerData({ ...plannerData, destination: dest.id })}
                        className={`relative rounded-xl overflow-hidden cursor-pointer group ${
                          plannerData.destination === dest.id ? 'ring-2 ring-stone-700' : ''
                        }`}
                      >
                        <img src={dest.image} alt={dest.name} className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <p className="font-outfit text-white font-medium">{dest.name}</p>
                        </div>
                        {plannerData.destination === dest.id && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-stone-700 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="ghost" 
                    className="mt-4 text-stone-600"
                    onClick={() => setPlannerData({ ...plannerData, destination: 'ai-suggest' })}
                  >
                    Let us suggest the best destination
                  </Button>
                </motion.div>
              )}

              {/* Step 4: Activities & Summary */}
              {plannerStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="font-outfit text-xl font-medium text-stone-900 mb-6">Select activities to include</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                    {activityOptions.map((activity) => (
                      <div
                        key={activity}
                        onClick={() => {
                          const newActivities = plannerData.activities.includes(activity)
                            ? plannerData.activities.filter(a => a !== activity)
                            : [...plannerData.activities, activity];
                          setPlannerData({ ...plannerData, activities: newActivities });
                        }}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                          plannerData.activities.includes(activity)
                            ? 'border-stone-700 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <span className="text-sm text-stone-700">{activity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <Card className="p-6 bg-stone-50 border-stone-200 rounded-xl">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center">
                        <Check className="w-5 h-5 text-stone-700" />
                      </div>
                      <div>
                        <p className="font-outfit font-medium text-stone-900">Recommendation</p>
                        <p className="text-sm text-stone-500">Based on your selections</p>
                      </div>
                    </div>
                    <p className="text-stone-700 leading-relaxed">
                      Perfect! We recommend a <strong>{plannerData.duration[0]}-day {retreatTypes.find(t => t.id === plannerData.retreatType)?.name || 'wellness'} retreat</strong> in {destinations.find(d => d.id === plannerData.destination)?.name || 'Bali'} for your team of {plannerData.teamSize[0]}. 
                      The program will focus on {plannerData.goals.slice(0, 3).join(', ')} with activities including {plannerData.activities.slice(0, 3).join(', ')}.
                      <br/><br/>
                      Estimated investment: <strong>${(plannerData.budget[0] * plannerData.teamSize[0]).toLocaleString()}</strong> total.
                    </p>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between mt-10">
              <Button 
                variant="outline" 
                onClick={prevPlannerStep}
                disabled={plannerStep === 0}
                className="rounded-full border-stone-300"
              >
                Back
              </Button>
              {plannerStep < 4 ? (
                <Button onClick={nextPlannerStep} className="rounded-full bg-stone-700 hover:bg-stone-600">
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  onClick={() => document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-full bg-stone-700 hover:bg-stone-600"
                >
                  Get Full Proposal
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Features - Image Driven */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900">
              The Smarter Way to Plan Retreats
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setActiveFeature(i)}
                  className={`p-6 rounded-xl cursor-pointer transition-all ${
                    activeFeature === i ? 'bg-white shadow-lg border border-stone-200' : 'hover:bg-white/50'
                  }`}
                >
                  <h3 className="font-outfit text-lg font-medium text-stone-900 mb-2">{feature.title}</h3>
                  <p className="text-stone-600">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <img 
                src={features[activeFeature].image} 
                alt={features[activeFeature].title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Pricing</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900 mb-4">
              Flexible Packages for Every Team
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Choose a package that fits your needs or let us create a custom solution for your organization.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {proposalPackages.map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className={`p-6 h-full relative rounded-2xl ${pkg.popular ? 'border-stone-700 shadow-lg' : 'border-stone-200'}`}>
                  {pkg.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-stone-700 text-white">
                      Most Popular
                    </Badge>
                  )}
                  <div className="text-center mb-6 pt-4">
                    <h3 className="font-outfit text-xl font-medium text-stone-900 mb-2">{pkg.name}</h3>
                    <p className="font-outfit text-3xl font-semibold text-stone-700">{pkg.price}</p>
                    <p className="text-sm text-stone-500">{pkg.perPerson}</p>
                  </div>
                  <p className="text-sm text-stone-600 text-center mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-stone-500 mt-0.5 shrink-0" />
                        <span className="text-stone-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full rounded-full ${pkg.popular ? 'bg-stone-700 hover:bg-stone-600' : ''}`}
                    variant={pkg.popular ? 'default' : 'outline'}
                    onClick={() => document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Started
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Success Stories</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900">
              What Leaders Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 h-full border-stone-200 bg-white rounded-2xl">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-stone-700 mb-6 italic">"{t.quote}"</p>
                  <div>
                    <p className="font-outfit font-medium text-stone-900">{t.author}</p>
                    <p className="text-sm text-stone-500">{t.role}, {t.company}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposal Form */}
      <section id="proposal" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Get Started</p>
            <h2 className="text-3xl md:text-4xl font-outfit font-medium text-stone-900 mb-4">
              Request Your Custom Proposal
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto">
              Tell us about your team and we'll create a tailored retreat plan within 48 hours
            </p>
          </motion.div>

          <Card className="p-8 md:p-10 shadow-xl border-stone-200 bg-white rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-stone-700">Company *</Label>
                  <Input 
                    value={proposalForm.companyName}
                    onChange={(e) => setProposalForm({ ...proposalForm, companyName: e.target.value })}
                    placeholder="Your company"
                    className="h-12 border-stone-200 focus:border-stone-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-stone-700">Your name *</Label>
                  <Input 
                    value={proposalForm.contactName}
                    onChange={(e) => setProposalForm({ ...proposalForm, contactName: e.target.value })}
                    placeholder="Full name"
                    className="h-12 border-stone-200 focus:border-stone-400"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-stone-700">Work email *</Label>
                  <Input 
                    type="email"
                    value={proposalForm.email}
                    onChange={(e) => setProposalForm({ ...proposalForm, email: e.target.value })}
                    placeholder="you@company.com"
                    className="h-12 border-stone-200 focus:border-stone-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-stone-700">Phone</Label>
                  <Input 
                    value={proposalForm.phone}
                    onChange={(e) => setProposalForm({ ...proposalForm, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="h-12 border-stone-200 focus:border-stone-400"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-stone-700">Team size</Label>
                  <Select value={proposalForm.employeeCount} onValueChange={(v) => setProposalForm({ ...proposalForm, employeeCount: v })}>
                    <SelectTrigger className="h-12 border-stone-200">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10-30">10-30 people</SelectItem>
                      <SelectItem value="30-100">30-100 people</SelectItem>
                      <SelectItem value="100-500">100-500 people</SelectItem>
                      <SelectItem value="500+">500+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-stone-700">Industry</Label>
                  <Select value={proposalForm.industry} onValueChange={(v) => setProposalForm({ ...proposalForm, industry: v })}>
                    <SelectTrigger className="h-12 border-stone-200">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech">Technology</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="consulting">Consulting</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-stone-700">Budget range</Label>
                  <Select value={proposalForm.budget} onValueChange={(v) => setProposalForm({ ...proposalForm, budget: v })}>
                    <SelectTrigger className="h-12 border-stone-200">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-50k">Under $50,000</SelectItem>
                      <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                      <SelectItem value="250k+">$250,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-stone-700">Timeline</Label>
                  <Select value={proposalForm.timeline} onValueChange={(v) => setProposalForm({ ...proposalForm, timeline: v })}>
                    <SelectTrigger className="h-12 border-stone-200">
                      <SelectValue placeholder="When do you need this?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-month">Within 1 month</SelectItem>
                      <SelectItem value="1-3-months">1-3 months</SelectItem>
                      <SelectItem value="3-6-months">3-6 months</SelectItem>
                      <SelectItem value="6-months+">6+ months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-stone-700">What are your main goals?</Label>
                <Textarea 
                  value={proposalForm.goals}
                  onChange={(e) => setProposalForm({ ...proposalForm, goals: e.target.value })}
                  placeholder="Tell us about your team's needs, challenges, and what you hope to achieve..."
                  rows={4}
                  className="resize-none border-stone-200 focus:border-stone-400"
                />
              </div>

              <Button type="submit" size="lg" className="w-full h-14 rounded-full bg-stone-700 hover:bg-stone-600">
                Request Proposal
                <Send className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-center text-sm text-stone-500">
                We'll respond within 24-48 hours with a custom proposal tailored to your needs.
              </p>
            </form>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img src={beachYogaImage} alt="Corporate retreat" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 container mx-auto max-w-3xl text-center"
        >
          <h2 className="font-outfit text-3xl md:text-5xl font-medium text-white mb-6">
            Ready to Transform Your Team?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            Join 500+ companies who have seen measurable improvements in team wellness and productivity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => document.getElementById('ai-planner')?.scrollIntoView({ behavior: 'smooth' })}
              className="h-14 px-10 rounded-full bg-white text-stone-900 hover:bg-white/90"
            >
              Start Planning
            </Button>
            <Button 
              size="lg" 
              onClick={() => navigate('/contact')}
              className="h-14 px-10 rounded-full bg-stone-700 text-white hover:bg-stone-600"
            >
              Talk to Us
            </Button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default CorporateRetreats;
