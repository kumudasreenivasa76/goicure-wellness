import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X, MapPin, Plane, Car, Wifi } from "lucide-react";
import type { RetreatLocation } from "@/types/retreatOnboarding";
import { ENVIRONMENTS } from "@/types/retreatOnboarding";

interface LocationSectionProps {
  data: RetreatLocation;
  updateData: (updates: Partial<RetreatLocation>) => void;
}

export const LocationSection = ({ data, updateData }: LocationSectionProps) => {
  const [newActivity, setNewActivity] = useState("");
  const [newAttraction, setNewAttraction] = useState("");
  const [newTransport, setNewTransport] = useState("");

  const toggleEnvironment = (env: string) => {
    if (data.environment_tags.includes(env)) {
      updateData({ environment_tags: data.environment_tags.filter((e) => e !== env) });
    } else {
      updateData({ environment_tags: [...data.environment_tags, env] });
    }
  };

  const addItem = (
    field: "nearby_activities" | "nearby_attractions" | "local_transport_options",
    value: string,
    setter: (v: string) => void
  ) => {
    if (value.trim() && !data[field].includes(value.trim())) {
      updateData({ [field]: [...data[field], value.trim()] });
      setter("");
    }
  };

  const removeItem = (
    field: "nearby_activities" | "nearby_attractions" | "local_transport_options",
    index: number
  ) => {
    updateData({ [field]: data[field].filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Location & Travel</h2>
        <p className="text-muted-foreground">Help guests find and reach your retreat</p>
      </div>

      {/* Location Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Location Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Venue Name *</Label>
              <Input
                value={data.venue_name}
                onChange={(e) => updateData({ venue_name: e.target.value })}
                placeholder="e.g., Shanti Wellness Resort"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Google Maps Link</Label>
              <Input
                value={data.full_address}
                onChange={(e) => updateData({ full_address: e.target.value })}
                placeholder="Paste Google Maps link or full address"
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label className="mb-3 block">Environment</Label>
            <div className="flex flex-wrap gap-2">
              {ENVIRONMENTS.map((env) => (
                <Badge
                  key={env}
                  variant={data.environment_tags.includes(env) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleEnvironment(env)}
                >
                  {env}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nearby Activities & Attractions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Nearby Activities & Attractions</CardTitle>
          <CardDescription>What can guests do or see nearby?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="mb-2 block">Nearby Activities</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newActivity}
                onChange={(e) => setNewActivity(e.target.value)}
                placeholder="e.g., Hiking, Beach, Water sports"
                onKeyPress={(e) => e.key === "Enter" && addItem("nearby_activities", newActivity, setNewActivity)}
              />
              <Button variant="outline" size="icon" onClick={() => addItem("nearby_activities", newActivity, setNewActivity)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {data.nearby_activities.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.nearby_activities.map((activity, idx) => (
                  <Badge key={idx} variant="secondary" className="gap-1">
                    {activity}
                    <button onClick={() => removeItem("nearby_activities", idx)}><X className="h-3 w-3" /></button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <Label className="mb-2 block">Nearby Attractions</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newAttraction}
                onChange={(e) => setNewAttraction(e.target.value)}
                placeholder="e.g., Temples, Waterfalls, National Parks"
                onKeyPress={(e) => e.key === "Enter" && addItem("nearby_attractions", newAttraction, setNewAttraction)}
              />
              <Button variant="outline" size="icon" onClick={() => addItem("nearby_attractions", newAttraction, setNewAttraction)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {data.nearby_attractions.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.nearby_attractions.map((attraction, idx) => (
                  <Badge key={idx} variant="secondary" className="gap-1">
                    {attraction}
                    <button onClick={() => removeItem("nearby_attractions", idx)}><X className="h-3 w-3" /></button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Travel Logistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <Plane className="h-5 w-5 text-primary" />
            Travel Logistics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Nearest Airport</Label>
              <Input
                value={data.nearest_airport}
                onChange={(e) => updateData({ nearest_airport: e.target.value })}
                placeholder="e.g., Ngurah Rai International (DPS)"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Airport Transfer</Label>
              <Select
                value={data.airport_transfer}
                onValueChange={(v: "included" | "paid" | "not_available") => updateData({ airport_transfer: v })}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="included">Included in Package</SelectItem>
                  <SelectItem value="paid">Available (Paid Extra)</SelectItem>
                  <SelectItem value="not_available">Not Available</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Transfer Information</Label>
            <Input
              value={data.transfer_info}
              onChange={(e) => updateData({ transfer_info: e.target.value })}
              placeholder="e.g., 45 minutes from airport, shuttle available"
              className="mt-1.5"
            />
          </div>

          <div>
            <Label className="mb-2 block">Local Transport Options</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newTransport}
                onChange={(e) => setNewTransport(e.target.value)}
                placeholder="e.g., Taxi, Scooter rental, Private driver"
                onKeyPress={(e) => e.key === "Enter" && addItem("local_transport_options", newTransport, setNewTransport)}
              />
              <Button variant="outline" size="icon" onClick={() => addItem("local_transport_options", newTransport, setNewTransport)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {data.local_transport_options.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.local_transport_options.map((transport, idx) => (
                  <Badge key={idx} variant="secondary" className="gap-1">
                    <Car className="h-3 w-3" />
                    {transport}
                    <button onClick={() => removeItem("local_transport_options", idx)}><X className="h-3 w-3" /></button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <Label className="flex items-center gap-2">
              <Wifi className="h-4 w-4" />
              Wi-Fi Availability
            </Label>
            <Input
              value={data.wifi_availability}
              onChange={(e) => updateData({ wifi_availability: e.target.value })}
              placeholder="e.g., Free Wi-Fi in common areas, Limited in rooms"
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
