import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, DollarSign, Package } from "lucide-react";
import { toast } from "sonner";
import type { RetreatAddOn } from "@/types/retreatOnboarding";

interface AddonsSectionProps {
  data: RetreatAddOn[];
  updateData: (newData: RetreatAddOn[]) => void;
}

const emptyAddon: Omit<RetreatAddOn, "id"> = {
  name: "",
  description: "",
  price: 0,
  pricing_unit: "per_person",
  pre_book_required: false,
};

export const AddonsSection = ({ data, updateData }: AddonsSectionProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<RetreatAddOn, "id">>(emptyAddon);

  const openAdd = () => {
    setEditingIndex(null);
    setForm(emptyAddon);
    setIsDialogOpen(true);
  };

  const openEdit = (index: number) => {
    setEditingIndex(index);
    const { id, ...rest } = data[index];
    setForm(rest);
    setIsDialogOpen(true);
  };

  const saveAddon = () => {
    if (!form.name) {
      toast.error("Add-on name is required");
      return;
    }

    if (editingIndex !== null) {
      const updated = [...data];
      updated[editingIndex] = { ...form, id: data[editingIndex].id };
      updateData(updated);
      toast.success("Add-on updated");
    } else {
      updateData([...data, { ...form, id: Date.now().toString() }]);
      toast.success("Add-on added");
    }
    setIsDialogOpen(false);
  };

  const deleteAddon = (index: number) => {
    updateData(data.filter((_, i) => i !== index));
    toast.success("Add-on removed");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Add-ons (Optional Revenue)</h2>
        <p className="text-muted-foreground">Offer additional services guests can purchase</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Available Add-ons</CardTitle>
            <CardDescription>Extra services beyond the base retreat package</CardDescription>
          </div>
          <Button onClick={openAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Service
          </Button>
        </CardHeader>
        <CardContent>
          {data.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No add-ons configured yet</p>
              <p className="text-sm">Create optional services to increase revenue</p>
            </div>
          ) : (
            <div className="space-y-3">
              {data.map((addon, idx) => (
                <div
                  key={addon.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-semibold">{addon.name}</h4>
                      {addon.pre_book_required && (
                        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                          Pre-book required
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{addon.description}</p>
                    <div className="flex items-center gap-1 mt-2 text-primary font-medium">
                      <DollarSign className="h-4 w-4" />
                      {addon.price} / {addon.pricing_unit === "per_person" ? "person" : "session"}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(idx)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteAddon(idx)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add-on Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingIndex !== null ? "Edit Add-on" : "Add New Add-on"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Add-on Name *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Private Yoga Session"
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe what's included..."
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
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
                <Label>Pricing Unit</Label>
                <Select
                  value={form.pricing_unit}
                  onValueChange={(v: "per_person" | "per_session") =>
                    setForm({ ...form, pricing_unit: v })
                  }
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="per_person">Per Person</SelectItem>
                    <SelectItem value="per_session">Per Session</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div>
                <Label>Pre-book Required</Label>
                <p className="text-xs text-muted-foreground">Must be booked in advance</p>
              </div>
              <Switch
                checked={form.pre_book_required}
                onCheckedChange={(checked) => setForm({ ...form, pre_book_required: checked })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveAddon}>
              {editingIndex !== null ? "Update" : "Add"} Add-on
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
