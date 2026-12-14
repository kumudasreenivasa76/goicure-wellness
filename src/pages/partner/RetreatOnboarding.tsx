import { useState, useEffect, useRef } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, Save, Eye, Send, ChevronLeft, ChevronRight, CheckCircle2,
  FileText, Image, Users, Home, Utensils, MapPin, Shield, PlusCircle, Award,
  ArrowUp, Layers,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

// Section Components
import { BasicsSection } from "@/components/partner/onboarding/BasicsSection";
import { BadgesSection } from "@/components/partner/onboarding/BadgesSection";
import { MediaSection } from "@/components/partner/onboarding/MediaSection";
import { AboutSection } from "@/components/partner/onboarding/AboutSection";
import { ProgramSection } from "@/components/partner/onboarding/ProgramSection";
import { TeamSection } from "@/components/partner/onboarding/TeamSection";
import { AccommodationSection } from "@/components/partner/onboarding/AccommodationSection";
import { RoomsSection } from "@/components/partner/onboarding/RoomsSection";
import { FoodSection } from "@/components/partner/onboarding/FoodSection";
import { LocationSection } from "@/components/partner/onboarding/LocationSection";
import { PoliciesSection } from "@/components/partner/onboarding/PoliciesSection";
import { AddonsSection } from "@/components/partner/onboarding/AddonsSection";
import { TrustSection } from "@/components/partner/onboarding/TrustSection";
import { PreviewSection } from "@/components/partner/onboarding/PreviewSection";
import PartnerAIAssistant from "@/components/partner/PartnerAIAssistant";

import type { RetreatOnboardingData } from "@/types/retreatOnboarding";

// Field, label and text sizing for the form steps.
const FORM_AREA =
  "p-4 sm:p-6 pb-24 max-w-3xl mx-auto text-sm [&_input:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=range])]:h-10 [&_input]:rounded-lg [&_input]:border-neutral-300 [&_input]:bg-white [&_input]:text-sm [&_input:focus-visible]:ring-1 [&_input:focus-visible]:ring-offset-0 [&_textarea]:rounded-lg [&_textarea]:border-neutral-300 [&_textarea]:bg-white [&_textarea]:text-sm [&_textarea:focus-visible]:ring-1 [&_textarea:focus-visible]:ring-offset-0 [&_button[role=combobox]]:h-10 [&_button[role=combobox]]:rounded-lg [&_button[role=combobox]]:border-neutral-300 [&_button[role=combobox]]:bg-white [&_button[role=combobox]]:text-sm [&_button[role=combobox]_span]:text-sm [&_label]:text-[13px] [&_label]:font-medium [&_label]:text-neutral-700 [&_p]:text-sm";

const SECTIONS = [
  { id: "basics", label: "Basics", icon: FileText, number: 1, optional: false },
  { id: "badges", label: "Badges", icon: Award, number: 2, optional: true },
  { id: "media", label: "Media", icon: Image, number: 3, optional: false },
  { id: "about", label: "About", icon: FileText, number: 4, optional: false },
  { id: "program", label: "Program", icon: Layers, number: 5, optional: true },
  { id: "team", label: "Team", icon: Users, number: 6, optional: true },
  { id: "accommodation", label: "Property", icon: Home, number: 7, optional: true },
  { id: "rooms", label: "Rooms", icon: Home, number: 8, optional: true },
  { id: "food", label: "Food", icon: Utensils, number: 9, optional: true },
  { id: "location", label: "Location", icon: MapPin, number: 10, optional: false },
  { id: "policies", label: "Policies", icon: Shield, number: 11, optional: false },
  { id: "addons", label: "Add-ons", icon: PlusCircle, number: 12, optional: true },
  { id: "trust", label: "Trust", icon: Award, number: 13, optional: true },
  { id: "preview", label: "Preview", icon: Eye, number: 14, optional: false },
];

