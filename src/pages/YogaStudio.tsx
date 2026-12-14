import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Star, 
  Heart,
  Clock,
  Award,
  BookOpen,
  Users,
  Sparkles,
  Sun,
  Moon,
  Feather,
  Wind,
  Flower2,
  Mountain,
  ChevronRight,
  Play,
  PauseCircle,
  Headphones,
  Zap,
  Target,
  Flame,
  Eye,
  Circle,
  Leaf,
  Dumbbell,
  Coffee,
  Wifi,
  Car,
  Droplets,
  Mail,
  Phone,
  MessageCircle,
  Quote,
  ArrowUp,
  CalendarDays,
  Check
} from 'lucide-react';
import heroImage from "@/assets/hero-wellness-modern.jpg";
import retreatYogaImage from "@/assets/retreat-yoga.jpg";
import retreatMysoreImage from "@/assets/retreat-mysore-studio.jpg";
import retreatMindfulnessImage from "@/assets/retreat-mindfulness.jpg";
import retreatLuxuryImage from "@/assets/retreat-luxury.jpg";
import retreatSpaImage from "@/assets/retreat-spa.jpg";
import retreatMountainImage from "@/assets/retreat-mountain.jpg";
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMichael from "@/assets/testimonial-michael.jpg";
import testimonialEmma from "@/assets/testimonial-emma.jpg";

