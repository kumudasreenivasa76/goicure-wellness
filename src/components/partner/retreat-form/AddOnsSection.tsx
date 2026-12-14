import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Package, Plus, X, Upload, DollarSign
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  charged_per: "person" | "session";
  pre_booking_required: boolean;
  image?: string;
}

interface Props {
  data: AddOn[];
  updateData: (addons: AddOn[]) => void;
}

export const AddOnsSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const addAddOn = () => {
    const newAddOn: AddOn = {
      id: Date.now().toString(),
      name: "",
      description: "",
      price: 0,
      charged_per: "person",
      pre_booking_required: false
    };
    updateData([...(data || []), newAddOn]);
  };

  const updateAddOn = (id: string, updates: Partial<AddOn>) => {
    updateData((data || []).map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const removeAddOn = (id: string) => {
    updateData((data || []).filter(a => a.id !== id));
  };

  const handleImageUpload = async (addonId: string, file: File) => {
    setUploading(addonId);
    try {
      const fileName = `addons/${Date.now()}.${file.name.split('.').pop()}`;
      const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
      if (error) throw error;
      const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
      updateAddOn(addonId, { image: urlData.publicUrl });
      toast.success("Image uploaded");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(null);
    }
  };

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">11. Add-Ons (Optional)</CardTitle>
              <CardDescription>Extra services guests can book</CardDescription>
            </div>
          </div>
          <Badge variant="outline">{data?.length || 0} add-ons</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <Button onClick={addAddOn} variant="outline" className="w-full gap-2">
          <Plus className="h-4 w-4" />
          Add Service
        </Button>

        <AnimatePresence>
          {data?.map((addon) => (
            <motion.div
              key={addon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="border rounded-xl p-6 space-y-4"
            >
              <div className="flex items-start gap-6">
                {/* Image */}
                <div className="flex-shrink-0">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={el => fileInputRefs.current[addon.id] = el}
                    onChange={(e) => e.target.files?.[0] && handleImageUpload(addon.id, e.target.files[0])}
                  />
                  {addon.image ? (
                    <div className="relative">
                      <img
                        src={addon.image}
                        alt={addon.name}
                        className="w-24 h-24 rounded-lg object-cover border"
                      />
                      <Button
                        size="icon"
                        variant="destructive"
                        className="absolute -top-1 -right-1 h-6 w-6"
                        onClick={() => updateAddOn(addon.id, { image: undefined })}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[addon.id]?.click()}
                      className="w-24 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center hover:border-primary/50 transition-colors"
                    >
                      {uploading === addon.id ? (
                        <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                      ) : (
                        <Upload className="h-6 w-6 text-muted-foreground" />
                      )}
                    </button>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <Label>Add-on Name *</Label>
                      <Input
                        placeholder="e.g., Private Yoga Session"
                        value={addon.name}
                        onChange={(e) => updateAddOn(addon.id, { name: e.target.value })}
                      />
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="ml-4"
                      onClick={() => removeAddOn(addon.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe this add-on..."
                      value={addon.description}
                      onChange={(e) => updateAddOn(addon.id, { description: e.target.value })}
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        Price
                      </Label>
                      <Input
                        type="number"
                        min={0}
                        value={addon.price}
                        onChange={(e) => updateAddOn(addon.id, { price: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Charged Per</Label>
                      <Select
                        value={addon.charged_per}
                        onValueChange={(v: "person" | "session") => updateAddOn(addon.id, { charged_per: v })}
                      >
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="person">Per Person</SelectItem>
                          <SelectItem value="session">Per Session</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2 flex flex-col justify-end">
                      <label className="flex items-center gap-2 text-sm">
                        <Switch
                          checked={addon.pre_booking_required}
                          onCheckedChange={(v) => updateAddOn(addon.id, { pre_booking_required: v })}
                        />
                        Pre-booking Required
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {(!data || data.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No add-ons yet. These are optional.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
