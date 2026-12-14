import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Pencil, Trash2, Upload, X, User } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { TeamMember } from "@/types/retreatOnboarding";
import { TEAM_ROLES, EXPERIENCE_LEVELS, PROGRAM_MODALITIES } from "@/types/retreatOnboarding";
import { uploadRetreatImage, uploadErrorMessage } from "@/lib/retreatImages";

interface TeamSectionProps {
  data: TeamMember[];
  updateData: (newData: TeamMember[]) => void;
}

const emptyMember: Omit<TeamMember, "id"> = {
  full_name: "",
  role: "",
  profile_photo: "",
  short_bio: "",
  full_bio: "",
  credentials: [],
  specialties: [],
  years_experience: "",
};

export const TeamSection = ({ data, updateData }: TeamSectionProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<TeamMember, "id">>(emptyMember);
  const [newCredential, setNewCredential] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openAdd = () => {
    setEditingIndex(null);
    setForm(emptyMember);
    setIsDialogOpen(true);
  };

  const openEdit = (index: number) => {
    setEditingIndex(index);
    const { id, ...rest } = data[index];
    setForm(rest);
    setIsDialogOpen(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const publicUrl = await uploadRetreatImage(file, "team");

      setForm({ ...form, profile_photo: publicUrl });
      toast.success("Photo uploaded");
    } catch (error) {
      toast.error(uploadErrorMessage(error));
    } finally {
      setUploading(false);
    }
  };

  const addCredential = () => {
    if (newCredential.trim() && !form.credentials.includes(newCredential.trim())) {
      setForm({ ...form, credentials: [...form.credentials, newCredential.trim()] });
      setNewCredential("");
    }
  };

  const removeCredential = (index: number) => {
    setForm({ ...form, credentials: form.credentials.filter((_, i) => i !== index) });
  };

  const toggleSpecialty = (specialty: string) => {
    if (form.specialties.includes(specialty)) {
      setForm({ ...form, specialties: form.specialties.filter((s) => s !== specialty) });
    } else {
      setForm({ ...form, specialties: [...form.specialties, specialty] });
    }
  };

  const saveMember = () => {
    if (!form.full_name || !form.role) {
      toast.error("Name and role are required");
      return;
    }

    if (editingIndex !== null) {
      const updated = [...data];
      updated[editingIndex] = { ...form, id: data[editingIndex].id };
      updateData(updated);
      toast.success("Team member updated");
    } else {
      updateData([...data, { ...form, id: Date.now().toString() }]);
      toast.success("Team member added");
    }
    setIsDialogOpen(false);
  };

  const deleteMember = (index: number) => {
    updateData(data.filter((_, i) => i !== index));
    toast.success("Team member removed");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Team & Facilitators</h2>
        <p className="text-muted-foreground">Introduce your retreat leaders and instructors</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Team Members</CardTitle>
            <CardDescription>Add your retreat facilitators and staff</CardDescription>
          </div>
          <Button onClick={openAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Member
          </Button>
        </CardHeader>
        <CardContent>
          {data.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No team members added yet</p>
              <p className="text-sm">Add your retreat leaders and instructors</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.map((member, idx) => (
                <div key={member.id} className="flex gap-4 p-4 border rounded-lg">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={member.profile_photo} />
                    <AvatarFallback>{member.full_name.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{member.full_name}</h4>
                        <p className="text-sm text-primary">{member.role}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(idx)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteMember(idx)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{member.short_bio}</p>
                    {member.specialties.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {member.specialties.slice(0, 3).map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                        ))}
                        {member.specialties.length > 3 && (
                          <Badge variant="outline" className="text-xs">+{member.specialties.length - 3}</Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Team Member Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingIndex !== null ? "Edit Team Member" : "Add Team Member"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Photo Upload */}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={form.profile_photo} />
                <AvatarFallback><User className="h-8 w-8" /></AvatarFallback>
              </Avatar>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {uploading ? "Uploading..." : "Upload Photo"}
                </Button>
                <p className="text-xs text-muted-foreground mt-1">1:1 ratio recommended</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Full Name *</Label>
                <Input
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Role *</Label>
                <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {TEAM_ROLES.map((role) => (
                      <SelectItem key={role} value={role}>{role}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Short Bio (250 chars)</Label>
              <Textarea
                value={form.short_bio}
                onChange={(e) => setForm({ ...form, short_bio: e.target.value.slice(0, 250) })}
                placeholder="Brief introduction..."
                className="mt-1.5"
                maxLength={250}
              />
              <p className="text-xs text-muted-foreground mt-1">{form.short_bio.length}/250</p>
            </div>

            <div>
              <Label>Full Bio (Optional)</Label>
              <Textarea
                value={form.full_bio}
                onChange={(e) => setForm({ ...form, full_bio: e.target.value })}
                placeholder="Detailed background and experience..."
                className="mt-1.5 min-h-[100px]"
              />
            </div>

            <div>
              <Label>Years of Experience</Label>
              <Select value={form.years_experience} onValueChange={(v) => setForm({ ...form, years_experience: v })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  {EXPERIENCE_LEVELS.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2 block">Credentials</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={newCredential}
                  onChange={(e) => setNewCredential(e.target.value)}
                  placeholder="e.g., RYT-500"
                  onKeyPress={(e) => e.key === "Enter" && addCredential()}
                />
                <Button variant="outline" size="icon" onClick={addCredential}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {form.credentials.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.credentials.map((cred, idx) => (
                    <Badge key={idx} variant="secondary" className="gap-1">
                      {cred}
                      <button onClick={() => removeCredential(idx)}><X className="h-3 w-3" /></button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div>
              <Label className="mb-2 block">Specialties</Label>
              <div className="grid grid-cols-2 gap-2">
                {PROGRAM_MODALITIES.map((specialty) => (
                  <div key={specialty} className="flex items-center gap-2">
                    <Checkbox
                      checked={form.specialties.includes(specialty)}
                      onCheckedChange={() => toggleSpecialty(specialty)}
                    />
                    <Label className="font-normal text-sm cursor-pointer">{specialty}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={saveMember}>{editingIndex !== null ? "Update" : "Add"} Member</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
