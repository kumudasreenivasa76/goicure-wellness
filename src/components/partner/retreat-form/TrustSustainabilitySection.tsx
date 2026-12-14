import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  Award, Leaf, Star, Users, Upload, X, Plus
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface TrustData {
  certifications: string[];
  certification_docs: string[];
  years_active: number;
  guests_served: number;
  average_rating: number;
  is_carbon_neutral: boolean;
  sustainability_practices: string;
  sustainability_images: string[];
}

interface Props {
  data: TrustData;
  updateData: (updates: Partial<TrustData>) => void;
}

export const TrustSustainabilitySection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState<string | null>(null);
  const [newCert, setNewCert] = useState("");
  const certDocsRef = useRef<HTMLInputElement>(null);
  const sustainRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (files: FileList | null, field: 'certification_docs' | 'sustainability_images') => {
    if (!files) return;
    setUploading(field);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const fileName = `trust/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${file.name.split('.').pop()}`;
        const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
        urls.push(urlData.publicUrl);
      }
      updateData({ [field]: [...(data[field] || []), ...urls] });
      toast.success("Uploaded successfully");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(null);
    }
  };

  const removeUpload = (field: 'certification_docs' | 'sustainability_images', index: number) => {
    updateData({ [field]: (data[field] || []).filter((_, i) => i !== index) });
  };

  const addCertification = () => {
    if (!newCert.trim()) return;
    updateData({ certifications: [...(data.certifications || []), newCert.trim()] });
    setNewCert("");
  };

  const removeCertification = (index: number) => {
    updateData({ certifications: (data.certifications || []).filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      {/* Certifications & Credentials */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Award className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">12. Trust & Credentials</CardTitle>
              <CardDescription>Build trust with certifications and track record</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-3">
            <Label>Certifications</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Yoga Alliance RYT-500"
                value={newCert}
                onChange={(e) => setNewCert(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCertification())}
              />
              <Button type="button" onClick={addCertification}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.certifications?.map((cert, i) => (
                <Badge key={i} variant="secondary" className="gap-1 py-2">
                  <Award className="h-3 w-3" />
                  {cert}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeCertification(i)} />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Certification Documents (Upload)</Label>
            <input
              ref={certDocsRef}
              type="file"
              accept="image/*,.pdf"
              multiple
              className="hidden"
              onChange={(e) => handleUpload(e.target.files, 'certification_docs')}
            />
            <div className="flex flex-wrap gap-3">
              {data.certification_docs?.map((doc, i) => (
                <div key={doc} className="relative w-24 h-24 rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
                  {doc.endsWith('.pdf') ? (
                    <span className="text-xs text-center p-2">PDF</span>
                  ) : (
                    <img src={doc} alt="" className="w-full h-full object-cover" />
                  )}
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-1 right-1 h-5 w-5"
                    onClick={() => removeUpload('certification_docs', i)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => certDocsRef.current?.click()}
                className="w-24 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
                disabled={uploading === 'certification_docs'}
              >
                {uploading === 'certification_docs' ? (
                  <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="text-xs">Upload</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Years Active
              </Label>
              <Input
                type="number"
                min={0}
                value={data.years_active || ""}
                onChange={(e) => updateData({ years_active: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label>Guests Served</Label>
              <Input
                type="number"
                min={0}
                value={data.guests_served || ""}
                onChange={(e) => updateData({ guests_served: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-500" />
                Average Rating
              </Label>
              <Input
                type="number"
                min={0}
                max={5}
                step={0.1}
                value={data.average_rating || ""}
                onChange={(e) => updateData({ average_rating: parseFloat(e.target.value) || 0 })}
                placeholder="0-5"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sustainability */}
      <Card className="border-2 border-green-500/20">
        <CardHeader className="bg-gradient-to-r from-green-500/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/10">
              <Leaf className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <CardTitle className="text-lg">Sustainability & Impact</CardTitle>
              <CardDescription>Show your eco-friendly practices</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center gap-4 p-4 rounded-lg border bg-green-500/5">
            <Switch
              checked={data.is_carbon_neutral || false}
              onCheckedChange={(v) => updateData({ is_carbon_neutral: v })}
            />
            <div>
              <p className="font-medium">Carbon Neutral</p>
              <p className="text-sm text-muted-foreground">This retreat is carbon neutral certified</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Sustainability Practices</Label>
            <Textarea
              placeholder="Describe your eco-friendly practices (solar power, composting, local sourcing, etc.)..."
              value={data.sustainability_practices || ""}
              onChange={(e) => updateData({ sustainability_practices: e.target.value })}
              rows={4}
            />
          </div>

          <div className="space-y-3">
            <Label>Sustainability Images (Optional)</Label>
            <input
              ref={sustainRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleUpload(e.target.files, 'sustainability_images')}
            />
            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {data.sustainability_images?.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative w-32 h-24 rounded-lg overflow-hidden border"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-6 w-6"
                      onClick={() => removeUpload('sustainability_images', i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
              <motion.button
                type="button"
                onClick={() => sustainRef.current?.click()}
                whileHover={{ scale: 1.02 }}
                className="w-32 h-24 rounded-lg border-2 border-dashed border-green-500/30 flex flex-col items-center justify-center gap-1 hover:border-green-500/50 transition-colors"
                disabled={uploading === 'sustainability_images'}
              >
                {uploading === 'sustainability_images' ? (
                  <div className="animate-spin h-6 w-6 border-2 border-green-500 border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-6 w-6 text-green-500/50" />
                    <span className="text-xs text-muted-foreground">Add</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
