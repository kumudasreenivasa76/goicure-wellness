import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, Mountain, Waves, Briefcase, 
  Apple, Target, Users, Calendar, DollarSign,
  MapPin, Plane, Hotel, UtensilsCrossed, Heart,
  Award, Download, Share2, ChevronLeft,
  Brain, Check, ArrowRight, X
} from "lucide-react";
import { toast } from "sonner";

// Import images
import corporateHero from "@/assets/corporate-wellness-hero.jpg";
import baliImage from "@/assets/destination-bali-luxury.jpg";
import mountainImage from "@/assets/destination-mountain-luxury.jpg";
import sedonaImage from "@/assets/retreat-sedona-womens.jpg";
import keralaImage from "@/assets/retreat-kerala-ayurveda.jpg";
import tulumImage from "@/assets/retreat-tulum-modern.jpg";
import swissImage from "@/assets/retreat-swiss-mountain.jpg";

const retreatTypes = [
  { icon: Leaf, title: "Wellness Reset", description: "Mind-body rejuvenation" },
  { icon: Heart, title: "Yoga & Mindfulness", description: "Inner peace" },
  { icon: Briefcase, title: "Executive Leadership", description: "Strategic clarity" },
  { icon: Waves, title: "Beach Rejuvenation", description: "Coastal healing" },
  { icon: Mountain, title: "Mountain Healing", description: "Alpine wellness" },
  { icon: Apple, title: "Detox & Nutrition", description: "Cleanse programs" },
  { icon: Target, title: "Team Bonding", description: "Build connections" },
  { icon: Brain, title: "Mental Wellness", description: "Burnout recovery" },
];

const destinations = [
  { name: "Bali", country: "Indonesia", image: baliImage, price: "$$" },
  { name: "Sedona", country: "USA", image: sedonaImage, price: "$$$" },
  { name: "Kerala", country: "India", image: keralaImage, price: "$" },
  { name: "Swiss Alps", country: "Switzerland", image: swissImage, price: "$$$$" },
  { name: "Tulum", country: "Mexico", image: tulumImage, price: "$$" },
  { name: "Colorado", country: "USA", image: mountainImage, price: "$$" },
];

const corporateGoals = [
  { label: "Reduce burnout", icon: Brain },
  { label: "Stress management", icon: Brain },
  { label: "Leadership growth", icon: Award },
  { label: "Team communication", icon: Users },
  { label: "Employee appreciation", icon: Heart },
  { label: "Innovation reset", icon: Target },
  { label: "Physical wellness", icon: Heart },
  { label: "Mental health", icon: Brain },
];

const activities = {
  wellness: [
    { name: "Yoga" },
    { name: "Meditation" },
    { name: "Sound Healing" },
    { name: "Spa" },
    { name: "Breathwork" },
  ],
  corporate: [
    { name: "Leadership" },
    { name: "Team Building" },
    { name: "Strategy" },
    { name: "Innovation" },
  ],
  adventure: [
    { name: "Hiking" },
    { name: "Beach" },
    { name: "Cooking" },
    { name: "Cultural Tours" },
  ],
};

