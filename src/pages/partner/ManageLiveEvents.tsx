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
import { Plus, Pencil, Trash2, Video, Clock, Users, Globe, Play, Calendar, Repeat } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { StatCard, StatsGrid } from "@/components/partner/DashboardStats";

interface LiveEvent {
  id: string;
  title: string;
  type: string;
  description: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  maxAttendees: number;
  isRecurring: boolean;
  recurringDays?: string[];
  platform: string;
  status: "upcoming" | "live" | "completed";
}

const ManageLiveEvents = () => {
  const [events, setEvents] = useState<LiveEvent[]>([
    {
      id: "1",
      title: "Morning Yoga Flow",
      type: "Yoga Class",
      description: "Start your day with energizing yoga sequences and breathwork.",
      date: "2025-01-15",
      time: "07:00",
      duration: 60,
      price: 15,
      maxAttendees: 50,
      isRecurring: true,
      recurringDays: ["Monday", "Wednesday", "Friday"],
      platform: "Zoom",
      status: "upcoming",
    },
    {
      id: "2",
      title: "Guided Meditation Session",
      type: "Meditation",
      description: "A peaceful guided meditation for stress relief and inner calm.",
      date: "2025-01-16",
      time: "18:00",
      duration: 45,
      price: 10,
      maxAttendees: 100,
      isRecurring: false,
      platform: "Google Meet",
      status: "upcoming",
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<LiveEvent | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    description: "",
    date: "",
    time: "",
    duration: "",
    price: "",
    maxAttendees: "",
    isRecurring: false,
    platform: "",
  });

  const eventTypes = [
    "Yoga Class",
    "Meditation",
    "Breathwork",
    "Workshop",
    "Wellness Talk",
    "Q&A Session",
    "Sound Healing",
    "Nutrition Class",
  ];

  const platforms = ["Zoom", "Google Meet", "Microsoft Teams", "YouTube Live", "Custom"];

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const openAddDialog = () => {
    setEditingEvent(null);
    setFormData({ title: "", type: "", description: "", date: "", time: "", duration: "", price: "", maxAttendees: "", isRecurring: false, platform: "" });
    setIsDialogOpen(true);
  };

  const openEditDialog = (event: LiveEvent) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      type: event.type,
      description: event.description,
      date: event.date,
      time: event.time,
      duration: event.duration.toString(),
      price: event.price.toString(),
      maxAttendees: event.maxAttendees.toString(),
      isRecurring: event.isRecurring,
      platform: event.platform,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.title || !formData.type) {
      toast.error("Title and type are required");
      return;
    }

    const eventData: LiveEvent = {
      id: editingEvent?.id || Date.now().toString(),
      title: formData.title,
      type: formData.type,
      description: formData.description,
      date: formData.date,
      time: formData.time,
      duration: parseInt(formData.duration) || 60,
      price: parseFloat(formData.price) || 0,
      maxAttendees: parseInt(formData.maxAttendees) || 50,
      isRecurring: formData.isRecurring,
      platform: formData.platform,
      status: "upcoming",
    };

    if (editingEvent) {
      setEvents(prev => prev.map(e => e.id === editingEvent.id ? eventData : e));
      toast.success("Live event updated!");
    } else {
      setEvents(prev => [...prev, eventData]);
      toast.success("Live event created!");
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    toast.success("Event deleted");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-background to-muted/30">
        <PartnerSidebar />
        
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader 
            title="Live Events"
            subtitle="Schedule and manage online sessions"
            actions={
              <Button onClick={openAddDialog} className="gap-2 shadow-lg shadow-primary/25">
                <Plus className="h-4 w-4" />
                Schedule Event
              </Button>
            }
          />

          <main className="flex-1 p-6 space-y-6 overflow-auto">
            {/* Stats */}
            <StatsGrid>
              <StatCard
                title="Total Events"
                value={events.length}
                icon={Video}
                iconColor="text-pink-600"
                iconBg="bg-pink-500/10"
              />
              <StatCard
                title="Upcoming"
                value={events.filter(e => e.status === "upcoming").length}
                icon={Play}
                iconColor="text-green-600"
                iconBg="bg-green-500/10"
              />
              <StatCard
                title="Recurring"
                value={events.filter(e => e.isRecurring).length}
                icon={Repeat}
                iconColor="text-blue-600"
                iconBg="bg-blue-500/10"
              />
              <StatCard
                title="Total Capacity"
                value={events.reduce((sum, e) => sum + e.maxAttendees, 0)}
                icon={Users}
                iconColor="text-amber-600"
                iconBg="bg-amber-500/10"
              />
            </StatsGrid>

            {/* Events Grid */}
            {events.length === 0 ? (
              <Card className="p-12 text-center border-dashed border-2">
                <div className="p-4 rounded-full bg-pink-500/10 w-fit mx-auto mb-4">
                  <Video className="h-10 w-10 text-pink-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No live events scheduled</h3>
                <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                  Create your first online session to connect with your audience
                </p>
                <Button onClick={openAddDialog} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Schedule Event
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {events.map(event => (
                  <Card key={event.id} className="group overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-pink-500/5 transition-all duration-300">
                    <div className="h-28 bg-gradient-to-br from-pink-500/20 via-pink-500/10 to-transparent flex items-center justify-center relative">
                      <Video className="h-10 w-10 text-pink-500/50" />
                      {event.isRecurring && (
                        <Badge className="absolute top-3 right-3 bg-blue-500/10 text-blue-600 border-0">
                          <Repeat className="h-3 w-3 mr-1" />
                          Recurring
                        </Badge>
                      )}
                      <Badge className="absolute top-3 left-3 bg-white/80 text-foreground border-0">
                        {event.type}
                      </Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg group-hover:text-pink-600 transition-colors">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                      
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-lg">
                          <Calendar className="h-3 w-3" /> {event.date}
                        </span>
                        <span className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-lg">
                          <Clock className="h-3 w-3" /> {event.time} ({event.duration}min)
                        </span>
                        <span className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-lg">
                          <Globe className="h-3 w-3" /> {event.platform}
                        </span>
                        <span className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-lg">
                          <Users className="h-3 w-3" /> {event.maxAttendees}
                        </span>
                      </div>
                      
                      {event.price > 0 && (
                        <p className="text-lg font-bold text-pink-600">${event.price}</p>
                      )}
                      
                      <div className="flex gap-2 pt-2 border-t border-border/50">
                        <Button size="sm" variant="outline" className="flex-1 rounded-xl" onClick={() => openEditDialog(event)}>
                          <Pencil className="h-3.5 w-3.5 mr-1.5" /> Edit
                        </Button>
                        <Button size="sm" variant="outline" className="rounded-xl hover:bg-destructive/10" onClick={() => handleDelete(event.id)}>
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </main>
        </div>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingEvent ? "Edit Live Event" : "Schedule Live Event"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label>Event Title *</Label>
                <Input 
                  placeholder="e.g., Morning Yoga Flow"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="rounded-xl"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type *</Label>
                  <Select value={formData.type} onValueChange={(v) => handleChange('type', v)}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {eventTypes.map(t => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Platform</Label>
                  <Select value={formData.platform} onValueChange={(v) => handleChange('platform', v)}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      {platforms.map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  placeholder="Describe your event..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="rounded-xl resize-none"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input 
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Duration (min)</Label>
                  <Input 
                    type="number"
                    placeholder="60"
                    value={formData.duration}
                    onChange={(e) => handleChange('duration', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Price ($)</Label>
                  <Input 
                    type="number"
                    placeholder="0"
                    value={formData.price}
                    onChange={(e) => handleChange('price', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Max Attendees</Label>
                  <Input 
                    type="number"
                    placeholder="50"
                    value={formData.maxAttendees}
                    onChange={(e) => handleChange('maxAttendees', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border/50 bg-muted/30">
                <Switch 
                  checked={formData.isRecurring}
                  onCheckedChange={(v) => handleChange('isRecurring', v)}
                />
                <div>
                  <p className="font-medium text-sm">Recurring Event</p>
                  <p className="text-xs text-muted-foreground">This event repeats on a schedule</p>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-xl">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="rounded-xl shadow-lg shadow-primary/25">
                  {editingEvent ? "Update" : "Schedule"} Event
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SidebarProvider>
  );
};

export default ManageLiveEvents;
