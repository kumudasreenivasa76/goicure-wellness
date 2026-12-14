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
  MapPin, Plane, Car, Wifi, Plus, X, Upload
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const TRANSFER_OPTIONS = [
  { value: "included", label: "Included" },
  { value: "paid", label: "Paid" },
  { value: "not_available", label: "Not Available" }
];

const WIFI_OPTIONS = ["Excellent", "Good", "Basic", "Limited", "None"];

interface LocationData {
  venue_name: string;
  full_address: string;
  environment_tags: string[];
  nearby_activities: string[];
  nearby_attractions: string[];
  location_images: string[];
  nearest_airport: string;
  airport_transfer: string;
  transfer_info: string;
  local_transport: string[];
  wifi_availability: string;
}

interface Props {
  data: LocationData;
  updateData: (updates: Partial<LocationData>) => void;
}

export const LocationTravelSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState(false);
  const [newActivity, setNewActivity] = useState("");
  const [newAttraction, setNewAttraction] = useState("");
  const [newTransport, setNewTransport] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (files: FileList | null) => {
    if (!files) return;
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const fileName = `location/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${file.name.split('.').pop()}`;
        const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
        urls.push(urlData.publicUrl);
      }
      updateData({ location_images: [...(data.location_images || []), ...urls] });
      toast.success("Photos uploaded");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    updateData({ location_images: (data.location_images || []).filter((_, i) => i !== index) });
  };

  const addItem = (field: 'nearby_activities' | 'nearby_attractions' | 'local_transport', value: string, setter: (v: string) => void) => {
    if (!value.trim()) return;
    updateData({ [field]: [...(data[field] || []), value.trim()] });
    setter("");
  };

  const removeItem = (field: 'nearby_activities' | 'nearby_attractions' | 'local_transport', index: number) => {
    updateData({ [field]: (data[field] || []).filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      {/* Location */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">9. Location</CardTitle>
              <CardDescription>Where is your retreat located?</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Venue Name *</Label>
              <Input
                placeholder="e.g., Serenity Wellness Center"
                value={data.venue_name || ""}
                onChange={(e) => updateData({ venue_name: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Full Address *</Label>
            <Textarea
              placeholder="Street, City, State, Country, Postal Code"
              value={data.full_address || ""}
              onChange={(e) => updateData({ full_address: e.target.value })}
              rows={2}
            />
          </div>

          <div className="space-y-3">
            <Label>Nearby Activities</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Hiking, River Rafting"
                value={newActivity}
                onChange={(e) => setNewActivity(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('nearby_activities', newActivity, setNewActivity))}
              />
              <Button type="button" onClick={() => addItem('nearby_activities', newActivity, setNewActivity)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.nearby_activities?.map((item, i) => (
                <Badge key={i} variant="secondary" className="gap-1">
                  {item}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeItem('nearby_activities', i)} />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Nearby Attractions</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Temples, Waterfalls"
                value={newAttraction}
                onChange={(e) => setNewAttraction(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('nearby_attractions', newAttraction, setNewAttraction))}
              />
              <Button type="button" onClick={() => addItem('nearby_attractions', newAttraction, setNewAttraction)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.nearby_attractions?.map((item, i) => (
                <Badge key={i} variant="secondary" className="gap-1">
                  {item}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeItem('nearby_attractions', i)} />
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Location Images * <span className="text-muted-foreground font-normal">(Min 3 required)</span></Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files)}
            />
            <div className="grid grid-cols-4 gap-3">
              <AnimatePresence>
                {data.location_images?.map((photo, i) => (
                  <motion.div
                    key={photo}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative aspect-square rounded-lg overflow-hidden border"
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-6 w-6"
                      onClick={() => removePhoto(i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
              <motion.button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-colors"
                disabled={uploading}
              >
                {uploading ? (
                  <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-6 w-6 text-muted-foreground" />
                    <span className="text-xs">Add</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Travel Logistics */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Plane className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Travel Logistics</CardTitle>
              <CardDescription>How to get to your retreat</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nearest Airport</Label>
              <Input
                placeholder="e.g., Dehradun Airport (DED)"
                value={data.nearest_airport || ""}
                onChange={(e) => updateData({ nearest_airport: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Airport Transfer</Label>
              <Select value={data.airport_transfer || ""} onValueChange={(v) => updateData({ airport_transfer: v })}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {TRANSFER_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Transfer Information</Label>
            <Textarea
              placeholder="Details about airport transfer..."
              value={data.transfer_info || ""}
              onChange={(e) => updateData({ transfer_info: e.target.value })}
              rows={2}
            />
          </div>

          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Car className="h-4 w-4" />
              Local Transport Options
            </Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Taxi, Rickshaw"
                value={newTransport}
                onChange={(e) => setNewTransport(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('local_transport', newTransport, setNewTransport))}
              />
              <Button type="button" onClick={() => addItem('local_transport', newTransport, setNewTransport)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.local_transport?.map((item, i) => (
                <Badge key={i} variant="secondary" className="gap-1">
                  {item}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeItem('local_transport', i)} />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Wifi className="h-4 w-4" />
              Wi-Fi Availability
            </Label>
            <Select value={data.wifi_availability || ""} onValueChange={(v) => updateData({ wifi_availability: v })}>
              <SelectTrigger className="w-48"><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                {WIFI_OPTIONS.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