const CorporateWellnessPlanner = () => {
  const [showPlanner, setShowPlanner] = useState(true);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState("");
  const [teamSize, setTeamSize] = useState([30]);
  const [duration, setDuration] = useState([5]);
  const [budgetPerPerson, setBudgetPerPerson] = useState([2500]);
  const [inclusions, setInclusions] = useState({
    travel: false,
    accommodation: true,
    meals: true,
    wellness: true,
    coaching: false,
  });
  const [selectedDestination, setSelectedDestination] = useState("");
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [showAIPlan, setShowAIPlan] = useState(false);

  const totalBudget = teamSize[0] * budgetPerPerson[0];
  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) ? prev.filter(g => g !== goal) : prev.length < 5 ? [...prev, goal] : prev
    );
  };

  const toggleActivity = (activity: string) => {
    setSelectedActivities(prev => 
      prev.includes(activity) ? prev.filter(a => a !== activity) : [...prev, activity]
    );
  };

  const handleNext = () => {
    if (step === totalSteps) {
      toast.success("Generating your retreat plan...");
      setTimeout(() => {
        setShowPlanner(false);
        setShowAIPlan(true);
      }, 1500);
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const canProceed = () => {
    switch(step) {
      case 1: return !!selectedType;
      case 2: return true;
      case 3: return !!selectedDestination;
      case 4: return selectedGoals.length >= 3;
      case 5: return selectedActivities.length >= 3;
      default: return true;
    }
  };

  const resetPlanner = () => {
    setStep(1);
    setSelectedType("");
    setSelectedDestination("");
    setSelectedGoals([]);
    setSelectedActivities([]);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${corporateHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-6">Corporate Wellness</p>
            
            <h1 className="text-4xl md:text-6xl font-outfit font-medium text-stone-900 mb-6 leading-tight">
              Transform Your Team with
              <span className="block text-stone-600">Wellness Retreats</span>
            </h1>
            
            <p className="text-lg text-stone-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Plan extraordinary corporate wellness experiences in minutes. 
              Destinations, activities, and team goals — all curated for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button 
                size="lg" 
                onClick={() => {
                  resetPlanner();
                  setShowPlanner(true);
                }} 
                className="h-12 px-8 bg-stone-700 hover:bg-stone-600 rounded-full group"
              >
                Start Planning
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-12 px-8 border-stone-300 rounded-full"
              >
                View Sample Plans
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { value: "500+", label: "Companies Served" },
                { value: "98%", label: "Satisfaction Rate" },
                { value: "45%", label: "Avg. Burnout Reduction" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-2xl font-semibold text-stone-900">{stat.value}</p>
                  <p className="text-sm text-stone-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Retreat Planner Popup */}
      <Dialog open={showPlanner} onOpenChange={(open) => { if (!open) navigate(-1); }}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden p-0 rounded-2xl" onInteractOutside={(e) => e.preventDefault()}>
          {/* Header with progress */}
          <div className="sticky top-0 bg-white border-b border-stone-200 z-10">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={handleCancel} className="text-stone-500 hover:text-stone-700">
                  <X className="w-5 h-5" />
                </Button>
                <div>
                  <p className="font-outfit font-medium text-sm text-stone-900">Retreat Planner</p>
                  <p className="text-xs text-stone-500">Step {step} of {totalSteps}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs border-stone-300 text-stone-600">
                {progress.toFixed(0)}% Complete
              </Badge>
            </div>
            <Progress value={progress} className="h-1" />
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto max-h-[calc(85vh-140px)] p-4">
            <AnimatePresence mode="wait">
              {/* Step 1: Retreat Type */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="text-center mb-6">
                    <h3 className="font-outfit text-xl font-medium text-stone-900 mb-2">Choose Retreat Style</h3>
                    <p className="text-sm text-stone-500">What experience fits your team?</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {retreatTypes.map((type, index) => {
                      const Icon = type.icon;
                      const isSelected = selectedType === type.title;
                      return (
                        <Card 
                          key={index}
                          className={`relative cursor-pointer transition-all duration-200 rounded-xl ${
                            isSelected 
                              ? 'ring-2 ring-stone-700 shadow-md' 
                              : 'hover:shadow-sm hover:border-stone-400 border-stone-200'
                          }`}
                          onClick={() => setSelectedType(type.title)}
                        >
                          <CardContent className="p-3 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-5 h-5 text-stone-600" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-sm text-stone-900 truncate">{type.title}</p>
                              <p className="text-xs text-stone-500 truncate">{type.description}</p>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 text-stone-700 flex-shrink-0 ml-auto" />
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Team & Budget */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <div className="text-center mb-6">
                    <h3 className="font-outfit text-xl font-medium text-stone-900 mb-2">Team & Budget</h3>
                    <p className="text-sm text-stone-500">Configure your retreat parameters</p>
                  </div>

                  {/* Team Size */}
                  <div className="p-4 rounded-xl border border-stone-200 bg-stone-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-stone-500" />
                        <span className="text-sm font-medium text-stone-700">Team Size</span>
                      </div>
                      <span className="text-sm font-bold text-stone-900">{teamSize[0]} people</span>
                    </div>
                    <Slider value={teamSize} onValueChange={setTeamSize} max={300} min={10} step={5} />
                  </div>

                  {/* Duration */}
                  <div className="p-4 rounded-xl border border-stone-200 bg-stone-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-stone-500" />
                        <span className="text-sm font-medium text-stone-700">Duration</span>
                      </div>
                      <span className="text-sm font-bold text-stone-900">{duration[0]} days</span>
                    </div>
                    <Slider value={duration} onValueChange={setDuration} max={14} min={2} step={1} />
                  </div>

                  {/* Budget */}
                  <div className="p-4 rounded-xl border border-stone-200 bg-stone-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-stone-500" />
                        <span className="text-sm font-medium text-stone-700">Budget Per Person</span>
                      </div>
                      <span className="text-sm font-bold text-stone-900">${budgetPerPerson[0].toLocaleString()}</span>
                    </div>
                    <Slider value={budgetPerPerson} onValueChange={setBudgetPerPerson} max={10000} min={500} step={100} />
                    <div className="mt-3 p-2 rounded-lg bg-stone-100 text-center">
                      <span className="text-xs text-stone-500">Total: </span>
                      <span className="text-sm font-bold text-stone-900">${totalBudget.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Inclusions */}
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { key: 'travel', icon: Plane, label: 'Flights' },
                      { key: 'accommodation', icon: Hotel, label: 'Accommodation' },
                      { key: 'meals', icon: UtensilsCrossed, label: 'Meals' },
                      { key: 'wellness', icon: Heart, label: 'Wellness' },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-all text-sm ${
                          inclusions[item.key as keyof typeof inclusions]
                            ? 'border-stone-700 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <Checkbox 
                          checked={inclusions[item.key as keyof typeof inclusions]} 
                          onCheckedChange={(checked) => 
                            setInclusions(prev => ({ ...prev, [item.key]: checked === true }))
                          }
                        />
                        <item.icon className="w-4 h-4 text-stone-500" />
                        <span className="text-stone-700">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Destination */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="text-center mb-6">
                    <h3 className="font-outfit text-xl font-medium text-stone-900 mb-2">Choose Destination</h3>
                    <p className="text-sm text-stone-500">Where should we take your team?</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {destinations.map((dest, index) => {
                      const isSelected = selectedDestination === dest.name;
                      return (
                        <div 
                          key={index}
                          className={`relative rounded-xl overflow-hidden cursor-pointer group ${
                            isSelected ? 'ring-2 ring-stone-700' : ''
                          }`}
                          onClick={() => setSelectedDestination(dest.name)}
                        >
                          <img src={dest.image} alt={dest.name} className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                          <div className="absolute bottom-2 left-3 right-3">
                            <p className="font-outfit font-medium text-white text-sm">{dest.name}</p>
                            <p className="text-xs text-white/80">{dest.country}</p>
                          </div>
                          <Badge className="absolute top-2 right-2 bg-white/90 text-stone-700 text-xs">
                            {dest.price}
                          </Badge>
                          {isSelected && (
                            <div className="absolute top-2 left-2 w-5 h-5 bg-stone-700 rounded-full flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Goals */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="text-center mb-6">
                    <h3 className="font-outfit text-xl font-medium text-stone-900 mb-2">Select Goals</h3>
                    <p className="text-sm text-stone-500">Choose at least 3 objectives (max 5)</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {corporateGoals.map((goal, index) => {
                      const Icon = goal.icon;
                      const isSelected = selectedGoals.includes(goal.label);
                      return (
                        <Card 
                          key={index}
                          className={`cursor-pointer transition-all rounded-xl ${
                            isSelected 
                              ? 'ring-2 ring-stone-700 bg-stone-50' 
                              : 'hover:border-stone-400 border-stone-200'
                          }`}
                          onClick={() => toggleGoal(goal.label)}
                        >
                          <CardContent className="p-3 flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-stone-200' : 'bg-stone-100'}`}>
                              <Icon className="w-4 h-4 text-stone-600" />
                            </div>
                            <span className="text-sm text-stone-700 flex-1">{goal.label}</span>
                            {isSelected && <Check className="w-4 h-4 text-stone-700" />}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                  <p className="text-xs text-stone-500 text-center mt-4">
                    {selectedGoals.length}/5 selected
                  </p>
                </motion.div>
              )}

              {/* Step 5: Activities */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="text-center mb-6">
                    <h3 className="font-outfit text-xl font-medium text-stone-900 mb-2">Choose Activities</h3>
                    <p className="text-sm text-stone-500">Select at least 3 activities</p>
                  </div>
                  
                  {Object.entries(activities).map(([category, items]) => (
                    <div key={category} className="mb-4">
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-wide mb-2 capitalize">{category}</p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((activity, index) => {
                          const isSelected = selectedActivities.includes(activity.name);
                          return (
                            <Badge 
                              key={index}
                              className={`cursor-pointer transition-all px-3 py-1.5 ${
                                isSelected 
                                  ? 'bg-stone-700 text-white hover:bg-stone-600' 
                                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border-0'
                              }`}
                              onClick={() => toggleActivity(activity.name)}
                            >
                              {activity.name}
                              {isSelected && <Check className="w-3 h-3 ml-1" />}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Navigation */}
          <div className="sticky bottom-0 bg-white border-t border-stone-200 p-4 flex justify-between">
            <Button 
              variant="ghost" 
              onClick={handleBack}
              disabled={step === 1}
              className="text-stone-600"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            <Button 
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-stone-700 hover:bg-stone-600 rounded-full px-6"
            >
              {step === totalSteps ? 'Generate Plan' : 'Continue'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Generated Plan Dialog */}
      <Dialog open={showAIPlan} onOpenChange={setShowAIPlan}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 text-stone-700" />
            </div>
            <h2 className="font-outfit text-2xl font-medium text-stone-900 mb-2">Your Retreat Plan</h2>
            <p className="text-stone-500">Customized for your team's needs</p>
          </div>

          <Card className="p-6 bg-stone-50 border-stone-200 rounded-xl mb-6">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wide">Destination</p>
                <p className="font-outfit font-medium text-stone-900">{selectedDestination || 'Bali, Indonesia'}</p>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wide">Duration</p>
                <p className="font-outfit font-medium text-stone-900">{duration[0]} Days</p>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wide">Team Size</p>
                <p className="font-outfit font-medium text-stone-900">{teamSize[0]} People</p>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wide">Total Investment</p>
                <p className="font-outfit font-medium text-stone-900">${totalBudget.toLocaleString()}</p>
              </div>
            </div>

            <div className="border-t border-stone-200 pt-4">
              <p className="text-xs text-stone-500 uppercase tracking-wide mb-2">Retreat Type</p>
              <Badge className="bg-stone-100 text-stone-700 border-0">{selectedType || 'Wellness Reset'}</Badge>
            </div>
          </Card>

          <div className="space-y-4 mb-6">
            <div>
              <p className="text-xs text-stone-500 uppercase tracking-wide mb-2">Selected Goals</p>
              <div className="flex flex-wrap gap-2">
                {selectedGoals.map((goal, i) => (
                  <Badge key={i} className="bg-stone-100 text-stone-700 border-0">{goal}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-stone-500 uppercase tracking-wide mb-2">Activities Included</p>
              <div className="flex flex-wrap gap-2">
                {selectedActivities.map((activity, i) => (
                  <Badge key={i} className="bg-stone-100 text-stone-700 border-0">{activity}</Badge>
                ))}
              </div>
            </div>
          </div>

          <Card className="p-4 bg-stone-50 border-stone-200 rounded-xl mb-6">
            <p className="text-xs text-stone-500 uppercase tracking-wide mb-2">Projected Impact</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xl font-semibold text-stone-900">45%</p>
                <p className="text-xs text-stone-500">Stress Reduction</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-stone-900">3.8x</p>
                <p className="text-xs text-stone-500">ROI Estimate</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-stone-900">92%</p>
                <p className="text-xs text-stone-500">Team Satisfaction</p>
              </div>
            </div>
          </Card>

          <div className="flex gap-3">
            <Button className="flex-1 bg-stone-700 hover:bg-stone-600 rounded-full" onClick={() => navigate('/contact')}>
              Request Proposal
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full border-stone-300">
              <Download className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full border-stone-300">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CorporateWellnessPlanner;
