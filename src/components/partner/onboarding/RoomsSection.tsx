import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Upload, X, Bed, Users, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { uploadRetreatImage, uploadErrorMessage } from "@/lib/retreatImages";
import type { RetreatRoom } from "@/types/retreatOnboarding";
import {
  ROOM_CATEGORIES,
  OCCUPANCY_TYPES,
  BED_TYPES,
  BATHROOM_TYPES,
  VIEW_TYPES,
  ROOM_AMENITIES,
} from "@/types/retreatOnboarding";

interface RoomsSectionProps {
  data: RetreatRoom[];
  updateData: (newData: RetreatRoom[]) => void;
}

const emptyRoom: Omit<RetreatRoom, "id"> = {
  room_name: "",
  room_category: "",
  occupancy: "",
  bed_type: "",
  bathroom_type: "",
  view: "",
  in_room_amenities: [],
  pricing_type: "per_person",
  price: 0,
  inventory_count: 1,
  photos: [],
};

export const RoomsSection = ({ data, updateData }: RoomsSectionProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<RetreatRoom, "id">>(emptyRoom);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openAdd = () => {
    setEditingIndex(null);
    setForm(emptyRoom);
    setIsDialogOpen(true);
  };

  const openEdit = (index: number) => {
    setEditingIndex(index);
    const { id, ...rest } = data[index];
    setForm(rest);
    setIsDialogOpen(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const uploadedUrls: string[] = [];

    try {
      for (const file of Array.from(files)) {
        const urlData = { publicUrl: await uploadRetreatImage(file, "rooms") };

        uploadedUrls.push(urlData.publicUrl);
      }

      setForm({ ...form, photos: [...form.photos, ...uploadedUrls] });
      toast.success(`${uploadedUrls.length} photo(s) uploaded`);
    } catch (error) {
      toast.error(uploadErrorMessage(error));
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    setForm({ ...form, photos: form.photos.filter((_, i) => i !== index) });
  };

  const toggleAmenity = (amenity: string) => {
    if (form.in_room_amenities.includes(amenity)) {
      setForm({ ...form, in_room_amenities: form.in_room_amenities.filter((a) => a !== amenity) });
    } else {
      setForm({ ...form, in_room_amenities: [...form.in_room_amenities, amenity] });
    }
  };

  const saveRoom = () => {
    if (!form.room_name || !form.room_category) {
      toast.error("Room name and category are required");
      return;
    }

    if (editingIndex !== null) {
      const updated = [...data];
      updated[editingIndex] = { ...form, id: data[editingIndex].id };
      updateData(updated);
      toast.success("Room updated");
    } else {
      updateData([...data, { ...form, id: Date.now().toString() }]);
      toast.success("Room added");
    }
    setIsDialogOpen(false);
  };

  const deleteRoom = (index: number) => {
    updateData(data.filter((_, i) => i !== index));
    toast.success("Room removed");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Rooms & Pricing</h2>
        <p className="text-muted-foreground">Configure your room types and pricing</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Room Types</CardTitle>
            <CardDescription>Add the different room options available</CardDescription>
          </div>
          <Button onClick={openAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Room
          </Button>
        </CardHeader>
        <CardContent>
          {data.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Bed className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No rooms added yet</p>
              <p className="text-sm">Add your room types and pricing</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.map((room, idx) => (
                <div key={room.id} className="border rounded-lg overflow-hidden">
                  {room.photos.length > 0 && (
                    <div className="aspect-video">
                      <img src={room.photos[0]} alt={room.room_name} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{room.room_name}</h4>
                        <p className="text-sm text-muted-foreground">{room.room_category}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(idx)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteRoom(idx)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" /> {room.occupancy}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bed className="h-4 w-4" /> {room.bed_type}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" /> ${room.price} / {room.pricing_type === "per_person" ? "person" : "room"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {room.inventory_count} room(s) available
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Room Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingIndex !== null ? "Edit Room" : "Add Room"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Room Name *</Label>
                <Input
                  value={form.room_name}
                  onChange={(e) => setForm({ ...form, room_name: e.target.value })}
                  placeholder="e.g., Deluxe Ocean View"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Room Category *</Label>
                <Select value={form.room_category} onValueChange={(v) => setForm({ ...form, room_category: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROOM_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label>Occupancy</Label>
                <Select value={form.occupancy} onValueChange={(v) => setForm({ ...form, occupancy: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {OCCUPANCY_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Bed Type</Label>
                <Select value={form.bed_type} onValueChange={(v) => setForm({ ...form, bed_type: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {BED_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Bathroom</Label>
                <Select value={form.bathroom_type} onValueChange={(v) => setForm({ ...form, bathroom_type: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {BATHROOM_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>View</Label>
                <Select value={form.view} onValueChange={(v) => setForm({ ...form, view: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {VIEW_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="mb-3 block">In-Room Amenities</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {ROOM_AMENITIES.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2">
                    <Checkbox
                      checked={form.in_room_amenities.includes(amenity)}
                      onCheckedChange={() => toggleAmenity(amenity)}
                    />
                    <Label className="font-normal text-sm cursor-pointer">{amenity}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Pricing Type</Label>
                <Select
                  value={form.pricing_type}
                  onValueChange={(v: "per_person" | "per_room") => setForm({ ...form, pricing_type: v })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="per_person">Per Person</SelectItem>
                    <SelectItem value="per_room">Per Room</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Price (USD)</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Inventory Count</Label>
                <Input
                  type="number"
                  min={1}
                  value={form.inventory_count}
                  onChange={(e) => setForm({ ...form, inventory_count: parseInt(e.target.value) || 1 })}
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label className="mb-2 block">Room Photos (2-8 recommended)</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handlePhotoUpload}
              />
              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="gap-2"
              >
                <Upload className="h-4 w-4" />
                {uploading ? "Uploading..." : "Add Photos"}
              </Button>
              {form.photos.length > 0 && (
                <div className="grid grid-cols-4 gap-2 mt-3">
                  {form.photos.map((photo, idx) => (
                    <div key={idx} className="relative group aspect-video rounded overflow-hidden border">
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                      <button
                        onClick={() => removePhoto(idx)}
                        className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={saveRoom}>{editingIndex !== null ? "Update" : "Add"} Room</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
