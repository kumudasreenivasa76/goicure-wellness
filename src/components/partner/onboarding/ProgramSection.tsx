import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  Plus, Trash2, Clock, User, MapPin, GripVertical, ChevronDown, ChevronRight,
  Sun, Sunrise, Sunset, Moon, Coffee, Utensils, Copy, Calendar,
  Leaf, Wind, Music, Heart, Activity, Waves, Flame, Mountain, LayoutGrid
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import type { RetreatProgram, DaySchedule, ProgramSession } from "@/types/retreatOnboarding";
import { PROGRAM_MODALITIES, SESSION_TYPES } from "@/types/retreatOnboarding";

interface ProgramSectionProps {
  data: RetreatProgram;
  updateData: (updates: Partial<RetreatProgram>) => void;
  durationDays: number;
}

const emptySession: ProgramSession = {
  session_name: "",
  session_type: "",
  start_time: "09:00",
  end_time: "10:00",
  facilitator: "",
  location: "",
  is_optional: false,
};

// Modality icons mapping
const modalityIcons: Record<string, any> = {
  "Yoga": Activity,
  "Meditation": Leaf,
  "Breathwork": Wind,
  "Sound Healing": Music,
  "Forest Bathing": Mountain,
  "Workshops": LayoutGrid,
  "Free Time": Coffee,
  "Ceremonies": Flame,
  "Nature Walks": Mountain,
  "Massage/Spa": Waves,
};

// Get time period icon
const getTimePeriodIcon = (time: string) => {
  const hour = parseInt(time.split(":")[0]);
  if (hour >= 5 && hour < 9) return Sunrise;
  if (hour >= 9 && hour < 17) return Sun;
  if (hour >= 17 && hour < 20) return Sunset;
  return Moon;
};

// Get session type color
const getSessionTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    "Yoga Class": "bg-emerald-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Meditation": "bg-purple-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Breathwork": "bg-sky-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Workshop": "bg-amber-500/10 text-amber-600 border-amber-200",
    "Group Activity": "bg-rose-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Free Time": "bg-slate-500/10 text-slate-600 border-slate-200",
    "Meal": "bg-orange-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Ceremony": "bg-violet-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Nature Activity": "bg-green-500/10 text-[#174D3A] border-[#174D3A]/30",
    "Spa/Treatment": "bg-pink-500/10 text-[#174D3A] border-[#174D3A]/30",
  };
  return colors[type] || "bg-muted text-muted-foreground border-border";
};

// Quick add session templates
const quickAddTemplates = [
  { name: "Morning Yoga", type: "Yoga Class", start: "07:00", end: "08:30", icon: Activity },
  { name: "Breakfast", type: "Meal", start: "08:30", end: "09:30", icon: Coffee },
  { name: "Morning Meditation", type: "Meditation", start: "10:00", end: "11:00", icon: Leaf },
  { name: "Lunch Break", type: "Meal", start: "12:30", end: "14:00", icon: Utensils },
  { name: "Free Time", type: "Free Time", start: "14:00", end: "16:00", icon: Coffee },
  { name: "Sunset Yoga", type: "Yoga Class", start: "17:00", end: "18:30", icon: Sunset },
  { name: "Dinner", type: "Meal", start: "19:00", end: "20:00", icon: Utensils },
  { name: "Evening Circle", type: "Ceremony", start: "20:30", end: "21:30", icon: Flame },
];

