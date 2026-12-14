import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  Users, Plus, X, Upload, User, Award, Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const ROLES = [
  "Founder", "Lead Instructor", "Yoga Teacher", "Meditation Guide",
  "Breathwork Facilitator", "Wellness Coach", "Ayurvedic Doctor", "Guest Teacher"
];

const SPECIALTIES = [
  "Hatha Yoga", "Vinyasa", "Ashtanga", "Yin Yoga", "Restorative",
  "Meditation", "Breathwork", "Sound Healing", "Ayurveda", "Nutrition"
];

const EXPERIENCE_LEVELS = ["1-3 years", "3-5 years", "5-10 years", "10+ years"];

interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  short_bio: string;
  full_bio: string;
  credentials: string;
  specialties: string[];
  experience: string;
  action_photos: string[];
}

interface Props {
  data: TeamMember[];
  updateData: (updates: TeamMember[]) => void;
}

export const TeamSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const addMember = () => {
    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: "",
      role: "",
      photo: "",
      short_bio: "",
      full_bio: "",
      credentials: "",
      specialties: [],
      experience: "",
      action_photos: []
    };
    updateData([...(data || []), newMember]);
  };

  const updateMember = (id: string, updates: Partial<TeamMember>) => {
    updateData((data || []).map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const removeMember = (id: string) => {
    updateData((data || []).filter(m => m.id !== id));
  };

  const handlePhotoUpload = async (memberId: string, file: File) => {
    setUploading(memberId);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `team/${Date.now()}.${fileExt}`;
      const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
      if (error) throw error;
      const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
      updateMember(memberId, { photo: urlData.publicUrl });
      toast.success("Photo uploaded");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(null);
    }
  };

  const toggleSpecialty = (memberId: string, specialty: string) => {
    const member = data?.find(m => m.id === memberId);
    if (!member) return;
    const current = member.specialties || [];
    const updated = current.includes(specialty)
      ? current.filter(s => s !== specialty)
      : [...current, specialty];
    updateMember(memberId, { specialties: updated });
  };

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">5. Team & Facilitators</CardTitle>
              <CardDescription>Add your retreat team members</CardDescription>
            </div>
          </div>
          <Badge variant="outline">{data?.length || 0} members</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <Button onClick={addMember} variant="outline" className="w-full gap-2">
          <Plus className="h-4 w-4" />
          Add Team Member
        </Button>

        <AnimatePresence>
          {data?.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="border rounded-xl p-6 space-y-4"
            >
              <div className="flex items-start gap-6">
                {/* Photo */}
                <div className="flex-shrink-0">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={el => fileInputRefs.current[member.id] = el}
                    onChange={(e) => e.target.files?.[0] && handlePhotoUpload(member.id, e.target.files[0])}
                  />
                  {member.photo ? (
                    <div className="relative">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
                      />
                      <Button
                        size="icon"
                        variant="destructive"
                        className="absolute -top-1 -right-1 h-6 w-6"
                        onClick={() => updateMember(member.id, { photo: "" })}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[member.id]?.click()}
                      className="w-24 h-24 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center hover:border-primary/50 transition-colors"
                    >
                      {uploading === member.id ? (
                        <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                      ) : (
                        <Upload className="h-6 w-6 text-muted-foreground" />
                      )}
                    </button>
                  )}
                  <p className="text-xs text-center mt-2 text-muted-foreground">1:1 Photo *</p>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="grid grid-cols-2 gap-4 flex-1">
                      <div className="space-y-2">
                        <Label>Full Name *</Label>
                        <Input
                          placeholder="Enter name"
                          value={member.name}
                          onChange={(e) => updateMember(member.id, { name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Role *</Label>
                        <Select
                          value={member.role}
                          onValueChange={(v) => updateMember(member.id, { role: v })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLES.map(r => (
                              <SelectItem key={r} value={r}>{r}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="ml-4"
                      onClick={() => removeMember(member.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label>Short Bio * <span className="text-xs text-muted-foreground">(250 chars max)</span></Label>
                    <Textarea
                      placeholder="Brief introduction..."
                      value={member.short_bio}
                      onChange={(e) => updateMember(member.id, { short_bio: e.target.value.slice(0, 250) })}
                      rows={2}
                    />
                    <p className="text-xs text-right text-muted-foreground">{member.short_bio?.length || 0}/250</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Full Bio (Optional)</Label>
                    <Textarea
                      placeholder="Detailed biography..."
                      value={member.full_bio}
                      onChange={(e) => updateMember(member.id, { full_bio: e.target.value })}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Credentials / Certifications</Label>
                      <Input
                        placeholder="RYT-500, etc."
                        value={member.credentials}
                        onChange={(e) => updateMember(member.id, { credentials: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Years of Experience</Label>
                      <Select
                        value={member.experience}
                        onValueChange={(v) => updateMember(member.id, { experience: v })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {EXPERIENCE_LEVELS.map(e => (
                            <SelectItem key={e} value={e}>{e}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Specialties</Label>
                    <div className="flex flex-wrap gap-2">
                      {SPECIALTIES.map(s => (
                        <Badge
                          key={s}
                          variant={member.specialties?.includes(s) ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => toggleSpecialty(member.id, s)}
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {(!data || data.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No team members added yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
