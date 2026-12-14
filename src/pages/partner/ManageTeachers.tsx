import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Pencil, Trash2, Upload, GraduationCap, Award, Clock, Instagram, Globe, Star, Eye, EyeOff, Users, CheckCircle2, AlertCircle, ChevronDown, ChevronUp, X } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Teacher {
  id: string;
  name: string;
  role: string;
  photo: string;
  shortBio: string;
  fullBio: string;
  credentials: string;
  experienceYears: string;
  certifications: string[];
  specialties: string[];
  languages: string[];
  instagram: string;
  website: string;
  sessionsAssigned: string[];
  isLead: boolean;
  featured: boolean;
  visible: boolean;
  roleType: "instructor" | "host_editor";
  verified: boolean;
}

const roleOptions = [
  "Lead Instructor",
  "Yoga Teacher",
  "Meditation Guide",
  "Breathwork Facilitator",
  "Sound Healing Practitioner",
  "Wellness Coach",
  "Ayurvedic Practitioner",
  "Fitness Trainer",
  "Guest Teacher",
  "Retreat Founder",
  "Other",
];

const experienceOptions = [
  { value: "1-3", label: "1–3 years" },
  { value: "3-5", label: "3–5 years" },
  { value: "5-10", label: "5–10 years" },
  { value: "10+", label: "10+ years" },
];

const certificationOptions = [
  "RYT-200",
  "RYT-500",
  "E-RYT",
  "Yin Yoga Certified",
  "Trauma-Informed Certified",
  "Breathwork Certified",
  "Sound Healing Certified",
  "Ayurvedic Practitioner",
  "Medical Degree (MD/DO)",
];

const specialtyOptions = [
  "Hatha Yoga",
  "Vinyasa Yoga",
  "Yin Yoga",
  "Restorative Yoga",
  "Meditation",
  "Breathwork",
  "Sound Healing",
  "Nervous System Regulation",
  "Trauma-Informed Practice",
  "Mindfulness",
  "Somatic Movement",
  "Pranayama",
  "Ayurveda",
  "Fitness & Mobility",
];

const languageOptions = [
  "English",
  "Spanish",
  "French",
  "German",
  "Hindi",
  "Portuguese",
  "Mandarin",
  "Japanese",
];

// Mock sessions for assignment
const availableSessions = [
  { id: "1", name: "Morning Yoga Flow" },
  { id: "2", name: "Guided Meditation" },
  { id: "3", name: "Breathwork Session" },
  { id: "4", name: "Sound Healing Circle" },
  { id: "5", name: "Evening Restorative" },
];

