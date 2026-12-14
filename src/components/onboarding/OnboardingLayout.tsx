import { useState } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  Building2, 
  Shield, 
  Home, 
  Users2, 
  Camera, 
  CreditCard, 
  MessageSquare, 
  Heart, 
  Globe,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { OrganizationInfoStep } from "./steps/OrganizationInfoStep";
import { RetreatDetailsStep } from "./steps/RetreatDetailsStep";
import { AccommodationStep } from "./steps/AccommodationStep";
import { PractitionersStep } from "./steps/PractitionersStep";
import { MediaBrandingStep } from "./steps/MediaBrandingStep";
import { BookingPaymentStep } from "./steps/BookingPaymentStep";
import { CustomerInteractionStep } from "./steps/CustomerInteractionStep";
import { ReviewsCommunityStep } from "./steps/ReviewsCommunityStep";
import { WebsiteEstablishmentStep } from "./steps/WebsiteEstablishmentStep";

const steps = [
  { 
    id: 1, 
    title: "Organization Details", 
    component: OrganizationInfoStep,
    icon: Building2,
    description: "Share your wellness center's story and essential business information to help us create your perfect profile",
    color: "from-blue-600 to-blue-700"
  },
  { 
    id: 2, 
    title: "Wellness Programs", 
    component: RetreatDetailsStep,
    icon: Sparkles,
    description: "Showcase your transformative retreat programs and wellness offerings that make you unique",
    color: "from-teal-500 to-emerald-600"
  },
  { 
    id: 3, 
    title: "Accommodation", 
    component: AccommodationStep,
    icon: Home,
    description: "Detail your comfortable spaces, premium facilities, and nourishing dining experiences",
    color: "from-teal-500 to-cyan-600"
  },
  { 
    id: 4, 
    title: "Wellness Team", 
    component: PractitionersStep,
    icon: Users2,
    description: "Introduce your experienced practitioners and dedicated staff who guide guests to wellness",
    color: "from-blue-500 to-blue-600"
  },
  { 
    id: 5, 
    title: "Media & Branding", 
    component: MediaBrandingStep,
    icon: Camera,
    description: "Upload stunning photos and brand assets that capture your retreat's essence and atmosphere",
    color: "from-purple-500 to-violet-600"
  },
  { 
    id: 6, 
    title: "Booking & Payments", 
    component: BookingPaymentStep,
    icon: CreditCard,
    description: "Set up secure payment processing and flexible booking policies for seamless reservations",
    color: "from-blue-600 to-blue-700"
  },
  { 
    id: 7, 
    title: "Guest Support", 
    component: CustomerInteractionStep,
    icon: MessageSquare,
    description: "Configure communication channels and support systems for exceptional guest experiences",
    color: "from-teal-600 to-emerald-600"
  },
  { 
    id: 8, 
    title: "Reviews & Community", 
    component: ReviewsCommunityStep,
    icon: Heart,
    description: "Build trust through authentic testimonials and foster a vibrant wellness community",
    color: "from-emerald-500 to-green-600"
  },
  { 
    id: 9, 
    title: "Website & Launch", 
    component: WebsiteEstablishmentStep,
    icon: Globe,
    description: "Complete final preparations and launch your stunning retreat presence to the world",
    color: "from-blue-600 to-teal-500"
  },
];

