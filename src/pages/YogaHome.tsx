import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Clock, Award, Video, MapPin, Star, ArrowRight, CheckCircle, Play } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Import images
import heroWellness from "@/assets/hero-wellness-main.jpg";
import retreatYoga from "@/assets/retreat-yoga.jpg";
import retreatMindfulness from "@/assets/retreat-mindfulness.jpg";
import retreatSpa from "@/assets/retreat-spa.jpg";
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialEmma from "@/assets/testimonial-emma.jpg";
import testimonialMichael from "@/assets/testimonial-michael.jpg";
import founderKumuda from "@/assets/founder-kumuda.jpg";
import founderShiva from "@/assets/founder-shiva.jpg";
import testimonialDavid from "@/assets/testimonial-david.jpg";

const YogaHome = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={heroWellness} 
            alt="Wellness retreat" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="max-w-2xl space-y-8">
            <p className="text-sm font-medium text-white/80 uppercase tracking-widest">
              Welcome to Your Wellness Journey
            </p>
            
            <h1 className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Find Your Inner Peace
            </h1>
            
            <p className="text-xl text-white/90 font-jakarta leading-relaxed max-w-xl">
              Live online and in-studio yoga led by world-class teachers—matched to your goals and schedule.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100 rounded-full px-8 h-14 text-base font-semibold" asChild>
                <Link to="/classes">
                  Join a Live Class
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 rounded-full px-8 h-14 text-base font-semibold bg-transparent" asChild>
                <Link to="/classes?modality=studio">Book In-Studio</Link>
              </Button>
            </div>
            
            {/* Trust indicators */}
            <div className="flex items-center gap-8 pt-6">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[testimonialSarah, testimonialEmma, testimonialMichael].map((img, i) => (
                    <img key={i} src={img} alt="" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  ))}
                </div>
                <div className="text-white text-sm">
                  <span className="font-semibold">2,500+</span> happy practitioners
                </div>
              </div>
              <div className="flex items-center gap-1 text-white">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-semibold">4.9</span>
                <span className="text-white/70">(1,200+ reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">
              Why Choose Us
            </p>
            <h2 className="font-outfit text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Your Practice, Your Way
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto font-jakarta">
              We've designed every aspect of our platform to support your unique wellness journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, idx) => (
              <Card key={idx} className="border-0 shadow-none bg-stone-50 rounded-2xl hover:bg-stone-100 transition-colors">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-stone-900 flex items-center justify-center mx-auto">
                    <prop.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-outfit font-bold text-xl text-stone-900">{prop.title}</h3>
                  <p className="text-stone-600 font-jakarta leading-relaxed">
                    {prop.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="py-24 px-6 lg:px-8 bg-stone-50">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">
                Start Today
              </p>
              <h2 className="font-outfit text-4xl md:text-5xl font-bold text-stone-900">
                Upcoming Classes
              </h2>
            </div>
            <Button variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100 rounded-full px-6" asChild>
              <Link to="/classes">
                View All Classes
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredClasses.map((classItem, idx) => (
              <Card key={idx} className="border-0 shadow-lg bg-white rounded-2xl overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={classItem.image} 
                    alt={classItem.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    {classItem.modality === "Online" ? (
                      <Badge className="bg-stone-900 text-white rounded-full px-3 py-1">
                        <Video className="w-3 h-3 mr-1" />
                        Live Online
                      </Badge>
                    ) : (
                      <Badge className="bg-white text-stone-900 rounded-full px-3 py-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        In-Studio
                      </Badge>
                    )}
                  </div>
                </div>
                
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-outfit font-bold text-xl text-stone-900 mb-2">{classItem.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-stone-500">
                      <span className="bg-stone-100 px-2 py-1 rounded-full">{classItem.level}</span>
                      <span>{classItem.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                    <div className="flex items-center gap-2">
                      <img src={classItem.teacherImage} alt={classItem.teacher} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-medium text-stone-900">{classItem.teacher}</p>
                        <div className="flex items-center gap-1 text-xs text-stone-500">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {classItem.rating}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-stone-500">{classItem.nextSlot}</p>
                      <p className="text-xs text-red-600 font-medium">{classItem.seats}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <div>
                      <p className="text-lg font-bold text-stone-900">{classItem.price.split('/')[0]}</p>
                      <p className="text-xs text-stone-500">{classItem.price.split('/')[1]}</p>
                    </div>
                    <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-full px-6" asChild>
                      <Link to="/classes">Book Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">
              Success Stories
            </p>
            <h2 className="font-outfit text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Real Results from Real People
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="border-0 bg-stone-50 rounded-2xl">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-stone-700 font-jakarta leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-stone-200">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-stone-900">{testimonial.name}</p>
                      <p className="text-sm text-stone-500">{testimonial.detail}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-24 px-6 lg:px-8 bg-stone-900">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <Badge className="bg-white/10 text-white border-0 rounded-full px-4 py-2 text-sm">
            New to Yoga?
          </Badge>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-white">
            Start with our 7-Day Gentle Flow
          </h2>
          <p className="text-xl text-white/80 font-jakarta max-w-2xl mx-auto">
            Your first class is completely free. No commitment, no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100 rounded-full px-8 h-14 text-base font-semibold" asChild>
              <Link to="/classes?program=gentle-flow">
                Start Free Class
                <Play className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 pt-8 text-white/60">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>No credit card</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Beginner friendly</span>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Location/Categories */}
      <BrowseSection />

      {/* How It Works */}
      <section className="py-24 px-6 lg:px-8 bg-stone-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">
              Simple Process
            </p>
            <h2 className="font-outfit text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              How It Works
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-stone-900 text-white flex items-center justify-center mx-auto text-2xl font-bold font-outfit">
                  {idx + 1}
                </div>
                <h3 className="font-outfit font-bold text-2xl text-stone-900">{step.title}</h3>
                <p className="text-stone-600 font-jakarta leading-relaxed max-w-sm mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button size="lg" className="bg-stone-900 hover:bg-stone-800 text-white rounded-full px-8 h-14 text-base font-semibold" asChild>
              <Link to="/classes">
                Browse Classes
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const valueProps = [
  {
    icon: Heart,
    title: "Personalized",
    description: "Classes recommended to your body, experience level, and wellness goals."
  },
  {
    icon: Clock,
    title: "Flexible",
    description: "Online or in-studio, from 20 to 90 minutes. Fit yoga into your schedule."
  },
  {
    icon: Award,
    title: "Expert Teachers",
    description: "Certified instructors with years of experience and verified reviews."
  },
  {
    icon: Users,
    title: "Easy Booking",
    description: "3 clicks to book. No hidden fees. Cancel anytime with full refund."
  }
];

const featuredClasses = [
  {
    title: "Morning Vinyasa Flow",
    level: "Beginner",
    duration: "45 min",
    modality: "Online",
    teacher: "Anya Patel",
    teacherImage: founderKumuda,
    rating: "4.9",
    nextSlot: "Today 7:00 AM",
    seats: "6 spots left",
    price: "$9 / Included in Unlimited",
    image: retreatYoga
  },
  {
    title: "Gentle Hatha Basics",
    level: "Beginner",
    duration: "60 min",
    modality: "In-Studio",
    teacher: "Liam Chen",
    teacherImage: founderShiva,
    rating: "4.8",
    nextSlot: "Today 9:30 AM",
    seats: "4 spots left",
    price: "$15 / Included in Hybrid",
    image: retreatMindfulness
  },
  {
    title: "Power Yoga Express",
    level: "Intermediate",
    duration: "30 min",
    modality: "Online",
    teacher: "Maya Rodriguez",
    teacherImage: testimonialDavid,
    rating: "4.9",
    nextSlot: "Today 12:00 PM",
    seats: "8 spots left",
    price: "$9 / Included in Unlimited",
    image: retreatSpa
  }
];

const testimonials = [
  {
    quote: "I finally stuck to yoga—3 classes a week, better sleep in just 14 days. This platform changed everything for me.",
    name: "Priya S.",
    detail: "Member for 6 months",
    image: testimonialSarah
  },
  {
    quote: "The flexibility to choose online or in-studio based on my day is incredible. The teachers are world-class.",
    name: "Michael R.",
    detail: "Member for 1 year",
    image: testimonialMichael
  },
  {
    quote: "As a complete beginner, I was nervous. But the personalized recommendations made me feel right at home.",
    name: "Emma L.",
    detail: "Member for 3 months",
    image: testimonialEmma
  }
];

const steps = [
  {
    title: "Choose Your Class",
    description: "Browse our curated selection of live and on-demand classes. Filter by style, duration, and level."
  },
  {
    title: "Book Instantly",
    description: "Reserve your spot in seconds. Get confirmation and reminders sent straight to your inbox."
  },
  {
    title: "Join & Transform",
    description: "Show up, move your body, and experience the benefits. Track your progress over time."
  }
];

// Browse Section Component
const BrowseSection = () => {
  const [activeTab, setActiveTab] = useState<'locations' | 'categories' | 'topics'>('locations');

  const locations = [
    'Bali', 'Ireland', 'India', 'United States', 'Italy', 'Florida', 'Thailand', 'Greece', 'Spain', 'Costa Rica', 
    'Canada', 'Mexico', 'Portugal', 'Sri Lanka', 'Vietnam', 'Hawaii', 'Ontario', 'Texas', 'California', 'New York', 
    'Europe', 'United Kingdom', 'Indonesia', 'England', 'Japan', 'London', 'Australia', 'Switzerland', 'France', 'Goa',
    'Chiang Mai', 'British Columbia', 'Nepal', 'Morocco', 'Dubai', 'Philippines', 'Kerala', 'South Africa', 'Turkey', 
    'North Carolina', 'Malaysia', 'Oregon', 'Pennsylvania', 'New Jersey', 'Virginia', 'Alberta', 'Michigan', 'Maryland', 'Ohio', 'Asia'
  ];

  const categories = [
    'Yoga Retreats', 'Meditation Retreats', 'Detox & Cleanse', 'Spa & Relaxation', 'Ayurveda', 'Weight Loss',
    'Fitness Bootcamp', 'Spiritual Retreats', 'Silent Retreats', 'Couples Retreats', 'Women\'s Retreats', 'Men\'s Retreats',
    'Wellness Vacations', 'Health Retreats', 'Mental Health', 'Stress Relief', 'Anti-Aging', 'Healing Retreats'
  ];

  const topics = [
    'Beginner Yoga', 'Vinyasa Flow', 'Hatha Yoga', 'Yin Yoga', 'Ashtanga', 'Kundalini', 'Hot Yoga', 'Restorative Yoga',
    'Mindfulness', 'Breathwork', 'Sound Healing', 'Reiki', 'Plant Medicine', 'Fasting', 'Juice Cleanse', 'Digital Detox',
    'Corporate Wellness', 'Luxury Retreats', 'Budget Friendly', 'All-Inclusive'
  ];

  const items = activeTab === 'locations' ? locations : activeTab === 'categories' ? categories : topics;
  const title = activeTab === 'locations' ? 'Wellness Retreats by Location' : 
                activeTab === 'categories' ? 'Browse by Category' : 'Popular Topics';

  return (
    <section className="py-16 px-6 lg:px-8 bg-stone-50">
      <div className="container mx-auto max-w-6xl">
        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          <Button
            onClick={() => setActiveTab('locations')}
            className={`rounded-full px-6 h-11 font-medium transition-all ${
              activeTab === 'locations' 
                ? 'bg-stone-800 text-white' 
                : 'bg-transparent border border-stone-300 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
            }`}
          >
            Popular Locations
          </Button>
          <Button
            onClick={() => setActiveTab('categories')}
            className={`rounded-full px-6 h-11 font-medium transition-all ${
              activeTab === 'categories' 
                ? 'bg-stone-800 text-white' 
                : 'bg-transparent border border-stone-300 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
            }`}
          >
            Popular Categories
          </Button>
          <Button
            onClick={() => setActiveTab('topics')}
            className={`rounded-full px-6 h-11 font-medium transition-all ${
              activeTab === 'topics' 
                ? 'bg-stone-800 text-white' 
                : 'bg-transparent border border-stone-300 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
            }`}
          >
            More Topics
          </Button>
        </div>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-outfit font-medium text-stone-800 text-center mb-8 italic">
          {title}
        </h3>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-w-5xl mx-auto">
          {items.map((item) => (
            <Link
              key={item}
              to={`/search?q=${encodeURIComponent(item)}`}
              className="text-stone-500 hover:text-stone-800 transition-colors text-sm"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YogaHome;