const ManageTeachers = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: "1",
      name: "Maya Sharma",
      role: "Lead Instructor",
      photo: "",
      shortBio: "Maya has been teaching yoga for over 15 years, specializing in Vinyasa and restorative practices. Her gentle approach helps students find inner peace.",
      fullBio: "Maya began her yoga journey in Rishikesh, India, where she trained under renowned masters. She has since taught thousands of students worldwide and leads transformative retreats across the globe.",
      credentials: "RYT-500, Certified Trauma-Informed Yoga Teacher",
      experienceYears: "10+",
      certifications: ["RYT-500", "E-RYT", "Trauma-Informed Certified"],
      specialties: ["Vinyasa Yoga", "Restorative Yoga", "Meditation"],
      languages: ["English", "Hindi"],
      instagram: "@mayasharma_yoga",
      website: "https://mayasharmayoga.com",
      sessionsAssigned: ["1", "5"],
      isLead: true,
      featured: true,
      visible: true,
      roleType: "instructor",
      verified: true,
    },
    {
      id: "2",
      name: "Dr. Arjun Patel",
      role: "Ayurvedic Practitioner",
      photo: "",
      shortBio: "Board-certified Ayurvedic doctor with expertise in panchakarma and holistic wellness programs.",
      fullBio: "",
      credentials: "BAMS, MD Ayurveda",
      experienceYears: "10+",
      certifications: ["Ayurvedic Practitioner", "Medical Degree (MD/DO)"],
      specialties: ["Ayurveda", "Meditation"],
      languages: ["English", "Hindi", "Spanish"],
      instagram: "",
      website: "",
      sessionsAssigned: [],
      isLead: false,
      featured: false,
      visible: true,
      roleType: "instructor",
      verified: false,
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [activeTab, setActiveTab] = useState("basic");
  const [expandedBios, setExpandedBios] = useState<Set<string>>(new Set());
  
  const [formData, setFormData] = useState<Partial<Teacher>>({
    name: "",
    role: "",
    photo: "",
    shortBio: "",
    fullBio: "",
    credentials: "",
    experienceYears: "",
    certifications: [],
    specialties: [],
    languages: [],
    instagram: "",
    website: "",
    sessionsAssigned: [],
    isLead: false,
    featured: false,
    visible: true,
    roleType: "instructor",
    verified: false,
  });

  const [customRole, setCustomRole] = useState("");

  const handleChange = (field: keyof Teacher, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: keyof Teacher, item: string) => {
    const currentArray = (formData[field] as string[]) || [];
    const newArray = currentArray.includes(item)
      ? currentArray.filter(i => i !== item)
      : [...currentArray, item];
    handleChange(field, newArray);
  };

  const openAddDialog = () => {
    setEditingTeacher(null);
    setFormData({
      name: "",
      role: "",
      photo: "",
      shortBio: "",
      fullBio: "",
      credentials: "",
      experienceYears: "",
      certifications: [],
      specialties: [],
      languages: [],
      instagram: "",
      website: "",
      sessionsAssigned: [],
      isLead: false,
      featured: false,
      visible: true,
      roleType: "instructor",
      verified: false,
    });
    setCustomRole("");
    setActiveTab("basic");
    setIsDialogOpen(true);
  };

  const openEditDialog = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setFormData({ ...teacher });
    if (!roleOptions.includes(teacher.role)) {
      setCustomRole(teacher.role);
    }
    setActiveTab("basic");
    setIsDialogOpen(true);
  };

  const validateForm = (): string[] => {
    const errors: string[] = [];
    if (!formData.name?.trim()) errors.push("Full name is required");
    if (!formData.role?.trim() && !customRole.trim()) errors.push("Role is required");
    if (!formData.shortBio?.trim()) errors.push("Short bio is required");
    if ((formData.shortBio?.length || 0) > 300) errors.push("Short bio must be 300 characters or less");
    return errors;
  };

  const handleSave = () => {
    const errors = validateForm();
    if (errors.length > 0) {
      errors.forEach(err => toast.error(err));
      return;
    }

    const finalRole = formData.role === "Other" ? customRole : formData.role;

    const teacherData: Teacher = {
      id: editingTeacher?.id || Date.now().toString(),
      name: formData.name || "",
      role: finalRole || "",
      photo: formData.photo || "",
      shortBio: formData.shortBio || "",
      fullBio: formData.fullBio || "",
      credentials: formData.credentials || "",
      experienceYears: formData.experienceYears || "",
      certifications: formData.certifications || [],
      specialties: formData.specialties || [],
      languages: formData.languages || [],
      instagram: formData.instagram || "",
      website: formData.website || "",
      sessionsAssigned: formData.sessionsAssigned || [],
      isLead: formData.isLead || false,
      featured: formData.featured || false,
      visible: formData.visible ?? true,
      roleType: formData.roleType || "instructor",
      verified: formData.verified || false,
    };

    // Check if we need a lead instructor
    const hasLead = teachers.some(t => t.isLead && t.id !== teacherData.id) || teacherData.isLead;
    
    if (editingTeacher) {
      setTeachers(prev => prev.map(t => t.id === editingTeacher.id ? teacherData : t));
      toast.success("Teacher updated successfully!");
    } else {
      setTeachers(prev => [...prev, teacherData]);
      toast.success("Teacher added successfully!");
    }
    
    if (!hasLead && teachers.length > 0) {
      toast.warning("Reminder: You should have at least one Lead Instructor");
    }
    
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    const teacherToDelete = teachers.find(t => t.id === id);
    if (teacherToDelete?.isLead && teachers.filter(t => t.isLead).length === 1) {
      toast.error("Cannot delete the only Lead Instructor");
      return;
    }
    setTeachers(prev => prev.filter(t => t.id !== id));
    toast.success("Teacher removed");
  };

  const toggleBioExpanded = (id: string) => {
    setExpandedBios(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const hasLeadInstructor = teachers.some(t => t.isLead);
  const unassignedTeachers = teachers.filter(t => t.sessionsAssigned.length === 0);
  const hiddenTeachers = teachers.filter(t => !t.visible);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-background to-muted/30">
        <PartnerSidebar />
        
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader 
            title="Team & Facilitators"
            subtitle="Manage your retreat instructors and staff"
            actions={
              <Button onClick={openAddDialog} className="gap-2 shadow-lg shadow-primary/25">
                <Plus className="h-4 w-4" />
                Add Teacher
              </Button>
            }
          />

          <main className="flex-1 p-6 space-y-6 overflow-auto">
            {/* Validation Warnings */}
            {(teachers.length > 0 && (!hasLeadInstructor || unassignedTeachers.length > 0 || hiddenTeachers.length > 0)) && (
              <div className="space-y-2">
                {!hasLeadInstructor && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">At least one teacher must be designated as Lead Instructor</span>
                  </div>
                )}
                {unassignedTeachers.length > 0 && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-400">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{unassignedTeachers.length} teacher(s) not assigned to any sessions</span>
                  </div>
                )}
                {hiddenTeachers.length > 0 && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-muted border border-border/50 text-muted-foreground">
                    <EyeOff className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{hiddenTeachers.length} teacher(s) hidden from listing</span>
                  </div>
                )}
              </div>
            )}

            {/* Teachers Grid */}
            {teachers.length === 0 ? (
              <Card className="p-12 text-center border-dashed border-2">
                <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                  <GraduationCap className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No teachers added yet</h3>
                <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                  Add your first instructor to showcase your team's expertise
                </p>
                <Button onClick={openAddDialog} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Teacher
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {teachers.map(teacher => (
                  <Card 
                    key={teacher.id} 
                    className={cn(
                      "group overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300",
                      teacher.featured && "ring-2 ring-amber-500/30",
                      !teacher.visible && "opacity-60"
                    )}
                  >
                    {/* Featured Badge */}
                    {teacher.featured && (
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-medium text-center py-1">
                        <Star className="h-3 w-3 inline mr-1" /> Featured Teacher
                      </div>
                    )}
                    
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <Avatar className="h-16 w-16 ring-2 ring-primary/10 ring-offset-2 ring-offset-background">
                              <AvatarImage src={teacher.photo} />
                              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                                {teacher.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            {teacher.verified && (
                              <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-0.5">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-lg">{teacher.name}</CardTitle>
                              {teacher.isLead && (
                                <Badge className="bg-primary/10 text-primary text-[10px]">Lead</Badge>
                              )}
                            </div>
                            <CardDescription className="text-primary font-medium">{teacher.role}</CardDescription>
                            {!teacher.visible && (
                              <Badge variant="outline" className="text-[10px] mt-1 gap-1">
                                <EyeOff className="h-3 w-3" /> Hidden
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => openEditDialog(teacher)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-destructive/10" onClick={() => handleDelete(teacher.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {/* Short Bio */}
                      <p className="text-sm text-muted-foreground">{teacher.shortBio}</p>
                      
                      {/* Expandable Full Bio */}
                      {teacher.fullBio && (
                        <Collapsible open={expandedBios.has(teacher.id)} onOpenChange={() => toggleBioExpanded(teacher.id)}>
                          <CollapsibleTrigger className="flex items-center gap-1 text-xs text-primary hover:underline">
                            {expandedBios.has(teacher.id) ? (
                              <>Show less <ChevronUp className="h-3 w-3" /></>
                            ) : (
                              <>Read more <ChevronDown className="h-3 w-3" /></>
                            )}
                          </CollapsibleTrigger>
                          <CollapsibleContent className="pt-2">
                            <p className="text-sm text-muted-foreground">{teacher.fullBio}</p>
                          </CollapsibleContent>
                        </Collapsible>
                      )}
                      
                      {/* Credentials */}
                      {teacher.credentials && (
                        <div className="flex items-center gap-2 text-xs">
                          <Award className="h-3.5 w-3.5 text-primary" />
                          <span className="text-primary font-medium">{teacher.credentials}</span>
                        </div>
                      )}
                      
                      {/* Specialties */}
                      {teacher.specialties.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {teacher.specialties.slice(0, 4).map(spec => (
                            <Badge key={spec} variant="secondary" className="text-[10px] bg-muted/50">{spec}</Badge>
                          ))}
                          {teacher.specialties.length > 4 && (
                            <Badge variant="secondary" className="text-[10px] bg-muted/50">+{teacher.specialties.length - 4}</Badge>
                          )}
                        </div>
                      )}
                      
                      {/* Languages & Experience */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border/50">
                        {teacher.experienceYears && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {teacher.experienceYears} exp
                          </span>
                        )}
                        {teacher.languages.length > 0 && (
                          <span className="flex items-center gap-1">
                            <Globe className="h-3.5 w-3.5" />
                            {teacher.languages.slice(0, 2).join(", ")}
                            {teacher.languages.length > 2 && ` +${teacher.languages.length - 2}`}
                          </span>
                        )}
                      </div>
                      
                      {/* Social Links */}
                      {(teacher.instagram || teacher.website) && (
                        <div className="flex items-center gap-3 pt-2">
                          {teacher.instagram && (
                            <a href={`https://instagram.com/${teacher.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-pink-500 transition-colors">
                              <Instagram className="h-4 w-4" />
                            </a>
                          )}
                          {teacher.website && (
                            <a href={teacher.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                              <Globe className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      )}
                      
                      {/* Sessions Assigned */}
                      {teacher.sessionsAssigned.length > 0 && (
                        <div className="pt-2 border-t border-border/50">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">Assigned Sessions</p>
                          <div className="flex flex-wrap gap-1">
                            {teacher.sessionsAssigned.map(sessionId => {
                              const session = availableSessions.find(s => s.id === sessionId);
                              return session ? (
                                <Badge key={sessionId} variant="outline" className="text-[10px]">{session.name}</Badge>
                              ) : null;
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </main>
        </div>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] p-0 overflow-hidden">
            <DialogHeader className="px-6 py-4 border-b bg-muted/30">
              <DialogTitle className="text-lg">{editingTeacher ? "Edit Teacher" : "Add New Teacher"}</DialogTitle>
            </DialogHeader>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
              <div className="px-6 pt-2 border-b bg-background">
                <TabsList className="w-full justify-start h-auto p-0 bg-transparent gap-0">
                  <TabsTrigger value="basic" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2">
                    Basic Info
                  </TabsTrigger>
                  <TabsTrigger value="bio" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2">
                    Bio
                  </TabsTrigger>
                  <TabsTrigger value="credentials" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2">
                    Credentials
                  </TabsTrigger>
                  <TabsTrigger value="sessions" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2">
                    Sessions
                  </TabsTrigger>
                  <TabsTrigger value="visibility" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2">
                    Visibility
                  </TabsTrigger>
                </TabsList>
              </div>
              
              <ScrollArea className="h-[calc(90vh-200px)]">
                <div className="p-6">
                  {/* Basic Info Tab */}
                  <TabsContent value="basic" className="mt-0 space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="flex-shrink-0">
                        <Label className="text-xs text-muted-foreground mb-2 block">Profile Photo *</Label>
                        <div className="relative">
                          <Avatar className="h-24 w-24 border-2 border-dashed border-primary/30 cursor-pointer hover:border-primary/50 transition-colors">
                            <AvatarImage src={formData.photo} />
                            <AvatarFallback className="bg-muted">
                              <Upload className="h-6 w-6 text-muted-foreground" />
                            </AvatarFallback>
                          </Avatar>
                          <p className="text-[10px] text-muted-foreground mt-1 text-center">1:1 ratio</p>
                        </div>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="space-y-2">
                          <Label>Full Name *</Label>
                          <Input 
                            placeholder="Enter full name"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="rounded-xl"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Role *</Label>
                          <Select value={formData.role} onValueChange={(v) => handleChange('role', v)}>
                            <SelectTrigger className="rounded-xl">
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              {roleOptions.map(role => (
                                <SelectItem key={role} value={role}>{role}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {formData.role === "Other" && (
                            <Input 
                              placeholder="Enter custom role"
                              value={customRole}
                              onChange={(e) => setCustomRole(e.target.value)}
                              className="rounded-xl mt-2"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Instagram className="h-4 w-4 text-pink-500" /> Instagram
                        </Label>
                        <Input 
                          placeholder="@username"
                          value={formData.instagram}
                          onChange={(e) => handleChange('instagram', e.target.value)}
                          className="rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-primary" /> Website
                        </Label>
                        <Input 
                          placeholder="https://..."
                          value={formData.website}
                          onChange={(e) => handleChange('website', e.target.value)}
                          className="rounded-xl"
                        />
                      </div>
                    </div>
                  </TabsContent>

                  {/* Bio Tab */}
                  <TabsContent value="bio" className="mt-0 space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Short Bio * <span className="text-muted-foreground font-normal">(visible on listing)</span></Label>
                        <span className={cn(
                          "text-xs",
                          (formData.shortBio?.length || 0) > 300 ? "text-destructive" : "text-muted-foreground"
                        )}>
                          {formData.shortBio?.length || 0}/300
                        </span>
                      </div>
                      <Textarea 
                        placeholder="Write a brief bio that appears on the retreat page..."
                        rows={4}
                        value={formData.shortBio}
                        onChange={(e) => handleChange('shortBio', e.target.value)}
                        className="rounded-xl resize-none"
                        maxLength={300}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Full Bio <span className="text-muted-foreground font-normal">(expandable "Read more")</span></Label>
                      <Textarea 
                        placeholder="Write a detailed bio that appears when guests click 'Read more'..."
                        rows={6}
                        value={formData.fullBio}
                        onChange={(e) => handleChange('fullBio', e.target.value)}
                        className="rounded-xl resize-none"
                      />
                    </div>
                  </TabsContent>

                  {/* Credentials Tab */}
                  <TabsContent value="credentials" className="mt-0 space-y-6">
                    <div className="space-y-2">
                      <Label>Credentials</Label>
                      <Input 
                        placeholder="e.g., RYT-500, PhD, MD"
                        value={formData.credentials}
                        onChange={(e) => handleChange('credentials', e.target.value)}
                        className="rounded-xl"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Years of Experience</Label>
                      <Select value={formData.experienceYears} onValueChange={(v) => handleChange('experienceYears', v)}>
                        <SelectTrigger className="rounded-xl w-48">
                          <SelectValue placeholder="Select experience" />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceOptions.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-3">
                      <Label>Certifications</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {certificationOptions.map(cert => (
                          <div key={cert} className="flex items-center space-x-2">
                            <Checkbox 
                              id={`cert-${cert}`}
                              checked={formData.certifications?.includes(cert)}
                              onCheckedChange={() => toggleArrayItem('certifications', cert)}
                            />
                            <label htmlFor={`cert-${cert}`} className="text-sm cursor-pointer">{cert}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <Label>Teaching Specialties</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {specialtyOptions.map(spec => (
                          <div key={spec} className="flex items-center space-x-2">
                            <Checkbox 
                              id={`spec-${spec}`}
                              checked={formData.specialties?.includes(spec)}
                              onCheckedChange={() => toggleArrayItem('specialties', spec)}
                            />
                            <label htmlFor={`spec-${spec}`} className="text-sm cursor-pointer">{spec}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <Label>Languages Spoken</Label>
                      <div className="flex flex-wrap gap-2">
                        {languageOptions.map(lang => (
                          <Badge 
                            key={lang}
                            variant={formData.languages?.includes(lang) ? "default" : "outline"}
                            className="cursor-pointer transition-all"
                            onClick={() => toggleArrayItem('languages', lang)}
                          >
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Sessions Tab */}
                  <TabsContent value="sessions" className="mt-0 space-y-6">
                    <div className="space-y-3">
                      <Label>Assign to Sessions</Label>
                      <p className="text-sm text-muted-foreground">Select the sessions this teacher will lead</p>
                      <div className="space-y-2">
                        {availableSessions.map(session => (
                          <div key={session.id} className="flex items-center space-x-3 p-3 rounded-xl border border-border/50 hover:bg-muted/30 transition-colors">
                            <Checkbox 
                              id={`session-${session.id}`}
                              checked={formData.sessionsAssigned?.includes(session.id)}
                              onCheckedChange={() => toggleArrayItem('sessionsAssigned', session.id)}
                            />
                            <label htmlFor={`session-${session.id}`} className="flex-1 cursor-pointer font-medium text-sm">
                              {session.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex items-center justify-between p-4 rounded-xl border border-primary/20 bg-primary/5">
                      <div>
                        <p className="font-medium text-sm">Lead Instructor</p>
                        <p className="text-xs text-muted-foreground">Mark as the primary instructor for this retreat</p>
                      </div>
                      <Switch 
                        checked={formData.isLead}
                        onCheckedChange={(v) => handleChange('isLead', v)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Permission Level</Label>
                      <Select value={formData.roleType} onValueChange={(v) => handleChange('roleType', v as "instructor" | "host_editor")}>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="instructor">
                            <div className="flex flex-col">
                              <span>Instructor</span>
                              <span className="text-xs text-muted-foreground">View retreat, edit own profile</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="host_editor">
                            <div className="flex flex-col">
                              <span>Host Editor</span>
                              <span className="text-xs text-muted-foreground">Edit content, no pricing access</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TabsContent>

                  {/* Visibility Tab */}
                  <TabsContent value="visibility" className="mt-0 space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-xl border border-border/50">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-amber-500/10">
                            <Star className="h-4 w-4 text-amber-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">Featured Teacher</p>
                            <p className="text-xs text-muted-foreground">Highlight this teacher on the retreat page</p>
                          </div>
                        </div>
                        <Switch 
                          checked={formData.featured}
                          onCheckedChange={(v) => handleChange('featured', v)}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl border border-border/50">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-muted">
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">Visible on Listing</p>
                            <p className="text-xs text-muted-foreground">Show this teacher on the public retreat page</p>
                          </div>
                        </div>
                        <Switch 
                          checked={formData.visible}
                          onCheckedChange={(v) => handleChange('visible', v)}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl border border-blue-500/20 bg-blue-500/5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-blue-500/10">
                            <CheckCircle2 className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">Verified Badge</p>
                            <p className="text-xs text-muted-foreground">Admin only - shows verified checkmark</p>
                          </div>
                        </div>
                        <Switch 
                          checked={formData.verified}
                          onCheckedChange={(v) => handleChange('verified', v)}
                          disabled
                        />
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </ScrollArea>
            </Tabs>
            
            <div className="flex justify-between items-center gap-3 px-6 py-4 border-t bg-muted/30">
              <div className="text-xs text-muted-foreground">
                {formData.name && <span>Editing: <strong>{formData.name}</strong></span>}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-xl">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="rounded-xl shadow-lg shadow-primary/25">
                  {editingTeacher ? "Update" : "Add"} Teacher
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SidebarProvider>
  );
};

export default ManageTeachers;
