import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  Calendar, Clock, Plus, X, Upload, GripVertical, MapPin, User
} from "lucide-react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const MODALITIES = [
  "Yoga", "Meditation", "Breathwork", "Sound Healing", "Forest Bathing",
  "Workshops", "Ceremonies", "Nature Walks", "Free Time"
];

const SESSION_TYPES = [
  "Yoga Class", "Meditation", "Breathwork", "Workshop", "Sound Healing",
  "Nature Walk", "Ceremony", "Meal", "Free Time", "Activity"
];

interface Session {
  id: string;
  name: string;
  type: string;
  start_time: string;
  end_time: string;
  facilitator: string;
  location: string;
  is_optional: boolean;
  image?: string;
}

interface DaySchedule {
  id: string;
  day_number: number;
  title: string;
  is_arrival: boolean;
  is_departure: boolean;
  image?: string;
  sessions: Session[];
}

interface ProgramData {
  modalities: string[];
  modality_images: Record<string, string>;
  schedule: DaySchedule[];
}

interface Props {
  data: ProgramData;
  updateData: (updates: Partial<ProgramData>) => void;
}

export const ProgramScheduleSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState<string | null>(null);

  const toggleModality = (modality: string) => {
    const current = data.modalities || [];
    if (current.includes(modality)) {
      updateData({ modalities: current.filter(m => m !== modality) });
    } else {
      updateData({ modalities: [...current, modality] });
    }
  };

  const addDay = () => {
    const newDay: DaySchedule = {
      id: Date.now().toString(),
      day_number: (data.schedule?.length || 0) + 1,
      title: `Day ${(data.schedule?.length || 0) + 1}`,
      is_arrival: (data.schedule?.length || 0) === 0,
      is_departure: false,
      sessions: []
    };
    updateData({ schedule: [...(data.schedule || []), newDay] });
  };

  const removeDay = (dayId: string) => {
    const updated = (data.schedule || [])
      .filter(d => d.id !== dayId)
      .map((d, i) => ({ ...d, day_number: i + 1 }));
    updateData({ schedule: updated });
  };

  const updateDay = (dayId: string, updates: Partial<DaySchedule>) => {
    updateData({
      schedule: (data.schedule || []).map(d =>
        d.id === dayId ? { ...d, ...updates } : d
      )
    });
  };

  const addSession = (dayId: string) => {
    const newSession: Session = {
      id: Date.now().toString(),
      name: "",
      type: "",
      start_time: "09:00",
      end_time: "10:00",
      facilitator: "",
      location: "",
      is_optional: false
    };
    updateData({
      schedule: (data.schedule || []).map(d =>
        d.id === dayId ? { ...d, sessions: [...d.sessions, newSession] } : d
      )
    });
  };

  const updateSession = (dayId: string, sessionId: string, updates: Partial<Session>) => {
    updateData({
      schedule: (data.schedule || []).map(d =>
        d.id === dayId
          ? {
              ...d,
              sessions: d.sessions.map(s =>
                s.id === sessionId ? { ...s, ...updates } : s
              )
            }
          : d
      )
    });
  };

  const removeSession = (dayId: string, sessionId: string) => {
    updateData({
      schedule: (data.schedule || []).map(d =>
        d.id === dayId
          ? { ...d, sessions: d.sessions.filter(s => s.id !== sessionId) }
          : d
      )
    });
  };

  return (
    <div className="space-y-8">
      {/* 4.1 Program Modalities */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">4.1 Program Modalities</CardTitle>
              <CardDescription>Select the wellness modalities offered</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
            {MODALITIES.map((modality) => (
              <motion.button
                key={modality}
                type="button"
                onClick={() => toggleModality(modality)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                  data.modalities?.includes(modality)
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                {modality}
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 4.2 Daily Schedule */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">4.2 Daily Schedule</CardTitle>
                <CardDescription>Build your retreat schedule day by day</CardDescription>
              </div>
            </div>
            <Button onClick={addDay} size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Day
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {data.schedule?.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No days added yet. Click "Add Day" to start building your schedule.</p>
            </div>
          )}

          <AnimatePresence>
            {data.schedule?.map((day, dayIndex) => (
              <motion.div
                key={day.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="border rounded-xl overflow-hidden"
              >
                <div className="bg-muted/50 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className="text-lg px-4 py-1">
                      Day {day.day_number}
                    </Badge>
                    <Input
                      placeholder="Day title..."
                      value={day.title}
                      onChange={(e) => updateDay(day.id, { title: e.target.value })}
                      className="w-48"
                    />
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm">
                        <Switch
                          checked={day.is_arrival}
                          onCheckedChange={(v) => updateDay(day.id, { is_arrival: v })}
                        />
                        Arrival
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <Switch
                          checked={day.is_departure}
                          onCheckedChange={(v) => updateDay(day.id, { is_departure: v })}
                        />
                        Departure
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => addSession(day.id)}>
                      <Plus className="h-4 w-4 mr-1" />
                      Session
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => removeDay(day.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  {day.sessions.length === 0 ? (
                    <p className="text-center text-sm text-muted-foreground py-4">
                      No sessions yet. Add sessions to this day.
                    </p>
                  ) : (
                    day.sessions.map((session, sessionIndex) => (
                      <div
                        key={session.id}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border"
                      >
                        <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                        <Input
                          placeholder="Session name"
                          value={session.name}
                          onChange={(e) => updateSession(day.id, session.id, { name: e.target.value })}
                          className="w-40"
                        />
                        <Select
                          value={session.type}
                          onValueChange={(v) => updateSession(day.id, session.id, { type: v })}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Type" />
                          </SelectTrigger>
                          <SelectContent>
                            {SESSION_TYPES.map(t => (
                              <SelectItem key={t} value={t}>{t}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          type="time"
                          value={session.start_time}
                          onChange={(e) => updateSession(day.id, session.id, { start_time: e.target.value })}
                          className="w-24"
                        />
                        <span className="text-muted-foreground">to</span>
                        <Input
                          type="time"
                          value={session.end_time}
                          onChange={(e) => updateSession(day.id, session.id, { end_time: e.target.value })}
                          className="w-24"
                        />
                        <Input
                          placeholder="Facilitator"
                          value={session.facilitator}
                          onChange={(e) => updateSession(day.id, session.id, { facilitator: e.target.value })}
                          className="w-32"
                        />
                        <label className="flex items-center gap-1 text-xs">
                          <Switch
                            checked={session.is_optional}
                            onCheckedChange={(v) => updateSession(day.id, session.id, { is_optional: v })}
                          />
                          Optional
                        </label>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => removeSession(day.id, session.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
};