/** What is still missing in a step. An empty list means the step is filled in. */
const getMissing = (sectionId: string, d: RetreatOnboardingData): string[] => {
  const missing: string[] = [];
  const need = (ok: unknown, label: string) => {
    if (!ok) missing.push(label);
  };
  const text = (value?: string) => !!value && value.trim().length > 0;

  // Only what every retreat needs, whatever its kind. A day retreat has no
  // rooms, a self-guided one has no team, and not every retreat serves food,
  // so property, rooms, food, program and team are never demanded.
  switch (sectionId) {
    case "basics":
      need(text(d.basics.title), "Retreat title");
      need(d.basics.retreat_types.length > 0, "At least one retreat type");
      need(d.basics.duration_days > 0, "Number of days");
      need(d.basics.max_guests > 0 && d.basics.max_guests >= d.basics.min_guests, "Group size (maximum must be at least the minimum)");
      break;
    case "media":
      need(text(d.media.hero_image), "Main photo");
      break;
    case "about":
      need(text(d.about.description), "Retreat description");
      break;
    case "location":
      need(text(d.location.venue_name) || text(d.location.full_address), "Venue name or address, so guests know where it is");
      break;
    case "policies":
      need(d.policies.privacy_policy_acknowledgment, "Privacy policy acknowledgment");
      break;
    // Optional steps only complain about something half-entered.
    case "team":
      need(d.team.every((member) => text(member.full_name) && text(member.role)), "A name and role for each team member you added");
      break;
  }
  return missing;
};

const getInitialData = (): RetreatOnboardingData => ({
  system: {
    id: "",
    host_id: "",
    status: "draft",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    completion_percentage: 0,
  },
  basics: {
    title: "",
    tagline: "",
    retreat_types: [],
    duration_days: 7,
    duration_nights: 6,
    min_guests: 1,
    max_guests: 20,
    languages: ["English"],
    start_dates: [],
    ideal_for: [],
    fitness_level: "All Levels",
    age_requirement: "18+",
    mobility_level: "Moderate Walking Required",
    highlights: [],
  },
  badges: {
    trust_quality: [],
    wellness_focus: [],
    style_comfort: [],
  },
  media: {
    hero_image: "",
    gallery_images: [],
    retreat_experience_photos: [],
    accommodation_photos: [],
    room_photos: [],
    food_dining_photos: [],
    location_nature_photos: [],
  },
  about: {
    description: "",
    program_philosophy: "",
    what_youll_learn: [],
    what_guests_take_home: [],
  },
  program: {
    modalities: [],
    daily_schedule: [],
  },
  team: [],
  accommodation: {
    accommodation_type: "",
    property_name: "",
    property_description: "",
    environment: [],
    amenities: [],
    house_rules: [],
  },
  rooms: [],
  food: {
    meal_type: [],
    nutrition_philosophy: "",
    meals_included: [],
    dining_style: "",
    chef_name: "",
    chef_bio: "",
    sample_menu: "",
    food_photos: [],
  },
  location: {
    venue_name: "",
    full_address: "",
    environment_tags: [],
    nearby_activities: [],
    nearby_attractions: [],
    nearest_airport: "",
    airport_transfer: "not_available",
    transfer_info: "",
    local_transport_options: [],
    wifi_availability: "",
  },
  policies: {
    cancellation_policy_type: "flexible",
    deposit_amount: 20,
    deposit_type: "percentage",
    balance_due_days: 14,
    refund_rules: "",
    health_disclaimer: "",
    contraindications: [],
    liability_waiver_required: true,
    privacy_policy_acknowledgment: false,
  },
  addons: [],
  trust: {
    certifications: [],
    years_active: 0,
    guests_served: 0,
    average_rating: 0,
    is_carbon_neutral: false,
    sustainability_practices: [],
  },
});