const YogaStudio = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentMeditation, setCurrentMeditation] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy for navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'styles', 'classes', 'teachers', 'amenities', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const offsetTop = element.offsetTop - navHeight;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const navSections = [
    { id: 'home', label: 'Home' },
    { id: 'styles', label: 'Styles' },
    { id: 'classes', label: 'Classes' },
    { id: 'teachers', label: 'Teachers' },
    { id: 'amenities', label: 'Studio' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const meditations = [
    { name: "Morning Flow", duration: "15 min", type: "Energizing" },
    { name: "Evening Calm", duration: "20 min", type: "Relaxing" },
    { name: "Focus Meditation", duration: "10 min", type: "Centering" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMeditation((prev) => (prev + 1) % meditations.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const featuredRetreats = [
    {
      id: 1,
      name: "200-Hour Yoga Teacher Training",
      location: "Rishikesh, India",
      duration: "28 days",
      price: "$1,899",
      rating: 4.9,
      reviewCount: 234,
      image: retreatYogaImage,
      highlights: ["Yoga Alliance Certified", "Sacred Philosophy", "Teaching Methodology", "Ganges Meditation"],
      instructor: "Master Yoga Teachers",
      level: "Teacher Training",
      intensity: "Intensive",
      style: "Traditional Hatha"
    },
    {
      id: 2,
      name: "Advanced Vinyasa Flow Mastery",
      location: "Tulum, Mexico",
      duration: "7 days",
      price: "$1,299",
      rating: 4.8,
      reviewCount: 167,
      image: retreatMysoreImage,
      highlights: ["Advanced Sequencing", "Arm Balance Mastery", "Deep Backbends", "Cenote Meditation"],
      instructor: "International Flow Masters",
      level: "Advanced Practice",
      intensity: "High",
      style: "Dynamic Vinyasa"
    },
    {
      id: 3,
      name: "Yin Yoga & Sound Healing",
      location: "Ubud, Bali",
      duration: "10 days",
      price: "$1,599",
      rating: 4.7,
      reviewCount: 189,
      image: retreatYogaImage,
      highlights: ["Deep Tissue Release", "Crystal Bowls", "TCM Meridians", "Temple Rituals"],
      instructor: "Yin & Sound Specialists",
      level: "Restorative",
      intensity: "Gentle",
      style: "Yin & Restorative"
    }
  ];

  const yogaStyles = [
    { 
      name: "Hatha Yoga", 
      icon: Sun, 
      count: 42, 
      description: "Foundation & alignment",
      color: "from-amber-400 to-orange-500",
      bgColor: "bg-amber-50"
    },
    { 
      name: "Vinyasa Flow", 
      icon: Wind, 
      count: 38, 
      description: "Dynamic movement",
      color: "from-blue-400 to-cyan-500",
      bgColor: "bg-blue-50"
    },
    { 
      name: "Yin Yoga", 
      icon: Moon, 
      count: 29, 
      description: "Deep stretching",
      color: "from-purple-400 to-violet-500",
      bgColor: "bg-purple-50"
    },
    { 
      name: "Ashtanga", 
      icon: Flame, 
      count: 31, 
      description: "Traditional sequence",
      color: "from-red-400 to-rose-500",
      bgColor: "bg-red-50"
    },
    { 
      name: "Kundalini", 
      icon: Zap, 
      count: 25, 
      description: "Energy awakening",
      color: "from-yellow-400 to-amber-500",
      bgColor: "bg-yellow-50"
    },
    { 
      name: "Restorative", 
      icon: Feather, 
      count: 22, 
      description: "Deep relaxation",
      color: "from-green-400 to-emerald-500",
      bgColor: "bg-green-50"
    }
  ];

  const studioFeatures = [
    { 
      icon: Target, 
      title: "Precision Training", 
      description: "Master alignment and technique with expert guidance",
      gradient: "from-pink-500 to-rose-500"
    },
    { 
      icon: Heart, 
      title: "Heart-Centered Practice", 
      description: "Connect with your inner wisdom and authentic self",
      gradient: "from-red-500 to-pink-500"
    },
    { 
      icon: Eye, 
      title: "Mindful Awareness", 
      description: "Develop deep presence and conscious breathing",
      gradient: "from-purple-500 to-violet-500"
    },
    { 
      icon: Mountain, 
      title: "Steady Foundation", 
      description: "Build strength, stability, and confidence",
      gradient: "from-blue-500 to-indigo-500"
    }
  ];

  const classes = [
    {
      id: 1,
      name: "Morning Flow",
      time: "6:30 AM - 7:45 AM",
      instructor: "Sarah Chen",
      level: "All Levels",
      style: "Vinyasa",
      duration: "75 min",
      image: retreatYogaImage,
      description: "Energizing flow to start your day with intention and vitality"
    },
    {
      id: 2,
      name: "Hatha Foundations",
      time: "9:00 AM - 10:30 AM",
      instructor: "Michael Rodriguez",
      level: "Beginner",
      style: "Hatha",
      duration: "90 min",
      image: retreatMysoreImage,
      description: "Build a strong foundation in classical yoga postures"
    },
    {
      id: 3,
      name: "Power Vinyasa",
      time: "12:00 PM - 1:15 PM",
      instructor: "Emma Thompson",
      level: "Intermediate",
      style: "Vinyasa",
      duration: "75 min",
      image: retreatMindfulnessImage,
      description: "Dynamic practice to build strength and stamina"
    },
    {
      id: 4,
      name: "Yin & Restore",
      time: "6:00 PM - 7:30 PM",
      instructor: "Sarah Chen",
      level: "All Levels",
      style: "Yin",
      duration: "90 min",
      image: retreatLuxuryImage,
      description: "Deep stretching and relaxation for body and mind"
    }
  ];

  const teachers = [
    {
      name: "Sarah Chen",
      title: "Lead Instructor & Studio Founder",
      specialties: ["Vinyasa Flow", "Yin Yoga", "Meditation"],
      experience: "15 years",
      image: testimonialSarah,
      bio: "RYT-500, trained in India and Bali"
    },
    {
      name: "Michael Rodriguez",
      title: "Senior Hatha Instructor",
      specialties: ["Hatha Yoga", "Alignment", "Philosophy"],
      experience: "12 years",
      image: testimonialMichael,
      bio: "Traditional training in Rishikesh, India"
    },
    {
      name: "Emma Thompson",
      title: "Power Vinyasa Specialist",
      specialties: ["Power Yoga", "Arm Balances", "Core Work"],
      experience: "10 years",
      image: testimonialEmma,
      bio: "Athletic background, RYT-500 certified"
    }
  ];

  const amenities = [
    { icon: Dumbbell, title: "Premium Equipment", description: "High-quality mats, props, and blocks" },
    { icon: Droplets, title: "Spa Facilities", description: "Luxurious showers and changing rooms" },
    { icon: Coffee, title: "Wellness Café", description: "Organic teas and healthy snacks" },
    { icon: Wifi, title: "Free WiFi", description: "High-speed internet throughout" },
    { icon: Car, title: "Free Parking", description: "Convenient parking for all students" },
    { icon: BookOpen, title: "Library", description: "Extensive yoga and wellness resources" }
  ];

  const testimonials = [
    {
      name: "Jennifer Martinez",
      role: "Regular Student",
      image: testimonialSarah,
      rating: 5,
      text: "This studio transformed my life. The teachers are incredibly knowledgeable and the atmosphere is so welcoming."
    },
    {
      name: "David Wilson",
      role: "Teacher Training Graduate",
      image: testimonialMichael,
      rating: 5,
      text: "Completed my 200-hour training here. Best decision ever! The depth of teaching and support was exceptional."
    },
    {
      name: "Lisa Anderson",
      role: "Monthly Member",
      image: testimonialEmma,
      rating: 5,
      text: "I've tried many studios, but this one feels like home. The community and classes are simply outstanding."
    }
  ];

  const studioGallery = [
    retreatYogaImage,
    retreatMysoreImage,
    retreatMindfulnessImage,
    retreatLuxuryImage,
    retreatSpaImage,
    retreatMountainImage
  ];

  const filteredRetreats = featuredRetreats.filter(retreat =>
    retreat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    retreat.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    retreat.style.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Sticky Glass Navigation */}
      <div className="sticky top-0 z-40 bg-background/70 backdrop-blur-2xl border-b border-border/40 shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide">
              {navSections.map((section) => (
                <Button
                  key={section.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection(section.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    activeSection === section.id
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {section.label}
                  {activeSection === section.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </Button>
              ))}
            </div>
            <Button
              size="sm"
              className="ml-4 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
              onClick={() => navigate('/booking-system')}
            >
              Book a Class
            </Button>
          </div>
        </div>
      </div>
      
      {/* Creative Hero Section with Parallax */}
      <section id="home" ref={heroRef} className="relative min-h-screen overflow-hidden scroll-mt-16">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <img 
            src={heroImage}
            alt="Serene yoga studio atmosphere"
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-background/70" />
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute top-20 left-10 animate-float"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <Circle className="w-20 h-20 text-white/20 stroke-1" />
          </div>
          <div 
            className="absolute top-1/3 right-20 animate-float-delayed"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          >
            <Sparkles className="w-24 h-24 text-white/30" />
          </div>
          <div 
            className="absolute bottom-32 left-1/4 animate-float"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          >
            <Flower2 className="w-16 h-16 text-white/25" />
          </div>
          <div 
            className="absolute top-1/2 left-10 animate-pulse"
            style={{ transform: `translateY(${scrollY * 0.12}px)` }}
          >
            <Sun className="w-12 h-12 text-white/20" />
          </div>
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-6xl px-4 sm:px-6 z-10">
            {/* Animated Badge */}
            <div className="flex items-center justify-center mb-8 animate-fade-in">
              <div 
                className="glass-effect border border-white/30 rounded-full px-6 py-3 flex items-center space-x-3 cursor-pointer hover:bg-white/30 transition-all duration-300 shadow-2xl backdrop-blur-xl"
                onClick={() => navigate('/search?category=yoga-studio')}
              >
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_20px_rgba(52,211,153,0.6)]"></div>
                <span className="text-white font-semibold text-base">Explore Studio Programs</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </div>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 animate-fade-in-up">
              <span className="block mb-2 bg-gradient-to-r from-white via-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(255,255,255,0.5)]">
                Transform Through
              </span>
              <span className="block bg-gradient-to-r from-white/95 via-white/90 to-white/85 bg-clip-text text-transparent font-playfair drop-shadow-[0_2px_25px_rgba(255,255,255,0.4)]">
                Sacred Practice
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl md:text-3xl opacity-95 mb-12 leading-relaxed max-w-4xl mx-auto animate-fade-in font-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
              Journey into the heart of yoga with immersive studio programs
            </p>
            
            {/* Compact Meditation Player */}
            <div className="max-w-md mx-auto mb-10 animate-fade-in">
              <div className="glass-effect rounded-3xl p-6 border border-white/30 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="flex-1 text-left">
                    <h3 className="text-white font-bold text-lg drop-shadow-lg">{meditations[currentMeditation].name}</h3>
                    <p className="text-white/90 text-sm font-medium drop-shadow-md">{meditations[currentMeditation].duration} • {meditations[currentMeditation].type}</p>
                  </div>
                  <Button
                    size="lg"
                    variant="hero"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="rounded-full w-14 h-14 p-0 shadow-lg hover:scale-110 transition-transform"
                  >
                    {isPlaying ? <PauseCircle className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative animate-fade-in">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white/70 w-6 h-6 z-10" />
                <Input
                  type="text"
                  placeholder="Discover your yoga journey..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      navigate(`/search?q=${encodeURIComponent(searchTerm)}&category=yoga-studio`);
                    }
                  }}
                  className="pl-16 pr-6 h-16 text-lg bg-white/15 backdrop-blur-xl border-2 border-white/30 text-white placeholder-white/70 rounded-2xl focus:ring-2 focus:ring-white/50 focus:border-white/50 shadow-2xl"
                />
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Badge 
                  className="glass-effect text-white border-white/40 cursor-pointer hover:bg-white/30 text-sm font-semibold backdrop-blur-xl shadow-lg hover:scale-105 transition-transform px-4 py-2"
                  onClick={() => navigate('/search?category=teacher-training')}
                >
                  Teacher Training
                </Badge>
                <Badge 
                  className="glass-effect text-white border-white/40 cursor-pointer hover:bg-white/30 text-sm font-semibold backdrop-blur-xl shadow-lg hover:scale-105 transition-transform px-4 py-2"
                  onClick={() => navigate('/search?category=meditation')}
                >
                  Meditation
                </Badge>
                <Badge 
                  className="glass-effect text-white border-white/40 cursor-pointer hover:bg-white/30 text-sm font-semibold backdrop-blur-xl shadow-lg hover:scale-105 transition-transform px-4 py-2"
                  onClick={() => navigate('/search?category=intensive')}
                >
                  Intensive Programs
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center backdrop-blur-sm">
            <div className="w-1.5 h-3 bg-white/80 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
        {showScrollTop && (
          <Button
            size="lg"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="rounded-full w-14 h-14 p-0 shadow-2xl bg-gradient-to-br from-primary to-accent hover:scale-110 transition-all duration-300 animate-fade-in"
          >
            <ArrowUp className="w-6 h-6" />
          </Button>
        )}
        <Button
          size="lg"
          onClick={() => navigate('/booking-system')}
          className="rounded-full w-14 h-14 p-0 shadow-2xl bg-gradient-to-br from-primary to-accent hover:scale-110 transition-all duration-300 group relative"
        >
          <CalendarDays className="w-6 h-6" />
          <span className="absolute right-16 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
            Book a Class
          </span>
        </Button>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Yoga Styles Section */}
        <section id="styles" className="py-24 scroll-mt-16">
          <div className="text-center mb-16 px-4">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-sm font-semibold px-4 py-2">
              Sacred Traditions
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Explore Yoga
              </span>
              <br />
              <span className="text-foreground font-playfair">Traditions</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Each style is a unique path to self-discovery, offering its own gifts and wisdom
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {yogaStyles.map((style, index) => (
              <Card 
                key={index} 
                className="group cursor-pointer border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden bg-card"
                onClick={() => navigate(`/search?category=${style.name.toLowerCase().replace(/\s+/g, '-')}&style=${encodeURIComponent(style.name)}`)}
              >
                <div className={`relative h-40 bg-gradient-to-br ${style.color} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors"></div>
                  
                  {/* Icon */}
                  <div className="absolute top-6 left-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <style.icon className="w-8 h-8 text-white drop-shadow-lg" />
                    </div>
                  </div>
                  
                  {/* Count Badge */}
                  <div className="absolute top-6 right-6">
                    <Badge className="bg-white/95 text-foreground font-bold shadow-lg">
                      {style.count} Programs
                    </Badge>
                  </div>
                  
                  {/* Decorative Line */}
                  <div className="absolute bottom-6 left-6 w-16 h-1 bg-white/80 rounded-full group-hover:w-24 transition-all duration-300"></div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {style.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">{style.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-amber-400 fill-current" />
                      <span className="text-sm font-semibold text-foreground">4.9</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* CTA for More Styles */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/search?category=yoga')}
              className="group hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Explore All Styles
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </section>

        {/* Weekly Classes Schedule */}
        <section id="classes" className="py-24 scroll-mt-16 bg-muted/30">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 text-sm font-semibold px-4 py-2">
              Weekly Schedule
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                Daily Classes
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join us for transformative classes led by experienced instructors
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {classes.map((classItem) => (
              <Card 
                key={classItem.id} 
                className="group cursor-pointer hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 overflow-hidden bg-card shadow-lg"
                onClick={() => navigate('/booking-system')}
              >
                <div className="flex flex-col">
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={classItem.image} 
                      alt={classItem.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    
                    {/* Style Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/95 backdrop-blur-sm text-foreground font-bold shadow-lg">
                        {classItem.style}
                      </Badge>
                    </div>
                    
                    {/* Level Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="bg-white/90 backdrop-blur-sm border-white text-foreground font-semibold">
                        {classItem.level}
                      </Badge>
                    </div>
                    
                    {/* Class Name Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white drop-shadow-lg group-hover:text-white transition-colors">
                        {classItem.name}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <CardContent className="p-6">
                    <p className="text-muted-foreground text-sm mb-6 line-clamp-2 leading-relaxed">
                      {classItem.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{classItem.time}</p>
                          <p className="text-muted-foreground text-xs">{classItem.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{classItem.instructor}</p>
                          <p className="text-muted-foreground text-xs">Instructor</p>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg transition-all duration-300 group/btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/booking-system');
                      }}
                    >
                      Book This Class
                      <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
          
          {/* View Full Schedule CTA */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={() => navigate('/booking-system')}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-xl transition-all duration-300 px-8"
            >
              View Full Schedule
              <Calendar className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </section>

        {/* Teachers Section */}
        <section id="teachers" className="py-24 scroll-mt-16">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-sm font-semibold px-4 py-2">
              Expert Instructors
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-foreground font-playfair">Meet Your Teachers</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Learn from experienced and certified yoga instructors dedicated to your growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teachers.map((teacher, index) => (
              <Card 
                key={index} 
                className="group cursor-pointer hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 overflow-hidden bg-card shadow-lg"
              >
                {/* Teacher Image with Overlay */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={teacher.image} 
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                  
                  {/* Teacher Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1 drop-shadow-lg">{teacher.name}</h3>
                    <p className="text-sm text-white/90 drop-shadow-md font-medium">{teacher.title}</p>
                  </div>
                  
                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/95 text-foreground font-bold shadow-lg">
                      {teacher.experience}
                    </Badge>
                  </div>
                </div>
                
                {/* Teacher Details */}
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{teacher.bio}</p>
                  
                  {/* Specialties */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Specialties</p>
                    <div className="flex flex-wrap gap-2">
                      {teacher.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs px-3 py-1">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* View Profile Link */}
                  <Button 
                    variant="outline" 
                    className="w-full group/btn hover:bg-primary hover:text-primary-foreground transition-all"
                    onClick={() => navigate(`/search?instructor=${encodeURIComponent(teacher.name)}`)}
                  >
                    View Classes
                    <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Studio Amenities */}
        <section id="amenities" className="py-20 scroll-mt-16 bg-gradient-mesh">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Premium Facilities</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary-light bg-clip-text text-transparent">
                Studio Amenities
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need for the perfect yoga experience
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {amenities.map((amenity, index) => (
              <Card key={index} className="group cursor-pointer hover:shadow-xl transition-all duration-300 border glass-card">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <amenity.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                    {amenity.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {amenity.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Studio Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {studioGallery.map((image, index) => (
              <div key={index} className="relative h-48 md:h-64 overflow-hidden rounded-xl group cursor-pointer">
                <img 
                  src={image} 
                  alt={`Studio ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 scroll-mt-16 bg-muted/30">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 text-sm font-semibold px-4 py-2">
              Student Stories
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-foreground font-playfair">What Our Students Say</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Real experiences from our yoga community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 bg-card shadow-lg">
                <CardContent className="p-8">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Quote className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Testimonial Text */}
                  <p className="text-muted-foreground mb-8 leading-relaxed text-base">
                    "{testimonial.text}"
                  </p>
                  
                  {/* Author Info */}
                  <div className="flex items-center gap-4 pt-6 border-t border-border">
                    <Avatar className="w-14 h-14 border-2 border-primary/20">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {testimonial.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Trust Badges */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-2xl bg-background border border-border hover:shadow-lg transition-all">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Certified Teachers</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-background border border-border hover:shadow-lg transition-all">
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Students</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-background border border-border hover:shadow-lg transition-all">
              <div className="text-3xl font-bold text-primary mb-2">25+</div>
              <div className="text-sm text-muted-foreground">Years</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-background border border-border hover:shadow-lg transition-all">
              <div className="text-3xl font-bold text-primary mb-2">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 scroll-mt-16">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-sm font-semibold px-4 py-2">
              Get in Touch
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Visit Our Studio
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We'd love to welcome you to our sacred space
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information Card */}
            <Card className="border-0 shadow-lg bg-card hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 shadow-md">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-foreground">Location</h4>
                      <p className="text-muted-foreground leading-relaxed">123 Wellness Street<br />San Francisco, CA 94102</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 shadow-md">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-foreground">Phone</h4>
                      <p className="text-muted-foreground">(415) 555-0123</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 shadow-md">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-foreground">Email</h4>
                      <p className="text-muted-foreground">hello@yogastudio.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 shadow-md">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-foreground">Studio Hours</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Monday - Friday: 6:00 AM - 9:00 PM<br />
                        Saturday - Sunday: 7:00 AM - 7:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Form Card */}
            <Card className="border-0 shadow-lg bg-card hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-8">Send Us a Message</h3>
                
                <form className="space-y-5">
                  <div>
                    <Input placeholder="Your Name" className="h-12" />
                  </div>
                  <div>
                    <Input type="email" placeholder="Your Email" className="h-12" />
                  </div>
                  <div>
                    <Input type="tel" placeholder="Phone Number" className="h-12" />
                  </div>
                  <div>
                    <textarea 
                      placeholder="Your Message" 
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg transition-all"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Enhanced CTA Section */}
        <div className="py-24">
          <Card className="border-0 overflow-hidden shadow-2xl bg-gradient-to-br from-primary via-accent to-primary relative">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden opacity-10">
              <div className="absolute top-10 left-10">
                <Sun className="w-24 h-24 text-white animate-spin-slow" />
              </div>
              <div className="absolute bottom-10 right-10">
                <Moon className="w-20 h-20 text-white animate-pulse" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Circle className="w-64 h-64 text-white stroke-1" />
              </div>
            </div>
            
            <CardContent className="relative p-16 text-center text-white z-10">
              <div className="max-w-4xl mx-auto">
                {/* Icon */}
                <div className="mb-8">
                  <div className="w-24 h-24 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Heart className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                {/* Heading */}
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 font-playfair drop-shadow-lg">
                  Begin Your Sacred Journey
                </h2>
                
                {/* Description */}
                <p className="text-xl md:text-2xl opacity-95 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                  Step into a space where ancient wisdom meets modern practice. 
                  Your transformation awaits.
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                  <Button 
                    size="lg"
                    variant="hero"
                    onClick={() => navigate('/search?category=yoga-studio')}
                    className="px-10 py-6 text-lg font-semibold rounded-2xl shadow-2xl hover:scale-105 transition-transform"
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Discover Programs
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => navigate('/booking-system')}
                    className="px-10 py-6 text-lg font-semibold rounded-2xl border-2 border-white text-white hover:bg-white hover:text-primary shadow-2xl hover:scale-105 transition-all"
                  >
                    <CalendarDays className="w-5 h-5 mr-2" />
                    Book a Class
                  </Button>
                </div>
                
                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                  <div className="text-center cursor-pointer hover:scale-105 transition-transform">
                    <div className="text-4xl font-bold mb-2 drop-shadow-lg">500+</div>
                    <div className="text-sm opacity-90 drop-shadow-md">Certified Teachers</div>
                  </div>
                  <div className="text-center cursor-pointer hover:scale-105 transition-transform">
                    <div className="text-4xl font-bold mb-2 drop-shadow-lg">50K+</div>
                    <div className="text-sm opacity-90 drop-shadow-md">Students</div>
                  </div>
                  <div className="text-center cursor-pointer hover:scale-105 transition-transform">
                    <div className="text-4xl font-bold mb-2 drop-shadow-lg">25+</div>
                    <div className="text-sm opacity-90 drop-shadow-md">Years Experience</div>
                  </div>
                  <div className="text-center cursor-pointer hover:scale-105 transition-transform">
                    <div className="text-4xl font-bold mb-2 drop-shadow-lg">4.9★</div>
                    <div className="text-sm opacity-90 drop-shadow-md">Average Rating</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default YogaStudio;