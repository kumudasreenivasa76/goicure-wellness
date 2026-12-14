import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Bed, Plus, X, Upload, DollarSign
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const ROOM_CATEGORIES = ["Private", "Shared", "Suite", "Cabin", "Villa", "Dorm", "Glamping"];
const OCCUPANCY_TYPES = ["Single", "Double", "Triple", "Quad"];
const BED_TYPES = ["Twin", "Queen", "King", "Bunk"];
const BATHROOM_TYPES = ["Ensuite", "Shared"];
const VIEW_TYPES = ["Forest", "Garden", "Mountain", "Ocean", "Pool", "None"];
const ROOM_AMENITIES = ["AC", "Heating", "Balcony", "Desk", "Wardrobe", "Safe", "Mini Fridge"];

interface Room {
  id: string;
  name: string;
  category: string;
  occupancy: string;
  bed_type: string;
  bathroom: string;
  view: string;
  amenities: string[];
  pricing_type: "per_person" | "per_room";
  price: number;
  inventory: number;
  photos: string[];
}

interface Props {
  data: Room[];
  updateData: (rooms: Room[]) => void;
}

export const RoomsPricingSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const addRoom = () => {
    const newRoom: Room = {
      id: Date.now().toString(),
      name: "",
      category: "",
      occupancy: "",
      bed_type: "",
      bathroom: "",
      view: "",
      amenities: [],
      pricing_type: "per_person",
      price: 0,
      inventory: 1,
      photos: []
    };
    updateData([...(data || []), newRoom]);
  };

  const updateRoom = (id: string, updates: Partial<Room>) => {
    updateData((data || []).map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const removeRoom = (id: string) => {
    updateData((data || []).filter(r => r.id !== id));
  };

  const handlePhotoUpload = async (roomId: string, files: FileList | null) => {
    if (!files) return;
    setUploading(roomId);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const fileName = `rooms/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${file.name.split('.').pop()}`;
        const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
        urls.push(urlData.publicUrl);
      }
      const room = data?.find(r => r.id === roomId);
      if (room) {
        updateRoom(roomId, { photos: [...(room.photos || []), ...urls] });
      }
      toast.success("Photos uploaded");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(null);
    }
  };

  const removePhoto = (roomId: string, photoIndex: number) => {
    const room = data?.find(r => r.id === roomId);
    if (room) {
      updateRoom(roomId, { photos: room.photos.filter((_, i) => i !== photoIndex) });
    }
  };

  const toggleAmenity = (roomId: string, amenity: string) => {
    const room = data?.find(r => r.id === roomId);
    if (!room) return;
    const current = room.amenities || [];
    updateRoom(roomId, {
      amenities: current.includes(amenity)
        ? current.filter(a => a !== amenity)
        : [...current, amenity]
    });
  };

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Bed className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">7. Rooms & Pricing</CardTitle>
              <CardDescription>Configure your room types and pricing</CardDescription>
            </div>
          </div>
          <Badge variant="outline">{data?.length || 0} room types</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <Button onClick={addRoom} variant="outline" className="w-full gap-2">
          <Plus className="h-4 w-4" />
          Add Room Type
        </Button>

        <AnimatePresence>
          {data?.map((room) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="border rounded-xl p-6 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{room.name || "New Room"}</h4>
                <Button size="icon" variant="ghost" onClick={() => removeRoom(room.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Room Info */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Room Name *</Label>
                  <Input
                    placeholder="e.g., Garden View Suite"
                    value={room.name}
                    onChange={(e) => updateRoom(room.id, { name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select value={room.category} onValueChange={(v) => updateRoom(room.id, { category: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {ROOM_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Occupancy</Label>
                  <Select value={room.occupancy} onValueChange={(v) => updateRoom(room.id, { occupancy: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {OCCUPANCY_TYPES.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Bed Type</Label>
                  <Select value={room.bed_type} onValueChange={(v) => updateRoom(room.id, { bed_type: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {BED_TYPES.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Bathroom</Label>
                  <Select value={room.bathroom} onValueChange={(v) => updateRoom(room.id, { bathroom: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {BATHROOM_TYPES.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>View</Label>
                  <Select value={room.view} onValueChange={(v) => updateRoom(room.id, { view: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {VIEW_TYPES.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Amenities */}
              <div className="space-y-2">
                <Label>In-Room Amenities</Label>
                <div className="flex flex-wrap gap-2">
                  {ROOM_AMENITIES.map(a => (
                    <Badge
                      key={a}
                      variant={room.amenities?.includes(a) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleAmenity(room.id, a)}
                    >
                      {a}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Pricing Type</Label>
                  <Select
                    value={room.pricing_type}
                    onValueChange={(v: "per_person" | "per_room") => updateRoom(room.id, { pricing_type: v })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="per_person">Per Person</SelectItem>
                      <SelectItem value="per_room">Per Room</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    Price
                  </Label>
                  <Input
                    type="number"
                    min={0}
                    value={room.price}
                    onChange={(e) => updateRoom(room.id, { price: parseFloat(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Inventory Count</Label>
                  <Input
                    type="number"
                    min={1}
                    value={room.inventory}
                    onChange={(e) => updateRoom(room.id, { inventory: parseInt(e.target.value) || 1 })}
                  />
                </div>
              </div>

              {/* Photos */}
              <div className="space-y-3">
                <Label>Room Photos * <span className="text-muted-foreground font-normal">(2-8 required)</span></Label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  ref={el => fileInputRefs.current[room.id] = el}
                  onChange={(e) => handlePhotoUpload(room.id, e.target.files)}
                />
                <div className="flex flex-wrap gap-3">
                  {room.photos?.map((photo, i) => (
                    <div key={photo} className="relative w-24 h-24 rounded-lg overflow-hidden border">
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                      <Button
                        size="icon"
                        variant="destructive"
                        className="absolute top-1 right-1 h-5 w-5"
                        onClick={() => removePhoto(room.id, i)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {(room.photos?.length || 0) < 8 && (
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[room.id]?.click()}
                      className="w-24 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
                      disabled={uploading === room.id}
                    >
                      {uploading === room.id ? (
                        <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full" />
                      ) : (
                        <>
                          <Upload className="h-5 w-5 text-muted-foreground" />
                          <span className="text-xs">Add</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {(!data || data.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <Bed className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No rooms added yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