const RetreatOnboarding = () => {
  // A link such as /partner/retreats?step=preview opens straight on that step.
  const [activeSection, setActiveSection] = useState(() => {
    const step = new URLSearchParams(window.location.search).get("step");
    return SECTIONS.some((section) => section.id === step) ? (step as string) : "basics";
  });
  const [data, setData] = useState<RetreatOnboardingData>(getInitialData());
  const [completedSections, setCompletedSections] = useState<string[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  // Steps the partner has tried to leave or submit: only these show errors,
  // so a step they have not reached yet is not painted red.
  const [checkedSections, setCheckedSections] = useState<string[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  const updateData = <K extends keyof RetreatOnboardingData>(
    section: K,
    updates: Partial<RetreatOnboardingData[K]>
  ) => {
    setData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...updates },
    }));
  };

  const updateArrayData = <K extends keyof RetreatOnboardingData>(
    section: K,
    newData: RetreatOnboardingData[K]
  ) => {
    setData(prev => ({
      ...prev,
      [section]: newData,
    }));
  };

  // Calculate completion percentage
  useEffect(() => {
    const totalSections = SECTIONS.length - 1; // Exclude preview
    const percentage = Math.round((completedSections.length / totalSections) * 100);
    setData(prev => ({
      ...prev,
      system: { ...prev.system, completion_percentage: percentage },
    }));
  }, [completedSections]);

  const markSectionComplete = (sectionId: string) => {
    if (!completedSections.includes(sectionId)) {
      setCompletedSections(prev => [...prev, sectionId]);
    }
  };

  const currentIndex = SECTIONS.findIndex(s => s.id === activeSection);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < SECTIONS.length - 1;

  const goToPrev = () => {
    if (canGoPrev) {
      setActiveSection(SECTIONS[currentIndex - 1].id);
      scrollToTop();
    }
  };

  const formSections = SECTIONS.filter((section) => section.id !== "preview");
  const missingHere = getMissing(activeSection, data);
  const showErrorsHere = checkedSections.includes(activeSection) && missingHere.length > 0;
  const incompleteSections = formSections
    .map((section) => ({ ...section, missing: getMissing(section.id, data) }))
    .filter((section) => section.missing.length > 0);

  /** Checks the step being left. Returns false, and shows what is missing, if it is not filled in. */
  const leaveCurrentSection = () => {
    setCheckedSections((prev) => (prev.includes(activeSection) ? prev : [...prev, activeSection]));
    if (missingHere.length > 0) {
      setCompletedSections((prev) => prev.filter((id) => id !== activeSection));
      toast.error(
        missingHere.length === 1
          ? `Still needed: ${missingHere[0]}`
          : `${missingHere.length} things are still needed on this step`
      );
      scrollToTop();
      return false;
    }
    markSectionComplete(activeSection);
    return true;
  };

  const goToNext = () => {
    if (canGoNext && leaveCurrentSection()) {
      setActiveSection(SECTIONS[currentIndex + 1].id);
      scrollToTop();
    }
  };

  /** Jumping from the step list: going back is always allowed, going forward checks the current step first. */
  const goToSection = (sectionId: string) => {
    const targetIndex = SECTIONS.findIndex((section) => section.id === sectionId);
    if (targetIndex === currentIndex) return;
    if (targetIndex > currentIndex && !leaveCurrentSection()) return;
    setActiveSection(sectionId);
    scrollToTop();
  };

  const scrollToTop = () => {
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    setShowScrollTop(target.scrollTop > 300);
  };

  const handleSaveDraft = () => {
    toast.success("Draft saved successfully!");
  };

  const handleSubmit = () => {
    if (incompleteSections.length > 0) {
      const incompleteIds = incompleteSections.map((section) => section.id);
      setCheckedSections(formSections.map((section) => section.id));
      setCompletedSections((prev) => prev.filter((id) => !incompleteIds.includes(id)));
      setActiveSection(incompleteSections[0].id);
      scrollToTop();
      toast.error(
        incompleteSections.length === 1
          ? `${incompleteSections[0].label} still needs details before you can submit`
          : `${incompleteSections.length} steps still need details before you can submit`
      );
      return;
    }
    setCompletedSections(formSections.map((section) => section.id));
    toast.success("Retreat submitted for review");
  };

  const renderSection = () => {
    switch (activeSection) {
      case "basics":
        return <BasicsSection data={data.basics} updateData={(updates) => updateData("basics", updates)} />;
      case "badges":
        return <BadgesSection data={data.badges} updateData={(updates) => updateData("badges", updates)} />;
      case "media":
        return <MediaSection data={data.media} updateData={(updates) => updateData("media", updates)} />;
      case "about":
        return <AboutSection data={data.about} updateData={(updates) => updateData("about", updates)} />;
      case "program":
        return <ProgramSection data={data.program} updateData={(updates) => updateData("program", updates)} durationDays={data.basics.duration_days} />;
      case "team":
        return <TeamSection data={data.team} updateData={(newData) => updateArrayData("team", newData)} />;
      case "accommodation":
        return <AccommodationSection data={data.accommodation} updateData={(updates) => updateData("accommodation", updates)} />;
      case "rooms":
        return <RoomsSection data={data.rooms} updateData={(newData) => updateArrayData("rooms", newData)} />;
      case "food":
        return <FoodSection data={data.food} updateData={(updates) => updateData("food", updates)} />;
      case "location":
        return <LocationSection data={data.location} updateData={(updates) => updateData("location", updates)} />;
      case "policies":
        return <PoliciesSection data={data.policies} updateData={(updates) => updateData("policies", updates)} />;
      case "addons":
        return <AddonsSection data={data.addons} updateData={(newData) => updateArrayData("addons", newData)} />;
      case "trust":
        return <TrustSection data={data.trust} updateData={(updates) => updateData("trust", updates)} />;
      case "preview":
        return (
          <PreviewSection
            data={data}
            incomplete={incompleteSections.map(({ id, label, missing }) => ({ id, label, missing }))}
            onEdit={(sectionId) => {
              setActiveSection(sectionId);
              scrollToTop();
            }}
            onSubmit={handleSubmit}
          />
        );
      default:
        return null;
    }
  };

  const currentSection = SECTIONS[currentIndex];

  // This page has its own assistant, so the site-wide help bubble is hidden
  // here. It used to sit on top of the Next button.
  useEffect(() => {
    document.body.dataset.hideChat = "1";
    return () => {
      delete document.body.dataset.hideChat;
    };
  }, []);

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as React.CSSProperties}
      >
        <PartnerSidebar />
        
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b border-neutral-200 bg-white flex items-center justify-between px-4 sm:px-6 shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <span className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25] truncate">
                {data.basics.title || "Untitled retreat"}
              </span>
              <Badge variant="outline" className="rounded-md border-neutral-300 text-xs font-medium capitalize text-neutral-600">
                {data.system.status}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleSaveDraft} className="gap-1.5 h-9 rounded-lg border-neutral-300 text-sm font-medium text-neutral-900 hover:bg-neutral-50 hover:text-neutral-900">
                <Save className="h-3.5 w-3.5" />
                <span className="hidden sm:inline text-sm">Save draft</span>
              </Button>
              <Button size="sm" onClick={handleSubmit} className="gap-1.5 h-9 rounded-lg text-sm font-medium text-white bg-[#174D3A] hover:bg-[#123E2F]">
                <Send className="h-3.5 w-3.5" />
                <span className="hidden sm:inline text-sm">Submit for review</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Bell className="h-4 w-4" />
              </Button>
            </div>
          </header>

          <div className="flex-1 flex min-h-0">
            {/* Section Navigation */}
            <nav className="w-60 min-w-[240px] shrink-0 border-r border-neutral-200 bg-white hidden lg:flex flex-col">
              {/* Progress */}
              <div className="px-5 py-4 border-b border-neutral-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-medium text-neutral-700">Progress</span>
                  <span className="text-sm font-semibold tabular-nums text-[#174D3A]">{data.system.completion_percentage}%</span>
                </div>
                <Progress value={data.system.completion_percentage} className="h-1.5 bg-neutral-200" />
                <p className="text-xs text-neutral-500 mt-2">
                  {completedSections.length} of {SECTIONS.length - 1} done
                </p>
              </div>
              
              {/* Section List */}
              <ScrollArea className="flex-1">
                <div className="p-3 space-y-1">
                  {SECTIONS.map((section) => {
                    const isActive = activeSection === section.id;
                    const needsDetails = checkedSections.includes(section.id) && getMissing(section.id, data).length > 0;
                    const isCompleted = completedSections.includes(section.id) && !needsDetails;
                    const Icon = section.icon;
                    
                    return (
                      <button
                        key={section.id}
                        onClick={() => goToSection(section.id)}
                        aria-current={isActive ? "step" : undefined}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                          isActive 
                            ? "bg-[#174D3A] text-white" 
                            : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                        }`}
                      >
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          isCompleted && !isActive
                            ? "bg-[#174D3A]/10 text-[#174D3A]"
                            : needsDetails && !isActive
                            ? "bg-red-50 text-red-600"
                            : isActive
                            ? "bg-white/20"
                            : "bg-neutral-100"
                        }`}>
                          {isCompleted && !isActive ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Icon className="h-4 w-4" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium block leading-tight">{section.label}</span>
                          <span className={`text-xs ${isActive ? "text-white/70" : needsDetails ? "font-medium text-red-600" : "text-neutral-500"}`}>
                            {needsDetails ? "Needs details" : section.optional ? `Step ${section.number} · Optional` : `Step ${section.number}`}
                          </span>
                        </div>
                        {isCompleted && !isActive && (
                          <CheckCircle2 className="h-4 w-4 text-[#174D3A] flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
            </nav>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden min-w-0">
              {/* Top Navigation */}
              <div className="bg-white border-b border-neutral-200 px-4 sm:px-6 py-3 flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={goToPrev}
                  disabled={!canGoPrev}
                  className="gap-1.5"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </Button>

                <div className="flex items-center gap-2">
                  <currentSection.icon className="h-4 w-4 text-[#174D3A]" />
                  <span className="text-sm font-semibold text-neutral-900">{currentSection.label}</span>
                  <Badge variant="outline" className="rounded-md border-neutral-300 text-xs font-medium tabular-nums text-neutral-600">
                    {currentIndex + 1}/{SECTIONS.length}
                  </Badge>
                </div>

                <Button
                  onClick={goToNext}
                  disabled={!canGoNext}
                  size="sm"
                  className="gap-1.5 h-9 rounded-lg text-sm font-medium text-white bg-[#174D3A] hover:bg-[#123E2F]"
                >
                  {currentIndex === SECTIONS.length - 2 ? "Preview" : "Next"}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Scrollable Content */}
              <div 
                ref={contentRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto bg-neutral-50"
              >
                <div className={activeSection === "preview" ? "p-4 sm:p-6 pb-24 max-w-5xl mx-auto" : FORM_AREA}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSection}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                    >
                      {showErrorsHere && (
                        <div role="alert" className="mb-5 flex gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <div>
                            <p className="font-semibold text-red-800">
                              Fill these in to continue
                            </p>
                            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-red-700">
                              {missingHere.map((item) => (
                                <li key={item} className="text-sm">{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {renderSection()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="bg-white border-t border-neutral-200 px-4 sm:px-6 py-3">
                <div className="flex items-center justify-between max-w-3xl mx-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={goToPrev}
                    disabled={!canGoPrev}
                    className="gap-1.5 h-9 rounded-lg border-neutral-300 text-sm font-medium text-neutral-900 hover:bg-neutral-50 hover:text-neutral-900"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-500">
                      Step {currentIndex + 1} of {SECTIONS.length}
                    </span>
                    <div className="hidden sm:flex gap-1">
                      {SECTIONS.map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            i === currentIndex
                              ? "bg-[#174D3A]"
                              : i < currentIndex || completedSections.includes(SECTIONS[i].id)
                              ? "bg-[#174D3A]/40"
                              : "bg-neutral-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={goToNext}
                    disabled={!canGoNext}
                    size="sm"
                    className="gap-1.5 h-9 rounded-lg text-sm font-medium text-white bg-[#174D3A] hover:bg-[#123E2F]"
                  >
                    {currentIndex === SECTIONS.length - 2 ? "Preview" : "Next"}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Scroll to Top Button */}
              <AnimatePresence>
                {showScrollTop && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={scrollToTop}
                    className="fixed bottom-24 right-24 p-2 bg-[#174D3A] text-white rounded-full shadow-md hover:bg-[#123E2F] transition-colors z-30"
                  >
                    <ArrowUp className="h-5 w-5" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>
        
        {/* AI Assistant */}
        <PartnerAIAssistant />
      </div>
    </SidebarProvider>
  );
};

export default RetreatOnboarding;