export const ProgramSection = ({ data, updateData, durationDays }: ProgramSectionProps) => {
  const [isSessionDialogOpen, setIsSessionDialogOpen] = useState(false);
  const [editingDayIndex, setEditingDayIndex] = useState<number | null>(null);
  const [editingSessionIndex, setEditingSessionIndex] = useState<number | null>(null);
  const [sessionForm, setSessionForm] = useState<ProgramSession>(emptySession);
  const [expandedDays, setExpandedDays] = useState<number[]>([0]);
  const [showQuickAdd, setShowQuickAdd] = useState<number | null>(null);

  const toggleModality = (modality: string) => {
    const current = data.modalities;
    if (current.includes(modality)) {
      updateData({ modalities: current.filter((m) => m !== modality) });
    } else {
      updateData({ modalities: [...current, modality] });
    }
  };

  const initializeSchedule = () => {
    const schedule: DaySchedule[] = [];
    for (let i = 0; i < durationDays; i++) {
      schedule.push({
        day_number: i + 1,
        day_title: i === 0 ? "Arrival Day" : i === durationDays - 1 ? "Departure Day" : `Day ${i + 1}`,
        is_arrival_day: i === 0,
        is_departure_day: i === durationDays - 1,
        sessions: [],
      });
    }
    updateData({ daily_schedule: schedule });
    setExpandedDays([0]);
    toast.success(`Created schedule for ${durationDays} days`);
  };

  const updateDay = (dayIndex: number, updates: Partial<DaySchedule>) => {
    const newSchedule = [...data.daily_schedule];
    newSchedule[dayIndex] = { ...newSchedule[dayIndex], ...updates };
    updateData({ daily_schedule: newSchedule });
  };

  const toggleDayExpanded = (dayIndex: number) => {
    setExpandedDays(prev => 
      prev.includes(dayIndex) 
        ? prev.filter(d => d !== dayIndex)
        : [...prev, dayIndex]
    );
  };

  const openAddSession = (dayIndex: number) => {
    setEditingDayIndex(dayIndex);
    setEditingSessionIndex(null);
    setSessionForm(emptySession);
    setIsSessionDialogOpen(true);
  };

  const openEditSession = (dayIndex: number, sessionIndex: number) => {
    setEditingDayIndex(dayIndex);
    setEditingSessionIndex(sessionIndex);
    setSessionForm(data.daily_schedule[dayIndex].sessions[sessionIndex]);
    setIsSessionDialogOpen(true);
  };

  const quickAddSession = (dayIndex: number, template: typeof quickAddTemplates[0]) => {
    const newSchedule = [...data.daily_schedule];
    const newSession: ProgramSession = {
      session_name: template.name,
      session_type: template.type,
      start_time: template.start,
      end_time: template.end,
      facilitator: "",
      location: "",
      is_optional: false,
    };
    newSchedule[dayIndex].sessions.push(newSession);
    newSchedule[dayIndex].sessions.sort((a, b) => a.start_time.localeCompare(b.start_time));
    updateData({ daily_schedule: newSchedule });
    setShowQuickAdd(null);
    toast.success(`Added "${template.name}"`);
  };

  const saveSession = () => {
    if (!sessionForm.session_name || !sessionForm.session_type) {
      toast.error("Session name and type are required");
      return;
    }

    if (editingDayIndex === null) return;

    const newSchedule = [...data.daily_schedule];
    const day = newSchedule[editingDayIndex];

    if (editingSessionIndex !== null) {
      day.sessions[editingSessionIndex] = sessionForm;
    } else {
      day.sessions.push(sessionForm);
    }

    // Sort sessions by start time
    day.sessions.sort((a, b) => a.start_time.localeCompare(b.start_time));

    updateData({ daily_schedule: newSchedule });
    setIsSessionDialogOpen(false);
    toast.success(editingSessionIndex !== null ? "Session updated" : "Session added");
  };

  const deleteSession = (dayIndex: number, sessionIndex: number) => {
    const newSchedule = [...data.daily_schedule];
    newSchedule[dayIndex].sessions.splice(sessionIndex, 1);
    updateData({ daily_schedule: newSchedule });
    toast.success("Session removed");
  };

  const duplicateDay = (dayIndex: number) => {
    const newSchedule = [...data.daily_schedule];
    const targetDay = dayIndex + 1;
    if (targetDay < newSchedule.length) {
      newSchedule[targetDay].sessions = [...newSchedule[dayIndex].sessions];
      updateData({ daily_schedule: newSchedule });
      toast.success(`Copied schedule to ${newSchedule[targetDay].day_title}`);
    }
  };

  const reorderSessions = (dayIndex: number, newOrder: ProgramSession[]) => {
    const newSchedule = [...data.daily_schedule];
    newSchedule[dayIndex].sessions = newOrder;
    updateData({ daily_schedule: newSchedule });
  };

  const calculateDuration = (start: string, end: string) => {
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    const diff = (eh * 60 + em) - (sh * 60 + sm);
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h`;
    return `${mins}m`;
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Program & Daily Schedule</h2>
        <p className="text-muted-foreground">Design your retreat's activities and create an immersive daily experience</p>
      </div>

      {/* Program Modalities - Interactive Grid */}
      <Card className="overflow-hidden border-2">
        <CardHeader className="">
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <LayoutGrid className="h-5 w-5 text-primary" />
            Program Modalities
          </CardTitle>
          <CardDescription>What activities and practices are included in your retreat?</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {PROGRAM_MODALITIES.map((modality) => {
              const Icon = modalityIcons[modality] || Activity;
              const isSelected = data.modalities.includes(modality);
              return (
                <motion.button
                  key={modality}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleModality(modality)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border hover:border-primary/50 hover:bg-muted/50"
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`text-sm font-medium text-center ${isSelected ? "text-primary" : "text-foreground"}`}>
                    {modality}
                  </span>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 rounded-full bg-primary"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
          {data.modalities.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Selected:</span>
              {data.modalities.map(mod => (
                <Badge key={mod} variant="secondary" className="gap-1">
                  {mod}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Daily Schedule - Timeline View */}
      <Card className="overflow-hidden border-2">
        <CardHeader className=" flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Daily Schedule
            </CardTitle>
            <CardDescription>Build your day-by-day program with drag & drop</CardDescription>
          </div>
          {data.daily_schedule.length === 0 && (
            <Button onClick={initializeSchedule} className="gap-2 shadow-lg" size="lg">
              <Plus className="h-5 w-5" />
              Create {durationDays}-Day Schedule
            </Button>
          )}
        </CardHeader>
        <CardContent className="pt-6">
          {data.daily_schedule.length === 0 ? (
            <div className="text-center py-16 rounded-xl border-2 border-dashed bg-muted/30">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-lg font-medium text-muted-foreground mb-2">No schedule created yet</p>
              <p className="text-sm text-muted-foreground mb-6">Click the button above to generate your {durationDays}-day schedule</p>
            </div>
          ) : (
            <div className="space-y-4">
              {data.daily_schedule.map((day, dayIdx) => {
                const isExpanded = expandedDays.includes(dayIdx);
                const TimePeriodIcon = day.sessions[0] ? getTimePeriodIcon(day.sessions[0].start_time) : Sun;
                
                return (
                  <motion.div
                    key={dayIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: dayIdx * 0.05 }}
                    className={`border-2 rounded-xl overflow-hidden transition-all duration-200 ${
                      isExpanded ? "shadow-lg border-primary/30" : "hover:border-primary/20"
                    }`}
                  >
                    {/* Day Header */}
                    <div
                      onClick={() => toggleDayExpanded(dayIdx)}
                      className={`flex items-center gap-4 p-4 cursor-pointer transition-colors ${
                        isExpanded ? "bg-primary/5" : "hover:bg-muted/50"
                      }`}
                    >
                      <motion.div
                        animate={{ rotate: isExpanded ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </motion.div>
                      
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                        day.is_arrival_day ? "bg-emerald-500 text-white" :
                        day.is_departure_day ? "bg-amber-500 text-white" :
                        "bg-primary text-primary-foreground"
                      }`}>
                        {day.day_number}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3">
                          <Input
                            value={day.day_title}
                            onChange={(e) => {
                              e.stopPropagation();
                              updateDay(dayIdx, { day_title: e.target.value });
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className="h-9 font-semibold text-base border-transparent hover:border-border focus:border-primary max-w-[200px]"
                          />
                          {day.is_arrival_day && (
                            <Badge variant="outline" className="bg-[#174D3A]/5 text-[#174D3A] border-[#174D3A]/30">
                              <Sunrise className="h-3 w-3 mr-1" /> Arrival
                            </Badge>
                          )}
                          {day.is_departure_day && (
                            <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200">
                              <Sunset className="h-3 w-3 mr-1" /> Departure
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {day.sessions.length === 0 ? "No sessions yet" : `${day.sessions.length} session${day.sessions.length > 1 ? 's' : ''} scheduled`}
                        </p>
                      </div>

                      <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                        {dayIdx < data.daily_schedule.length - 1 && day.sessions.length > 0 && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => duplicateDay(dayIdx)}
                                  className="h-8 w-8"
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Copy to next day</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </div>
                    </div>

                    {/* Day Content - Sessions */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-0 space-y-3">
                            {/* Session toggles */}
                            <div className="flex gap-4 py-2 border-b mb-4">
                              <label className="flex items-center gap-2 text-sm cursor-pointer">
                                <Switch
                                  checked={day.is_arrival_day}
                                  onCheckedChange={(checked) => updateDay(dayIdx, { is_arrival_day: checked })}
                                />
                                <span className={day.is_arrival_day ? "text-foreground" : "text-muted-foreground"}>
                                  Arrival Day
                                </span>
                              </label>
                              <label className="flex items-center gap-2 text-sm cursor-pointer">
                                <Switch
                                  checked={day.is_departure_day}
                                  onCheckedChange={(checked) => updateDay(dayIdx, { is_departure_day: checked })}
                                />
                                <span className={day.is_departure_day ? "text-foreground" : "text-muted-foreground"}>
                                  Departure Day
                                </span>
                              </label>
                            </div>

                            {/* Timeline Sessions */}
                            {day.sessions.length > 0 ? (
                              <div className="relative pl-8">
                                {/* Timeline line */}
                                <div className="absolute left-3 top-2 bottom-2 w-0.5" />
                                
                                <Reorder.Group
                                  axis="y"
                                  values={day.sessions}
                                  onReorder={(newOrder) => reorderSessions(dayIdx, newOrder)}
                                  className="space-y-3"
                                >
                                  {day.sessions.map((session, sessionIdx) => {
                                    const TimeIcon = getTimePeriodIcon(session.start_time);
                                    return (
                                      <Reorder.Item
                                        key={`${session.session_name}-${sessionIdx}`}
                                        value={session}
                                        className="relative"
                                      >
                                        <motion.div
                                          whileHover={{ x: 4 }}
                                          className={`flex items-stretch gap-3 p-4 rounded-xl border-2 bg-card transition-all cursor-grab active:cursor-grabbing group ${getSessionTypeColor(session.session_type)}`}
                                        >
                                          {/* Time indicator dot */}
                                          <div className="absolute -left-[29px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                                          
                                          {/* Drag handle */}
                                          <div className="flex items-center opacity-30 group-hover:opacity-100 transition-opacity">
                                            <GripVertical className="h-5 w-5 text-muted-foreground" />
                                          </div>

                                          {/* Time block */}
                                          <div className="flex flex-col items-center justify-center min-w-[80px] px-3 py-2 rounded-lg bg-background/80">
                                            <TimeIcon className="h-4 w-4 text-muted-foreground mb-1" />
                                            <span className="text-sm font-bold text-primary">
                                              {session.start_time}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                              {session.end_time}
                                            </span>
                                            <Badge variant="outline" className="mt-1 text-[10px] px-1">
                                              {calculateDuration(session.start_time, session.end_time)}
                                            </Badge>
                                          </div>

                                          {/* Session details */}
                                          <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                              <div>
                                                <h4 className="font-semibold text-foreground">{session.session_name}</h4>
                                                <Badge variant="secondary" className="mt-1">
                                                  {session.session_type}
                                                </Badge>
                                              </div>
                                              {session.is_optional && (
                                                <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200 shrink-0">
                                                  Optional
                                                </Badge>
                                              )}
                                            </div>
                                            <div className="flex flex-wrap gap-3 mt-2 text-sm text-muted-foreground">
                                              {session.facilitator && (
                                                <span className="flex items-center gap-1">
                                                  <User className="h-3 w-3" /> {session.facilitator}
                                                </span>
                                              )}
                                              {session.location && (
                                                <span className="flex items-center gap-1">
                                                  <MapPin className="h-3 w-3" /> {session.location}
                                                </span>
                                              )}
                                            </div>
                                          </div>

                                          {/* Actions */}
                                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              onClick={() => openEditSession(dayIdx, sessionIdx)}
                                              className="h-8"
                                            >
                                              Edit
                                            </Button>
                                            <Button
                                              variant="ghost"
                                              size="icon"
                                              onClick={() => deleteSession(dayIdx, sessionIdx)}
                                              className="h-8 w-8 text-destructive hover:text-destructive"
                                            >
                                              <Trash2 className="h-4 w-4" />
                                            </Button>
                                          </div>
                                        </motion.div>
                                      </Reorder.Item>
                                    );
                                  })}
                                </Reorder.Group>
                              </div>
                            ) : (
                              <div className="text-center py-8 rounded-xl border-2 border-dashed bg-muted/30">
                                <Clock className="h-10 w-10 mx-auto mb-3 text-muted-foreground/50" />
                                <p className="text-muted-foreground">No sessions scheduled for this day</p>
                              </div>
                            )}

                            {/* Add Session Actions */}
                            <div className="flex flex-wrap gap-2 pt-4 border-t">
                              <Button
                                variant="outline"
                                onClick={() => openAddSession(dayIdx)}
                                className="gap-2"
                              >
                                <Plus className="h-4 w-4" />
                                Add Custom Session
                              </Button>
                              
                              <div className="relative">
                                <Button
                                  variant="secondary"
                                  onClick={() => setShowQuickAdd(showQuickAdd === dayIdx ? null : dayIdx)}
                                  className="gap-2"
                                >
                                  <Plus className="h-4 w-4" />
                                  Quick Add
                                  <ChevronDown className={`h-4 w-4 transition-transform ${showQuickAdd === dayIdx ? 'rotate-180' : ''}`} />
                                </Button>
                                
                                <AnimatePresence>
                                  {showQuickAdd === dayIdx && (
                                    <motion.div
                                      initial={{ opacity: 0, y: -10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -10 }}
                                      className="absolute top-full left-0 mt-2 w-64 bg-card rounded-xl border-2 shadow-xl z-50 overflow-hidden"
                                    >
                                      <div className="p-2 border-b bg-muted/30">
                                        <p className="text-xs font-medium text-muted-foreground">Quick add common sessions</p>
                                      </div>
                                      <div className="p-2 max-h-80 overflow-y-auto">
                                        {quickAddTemplates.map((template, i) => {
                                          const Icon = template.icon;
                                          return (
                                            <button
                                              key={i}
                                              onClick={() => quickAddSession(dayIdx, template)}
                                              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors text-left"
                                            >
                                              <div className="p-1.5 rounded-lg bg-primary/10">
                                                <Icon className="h-4 w-4 text-primary" />
                                              </div>
                                              <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium">{template.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                  {template.start} - {template.end}
                                                </p>
                                              </div>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Session Dialog - Enhanced */}
      <Dialog open={isSessionDialogOpen} onOpenChange={setIsSessionDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              {editingSessionIndex !== null ? "Edit Session" : "Add New Session"}
            </DialogTitle>
            <DialogDescription>
              Define the session details for your retreat schedule
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-5 py-4">
            <div className="grid gap-4">
              <div>
                <Label className="text-sm font-medium">Session Name *</Label>
                <Input
                  value={sessionForm.session_name}
                  onChange={(e) => setSessionForm({ ...sessionForm, session_name: e.target.value })}
                  placeholder="e.g., Morning Yoga Flow"
                  className="mt-1.5 h-11"
                />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Session Type *</Label>
                <Select
                  value={sessionForm.session_type}
                  onValueChange={(v) => setSessionForm({ ...sessionForm, session_type: v })}
                >
                  <SelectTrigger className="mt-1.5 h-11">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {SESSION_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${getSessionTypeColor(type).split(' ')[0]}`} />
                          {type}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Sunrise className="h-4 w-4 text-muted-foreground" />
                  Start Time
                </Label>
                <Input
                  type="time"
                  value={sessionForm.start_time}
                  onChange={(e) => setSessionForm({ ...sessionForm, start_time: e.target.value })}
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Sunset className="h-4 w-4 text-muted-foreground" />
                  End Time
                </Label>
                <Input
                  type="time"
                  value={sessionForm.end_time}
                  onChange={(e) => setSessionForm({ ...sessionForm, end_time: e.target.value })}
                  className="mt-1.5 h-11"
                />
              </div>
            </div>

            {sessionForm.start_time && sessionForm.end_time && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Duration: <strong className="text-foreground">{calculateDuration(sessionForm.start_time, sessionForm.end_time)}</strong>
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Facilitator
                </Label>
                <Input
                  value={sessionForm.facilitator}
                  onChange={(e) => setSessionForm({ ...sessionForm, facilitator: e.target.value })}
                  placeholder="e.g., Sarah Johnson"
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  Location
                </Label>
                <Input
                  value={sessionForm.location}
                  onChange={(e) => setSessionForm({ ...sessionForm, location: e.target.value })}
                  placeholder="e.g., Yoga Shala"
                  className="mt-1.5 h-11"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
              <div>
                <Label className="text-sm font-medium">Optional Session</Label>
                <p className="text-xs text-muted-foreground mt-0.5">Guests can choose to skip this session</p>
              </div>
              <Switch
                checked={sessionForm.is_optional}
                onCheckedChange={(checked) => setSessionForm({ ...sessionForm, is_optional: checked })}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsSessionDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveSession} className="gap-2">
              {editingSessionIndex !== null ? "Update Session" : "Add Session"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};