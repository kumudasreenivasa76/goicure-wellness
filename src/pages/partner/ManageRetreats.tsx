import { useState, useMemo } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Bell, Plus, Pencil, Trash2, Calendar, MapPin, Eye,
  CheckCircle2, Star, FileText, Award, Target, Clock, Users,
  Building, Bed, UtensilsCrossed, MapPinIcon, Shield, Package, Leaf,
  ChevronLeft, ChevronRight, Check, Loader2
} from "lucide-react";
import { toast } from "sonner";
import { RetreatBasicsSection } from "@/components/partner/retreat-form/RetreatBasicsSection";
import { BadgesTagsSection } from "@/components/partner/retreat-form/BadgesTagsSection";
import { AboutRetreatSection } from "@/components/partner/retreat-form/AboutRetreatSection";
import { ProgramScheduleSection } from "@/components/partner/retreat-form/ProgramScheduleSection";
import { TeamSection } from "@/components/partner/retreat-form/TeamSection";
import { AccommodationSection } from "@/components/partner/retreat-form/AccommodationSection";
import { RoomsPricingSection } from "@/components/partner/retreat-form/RoomsPricingSection";
import { FoodNutritionSection } from "@/components/partner/retreat-form/FoodNutritionSection";
import { LocationTravelSection } from "@/components/partner/retreat-form/LocationTravelSection";
import { PoliciesSection } from "@/components/partner/retreat-form/PoliciesSection";
import { AddOnsSection } from "@/components/partner/retreat-form/AddOnsSection";
import { TrustSustainabilitySection } from "@/components/partner/retreat-form/TrustSustainabilitySection";
import { motion } from "framer-motion";
import { useRetreatForm, emptyFormData, RetreatFormData } from "@/hooks/useRetreatForm";

const tabs = [
  { id: "basics", label: "Basics", icon: Target, description: "Core retreat information" },
  { id: "badges", label: "Badges", icon: Award, description: "Trust & quality indicators" },
  { id: "about", label: "About", icon: FileText, description: "Tell your story" },
  { id: "program", label: "Program", icon: Clock, description: "Schedule & activities" },
  { id: "team", label: "Team", icon: Users, description: "Facilitators & staff" },
  { id: "accommodation", label: "Property", icon: Building, description: "Property details" },
  { id: "rooms", label: "Rooms", icon: Bed, description: "Room options & pricing" },
  { id: "food", label: "Food", icon: UtensilsCrossed, description: "Meals & nutrition" },
  { id: "location", label: "Location", icon: MapPinIcon, description: "Travel & directions" },
  { id: "policies", label: "Policies", icon: Shield, description: "Terms & conditions" },
  { id: "addons", label: "Add-ons", icon: Package, description: "Optional extras" },
  { id: "trust", label: "Trust", icon: Leaf, description: "Certifications & impact" },
];