export function OnboardingLayout() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  const progress = (currentStep / steps.length) * 100;
  const CurrentStepComponent = steps[currentStep - 1].component;

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === steps.length) {
      navigate('/application-pending');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId: number) => {
    setCurrentStep(stepId);
  };

  const updateFormData = (stepData: any) => {
    setFormData(prev => ({ ...prev, ...stepData }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-primary/5">
      {/* Modern Premium Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-primary via-primary-dark to-accent rounded-xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">{currentStep}</span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Partner Onboarding
                </h1>
                <p className="text-sm text-muted-foreground font-medium">
                  Step {currentStep} of {steps.length} • {steps[currentStep - 1].title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl border border-emerald-200/50">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-700">{currentStep - 1} completed</span>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                  {Math.round(progress)}%
                </div>
                <div className="text-xs text-muted-foreground font-medium">Complete</div>
              </div>
            </div>
          </div>
          
          {/* Premium Progress Bar with Gradient */}
          <div className="relative h-2 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-primary-dark to-emerald-500 transition-all duration-700 ease-out shadow-lg"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Premium Step Navigation */}
        <div className="mb-10">
          <div className="relative bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 shadow-xl">
            <div className="flex items-center justify-between overflow-x-auto pb-2 scrollbar-hide gap-2">
              {steps.map((step, index) => {
                const isCompleted = step.id < currentStep;
                const isCurrent = step.id === currentStep;
                const IconComponent = step.icon;
                
                return (
                  <div key={step.id} className="flex items-center min-w-0">
                    <button
                      onClick={() => (isCompleted || isCurrent) && handleStepClick(step.id)}
                      disabled={!isCompleted && !isCurrent}
                      className={`flex flex-col items-center gap-3 transition-all duration-300 group relative ${
                        isCompleted || isCurrent ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-40'
                      }`}
                    >
                      <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isCurrent 
                          ? 'bg-gradient-to-br from-primary via-primary-dark to-accent shadow-2xl scale-110 ring-4 ring-primary/20' 
                          : isCompleted
                          ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg hover:shadow-xl'
                          : 'bg-gradient-to-br from-gray-100 to-gray-200'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="w-6 h-6 text-white animate-in zoom-in" />
                        ) : (
                          <IconComponent className={`w-6 h-6 ${isCurrent ? 'text-white' : 'text-gray-400'}`} />
                        )}
                        {isCurrent && (
                          <>
                            <div className="absolute -inset-2 bg-primary/20 rounded-2xl animate-ping" />
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full shadow-lg flex items-center justify-center">
                              <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                            </div>
                          </>
                        )}
                      </div>
                      <div className="text-center hidden xl:block">
                        <div className={`text-xs font-semibold whitespace-nowrap transition-colors ${
                          isCurrent ? 'text-primary' : isCompleted ? 'text-emerald-600' : 'text-gray-400'
                        }`}>
                          {step.title}
                        </div>
                      </div>
                    </button>
                    {index < steps.length - 1 && (
                      <div className={`h-1 w-10 lg:w-16 mx-3 rounded-full transition-all duration-700 relative overflow-hidden ${
                        isCompleted ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 'bg-gray-200'
                      }`}>
                        {isCompleted && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Premium Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Premium Sidebar */}
          <div className="lg:col-span-3">
            <div className="sticky top-28 space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 shadow-xl">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Your Progress</h3>
                </div>
                <div className="space-y-2">
                  {steps.map((step) => {
                    const isCompleted = step.id < currentStep;
                    const isCurrent = step.id === currentStep;
                    const IconComponent = step.icon;
                    
                    return (
                      <button
                        key={step.id}
                        onClick={() => (isCompleted || isCurrent) && handleStepClick(step.id)}
                        disabled={!isCompleted && !isCurrent}
                        className={`w-full text-left p-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${
                          isCurrent
                            ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg scale-105'
                            : isCompleted
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:shadow-md'
                            : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {isCurrent && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                        )}
                        <div className="flex items-center gap-3 relative z-10">
                          <div className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                            isCurrent
                              ? 'bg-white/20 shadow-inner'
                              : isCompleted
                              ? 'bg-emerald-500 text-white shadow-md'
                              : 'bg-gray-200'
                          }`}>
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              <IconComponent className="w-5 h-5" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold truncate">{step.title}</div>
                            <div className={`text-xs ${isCurrent ? 'text-white/80' : 'text-muted-foreground'}`}>
                              Step {step.id}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Enhanced Stats Summary */}
              <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-emerald-500/10 rounded-2xl border border-primary/20 p-6 shadow-lg">
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Completed</span>
                    </div>
                    <span className="text-2xl font-bold text-emerald-600">{currentStep - 1}/{steps.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Remaining</span>
                    </div>
                    <span className="text-2xl font-bold text-primary">{steps.length - currentStep + 1}</span>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-600">Overall Progress</span>
                      <span className="text-xs font-bold text-primary">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-emerald-500 transition-all duration-700 rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Motivational Tip */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200/50 p-5 shadow-md">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                  <h4 className="font-semibold text-amber-900 text-sm mb-1">Quick Tip</h4>
                    <p className="text-xs text-amber-800 leading-relaxed text-justify">
                      {currentStep <= 3 && "Take your time to provide accurate information - it helps us match you with the right guests and build trust with potential visitors."}
                      {currentStep > 3 && currentStep <= 6 && "High-quality photos increase bookings by up to 40%. Make sure to upload your best images showcasing your retreat's unique atmosphere!"}
                      {currentStep > 6 && "You're doing great! Just a few more steps to complete your partner profile and start welcoming guests to transformative experiences."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Main Form Content */}
          <div className="lg:col-span-9">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-2xl overflow-hidden">
              {/* Enhanced Form Header */}
              <div className="px-8 py-7 border-b border-gray-200/50 bg-gradient-to-r from-gray-50 to-primary/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                <div className="flex items-start gap-5 relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${steps[currentStep - 1].color} flex items-center justify-center shadow-xl flex-shrink-0 ring-4 ring-white`}>
                    {React.createElement(steps[currentStep - 1].icon, { className: "w-8 h-8 text-white" })}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                        {steps[currentStep - 1].title}
                      </h2>
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                        Step {currentStep}/{steps.length}
                      </span>
                    </div>
                    <p className="text-base text-muted-foreground leading-relaxed text-justify max-w-3xl">
                      {steps[currentStep - 1].description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Form Content with Better Padding */}
              <div className="p-10 min-h-[500px]">
                <CurrentStepComponent 
                  data={formData} 
                  updateData={updateFormData}
                />
              </div>
              
              {/* Enhanced Navigation Footer */}
              <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-primary/5 border-t border-gray-200/50">
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className="border-2 hover:border-primary/50 hover:bg-white transition-all shadow-sm px-6 h-12"
                  >
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    Previous Step
                  </Button>
                  
                  <div className="flex items-center gap-3">
                    {currentStep < steps.length && (
                      <span className="text-sm text-muted-foreground hidden sm:block">
                        Next: {steps[currentStep].title}
                      </span>
                    )}
                    <Button
                      onClick={handleNext}
                      className="bg-gradient-to-r from-primary via-primary-dark to-accent hover:shadow-2xl transition-all px-8 h-12 font-semibold shadow-lg hover:scale-105"
                    >
                      {currentStep === steps.length ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 mr-2" />
                          Complete Application
                        </>
                      ) : (
                        <>
                          Continue to Next Step
                          <ChevronRight className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Section Below Form */}
            <div className="mt-6 bg-blue-50 rounded-xl border border-blue-200/50 p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Need Help?</h4>
                  <p className="text-sm text-blue-800 mb-3 text-justify">
                    Our dedicated partner success team is here to assist you 24/7 with any questions or concerns. We're committed to making your onboarding experience smooth and successful!
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.location.href = 'mailto:partners@goicure.com'}
                    className="border-blue-300 hover:bg-blue-100 text-blue-700"
                  >
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