const ManageRetreats = () => {
  const { retreats, isLoadingRetreats, saveRetreat, isSaving, loadRetreat, deleteRetreat, isDeleting } = useRetreatForm();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRetreatId, setEditingRetreatId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("basics");
  const [formData, setFormData] = useState<RetreatFormData>(emptyFormData);
  const [isLoadingForm, setIsLoadingForm] = useState(false);

  const openAddDialog = () => { 
    setEditingRetreatId(null); 
    setFormData(emptyFormData); 
    setActiveTab("basics"); 
    setIsDialogOpen(true); 
  };

  const openEditDialog = async (retreatId: string, isSample?: boolean) => { 
    if (isSample) {
      toast.info("This is a sample retreat. Create your own retreat to edit it!");
      return;
    }
    setEditingRetreatId(retreatId); 
    setActiveTab("basics"); 
    setIsDialogOpen(true);
    setIsLoadingForm(true);
    try {
      const data = await loadRetreat(retreatId);
      setFormData(data);
    } catch (error) {
      toast.error("Failed to load retreat data");
      console.error(error);
    } finally {
      setIsLoadingForm(false);
    }
  };

  const handleSave = async (status: "draft" | "published" = "draft") => { 
    if (!formData.basics.title) { 
      toast.error("Retreat title is required"); 
      return; 
    } 
    try {
      await saveRetreat({ formData, retreatId: editingRetreatId || undefined, status });
      toast.success(editingRetreatId ? "Retreat updated!" : "Retreat created!");
      setIsDialogOpen(false);
    } catch (error) {
      toast.error("Failed to save retreat");
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => { 
    if (!confirm("Are you sure you want to delete this retreat?")) return;
    try {
      await deleteRetreat(id);
    } catch (error) {
      console.error(error);
    }
  };

  const toggleStatus = async (retreat: any) => { 
    const newStatus = retreat.status === "published" ? "draft" : "published";
    try {
      const data = await loadRetreat(retreat.id);
      await saveRetreat({ formData: data, retreatId: retreat.id, status: newStatus });
      toast.success(`Retreat ${newStatus === "published" ? "published" : "unpublished"}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const currentTabIndex = tabs.findIndex(t => t.id === activeTab);
  const goToNextTab = () => { if (currentTabIndex < tabs.length - 1) setActiveTab(tabs[currentTabIndex + 1].id); };
  const goToPrevTab = () => { if (currentTabIndex > 0) setActiveTab(tabs[currentTabIndex - 1].id); };

  // Calculate completion progress
  const sectionCompletion = useMemo(() => {
    const checks = {
      basics: !!(formData.basics.title && formData.basics.categories.length > 0 && formData.basics.hero_image),
      badges: formData.badges.trust_quality.length > 0 || formData.badges.wellness_focus.length > 0,
      about: !!(formData.about.description && formData.about.description.split(/\s+/).length >= 50 && formData.about.philosophy && formData.about.story_images.length >= 3),
      program: formData.program.modalities.length > 0 && formData.program.schedule.length > 0,
      team: formData.team.length > 0,
      accommodation: !!(formData.accommodation.property_name && formData.accommodation.property_type && formData.accommodation.exterior_photos.length >= 3),
      rooms: formData.rooms.length > 0,
      food: !!(formData.food.meal_type && formData.food.food_photos.length >= 2),
      location: !!(formData.location.venue_name && formData.location.full_address && formData.location.location_images.length >= 3),
      policies: !!(formData.policies.policy_type && formData.policies.liability_waiver && formData.policies.privacy_policy),
      addons: true, // Optional
      trust: true, // Optional
    };
    return checks;
  }, [formData]);

  const completedSections = Object.values(sectionCompletion).filter(Boolean).length;
  const progressPercentage = Math.round((completedSections / 12) * 100);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <PartnerSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b bg-card flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center gap-4"><SidebarTrigger /><div><h1 className="text-xl font-bold">Manage Retreats</h1><p className="text-sm text-muted-foreground">Create and manage retreat listings</p></div></div>
            <div className="flex items-center gap-3"><Button onClick={openAddDialog} className="gap-2"><Plus className="h-4 w-4" />Add Retreat</Button><Button variant="ghost" size="icon"><Bell className="h-5 w-5" /></Button></div>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-4 gap-4 mb-6">
              <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5"><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-primary/20"><Calendar className="h-5 w-5 text-primary" /></div><div><p className="text-2xl font-bold">{retreats?.length || 0}</p><p className="text-xs text-muted-foreground">Total</p></div></div></Card>
              <Card className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5"><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-green-500/20"><CheckCircle2 className="h-5 w-5 text-green-500" /></div><div><p className="text-2xl font-bold">{retreats?.filter((r: any) => r.status === "published").length || 0}</p><p className="text-xs text-muted-foreground">Published</p></div></div></Card>
              <Card className="p-4 bg-gradient-to-br from-amber-500/10 to-amber-500/5"><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-amber-500/20"><Pencil className="h-5 w-5 text-amber-500" /></div><div><p className="text-2xl font-bold">{retreats?.filter((r: any) => r.status === "draft").length || 0}</p><p className="text-xs text-muted-foreground">Drafts</p></div></div></Card>
              <Card className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-500/5"><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-blue-500/20"><Star className="h-5 w-5 text-blue-500" /></div><div><p className="text-2xl font-bold">{retreats?.filter((r: any) => r.featured).length || 0}</p><p className="text-xs text-muted-foreground">Featured</p></div></div></Card>
            </div>
            {isLoadingRetreats ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3].map(i => <Skeleton key={i} className="h-64 rounded-lg" />)}
              </div>
            ) : retreats && retreats.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {retreats.map((retreat: any) => (
                  <Card key={retreat.id} className={`overflow-hidden group hover:shadow-lg transition-shadow ${retreat.is_sample ? 'border-dashed border-2 border-primary/30' : ''}`}>
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 relative">
                      {retreat.hero_image ? (
                        <img src={retreat.hero_image} alt={retreat.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Calendar className="h-12 w-12 text-primary/30" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex gap-2">
                        <Badge className={retreat.status === "published" ? "bg-green-500" : "bg-amber-500"}>
                          {retreat.status}
                        </Badge>
                        {retreat.is_sample && (
                          <Badge variant="outline" className="bg-background/80">
                            Sample
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-1">{retreat.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        {retreat.location_city && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />{retreat.location_city}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />{retreat.duration_days} days
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t">
                        <Badge variant="outline">{retreat.category || "Uncategorized"}</Badge>
                        {retreat.is_sample ? (
                          <Button size="sm" onClick={openAddDialog} className="gap-1">
                            <Plus className="h-3 w-3" /> Create Your Own
                          </Button>
                        ) : (
                          <div className="flex gap-2">
                            <Button size="icon" variant="ghost" onClick={() => openEditDialog(retreat.id)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" onClick={() => toggleStatus(retreat)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(retreat.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 rounded-full bg-primary/10">
                    <Calendar className="h-12 w-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">No Retreats Yet</h3>
                    <p className="text-muted-foreground mb-6">Create your first retreat to start accepting bookings</p>
                    <Button onClick={openAddDialog} size="lg" className="gap-2">
                      <Plus className="h-5 w-5" />
                      Add Your First Retreat
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </main>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-[95vw] w-[1400px] max-h-[95vh] p-0 overflow-hidden">
            <DialogHeader className="px-6 py-4 border-b bg-gradient-to-r from-primary/5 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-xl">{editingRetreatId ? "Edit Retreat" : "Create New Retreat"}</DialogTitle>
                  <DialogDescription>Complete all sections to create a comprehensive retreat listing</DialogDescription>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{progressPercentage}% Complete</p>
                    <p className="text-xs text-muted-foreground">{completedSections}/12 sections</p>
                  </div>
                  <div className="w-32">
                    <Progress value={progressPercentage} className="h-2" />
                  </div>
                </div>
              </div>
            </DialogHeader>

            <div className="flex h-[calc(95vh-180px)]">
              {/* Left Sidebar - Tab Navigation */}
              <div className="w-64 border-r bg-muted/20 p-3 overflow-y-auto">
                <div className="space-y-1">
                  {tabs.map((tab, index) => {
                    const isCompleted = sectionCompletion[tab.id as keyof typeof sectionCompletion];
                    const isActive = activeTab === tab.id;
                    return (
                      <motion.button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        whileHover={{ x: 4 }}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                          isActive 
                            ? "bg-primary text-primary-foreground shadow-md" 
                            : "hover:bg-muted"
                        }`}
                      >
                        <div className={`relative flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          isActive ? "bg-primary-foreground/20" : isCompleted ? "bg-green-500/20" : "bg-muted"
                        }`}>
                          {isCompleted && !isActive ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <tab.icon className={`h-4 w-4 ${isActive ? "" : "text-muted-foreground"}`} />
                          )}
                          <span className={`absolute -top-1 -left-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isActive ? "bg-primary-foreground text-primary" : "bg-muted-foreground/20 text-muted-foreground"
                          }`}>
                            {index + 1}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${isActive ? "" : ""}`}>
                            {tab.label}
                          </p>
                          <p className={`text-xs truncate ${isActive ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                            {tab.description}
                          </p>
                        </div>
                        {isCompleted && !isActive && (
                          <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col overflow-hidden">
                <ScrollArea className="flex-1">
                  <div className="p-6">
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                      <TabsContent value="basics" className="mt-0"><RetreatBasicsSection data={formData.basics} updateData={(u) => setFormData(prev => ({ ...prev, basics: { ...prev.basics, ...u } }))} /></TabsContent>
                      <TabsContent value="badges" className="mt-0"><BadgesTagsSection data={formData.badges} updateData={(u) => setFormData(prev => ({ ...prev, badges: { ...prev.badges, ...u } }))} /></TabsContent>
                      <TabsContent value="about" className="mt-0"><AboutRetreatSection data={formData.about} updateData={(u) => setFormData(prev => ({ ...prev, about: { ...prev.about, ...u } }))} /></TabsContent>
                      <TabsContent value="program" className="mt-0"><ProgramScheduleSection data={formData.program as any} updateData={(u: any) => setFormData(prev => ({ ...prev, program: { ...prev.program, ...u } }) as any)} /></TabsContent>
                      <TabsContent value="team" className="mt-0"><TeamSection data={formData.team as any} updateData={(team: any) => setFormData(prev => ({ ...prev, team }) as any)} /></TabsContent>
                      <TabsContent value="accommodation" className="mt-0"><AccommodationSection data={formData.accommodation} updateData={(u) => setFormData(prev => ({ ...prev, accommodation: { ...prev.accommodation, ...u } }))} /></TabsContent>
                      <TabsContent value="rooms" className="mt-0"><RoomsPricingSection data={formData.rooms as any} updateData={(rooms: any) => setFormData(prev => ({ ...prev, rooms }) as any)} /></TabsContent>
                      <TabsContent value="food" className="mt-0"><FoodNutritionSection data={formData.food} updateData={(u) => setFormData(prev => ({ ...prev, food: { ...prev.food, ...u } }))} /></TabsContent>
                      <TabsContent value="location" className="mt-0"><LocationTravelSection data={formData.location} updateData={(u) => setFormData(prev => ({ ...prev, location: { ...prev.location, ...u } }))} /></TabsContent>
                      <TabsContent value="policies" className="mt-0"><PoliciesSection data={formData.policies} updateData={(u) => setFormData(prev => ({ ...prev, policies: { ...prev.policies, ...u } }))} /></TabsContent>
                      <TabsContent value="addons" className="mt-0"><AddOnsSection data={formData.addons as any} updateData={(addons: any) => setFormData(prev => ({ ...prev, addons }) as any)} /></TabsContent>
                      <TabsContent value="trust" className="mt-0"><TrustSustainabilitySection data={formData.trust} updateData={(u) => setFormData(prev => ({ ...prev, trust: { ...prev.trust, ...u } }))} /></TabsContent>
                    </Tabs>
                  </div>
                </ScrollArea>

                {/* Bottom Navigation */}
                <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    onClick={goToPrevTab}
                    disabled={currentTabIndex === 0}
                    className="gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <div className="flex items-center gap-2">
                    {tabs.map((tab, index) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          activeTab === tab.id 
                            ? "bg-primary w-6" 
                            : sectionCompletion[tab.id as keyof typeof sectionCompletion]
                              ? "bg-green-500"
                              : "bg-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                  {currentTabIndex < tabs.length - 1 ? (
                    <Button onClick={goToNextTab} className="gap-2">
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button onClick={() => handleSave("draft")} className="gap-2">
                      <Check className="h-4 w-4" />
                      {editingRetreatId ? "Update" : "Create"} Retreat
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Footer with Save Options */}
            <div className="px-6 py-3 border-t bg-card flex items-center justify-between">
              <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => handleSave("draft")} disabled={isSaving}>
                  {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Save as Draft
                </Button>
                <Button onClick={() => handleSave("published")} disabled={isSaving || progressPercentage < 80}>
                  {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  {progressPercentage < 80 ? `Complete ${80 - progressPercentage}% more to publish` : "Publish Retreat"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SidebarProvider>
  );
};

export default ManageRetreats;
