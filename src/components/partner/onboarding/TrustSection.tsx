import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Plus, X, Award, Leaf, Star, Users, Calendar } from "lucide-react";
import type { RetreatTrust } from "@/types/retreatOnboarding";
import { CERTIFICATIONS, SUSTAINABILITY_PRACTICES } from "@/types/retreatOnboarding";

interface TrustSectionProps {
  data: RetreatTrust;
  updateData: (updates: Partial<RetreatTrust>) => void;
}

export const TrustSection = ({ data, updateData }: TrustSectionProps) => {
  const [newCertification, setNewCertification] = useState("");

  const toggleCertification = (cert: string) => {
    if (data.certifications.includes(cert)) {
      updateData({ certifications: data.certifications.filter((c) => c !== cert) });
    } else {
      updateData({ certifications: [...data.certifications, cert] });
    }
  };

  const addCustomCertification = () => {
    if (newCertification.trim() && !data.certifications.includes(newCertification.trim())) {
      updateData({ certifications: [...data.certifications, newCertification.trim()] });
      setNewCertification("");
    }
  };

  const toggleSustainability = (practice: string) => {
    if (data.sustainability_practices.includes(practice)) {
      updateData({ sustainability_practices: data.sustainability_practices.filter((p) => p !== practice) });
    } else {
      updateData({ sustainability_practices: [...data.sustainability_practices, practice] });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Trust, Reviews & Sustainability</h2>
        <p className="text-muted-foreground">Build credibility and showcase your commitment</p>
      </div>

      {/* Certifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Certifications & Accreditations
          </CardTitle>
          <CardDescription>Display your professional credentials</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert} className="flex items-center gap-2">
                <Checkbox
                  checked={data.certifications.includes(cert)}
                  onCheckedChange={() => toggleCertification(cert)}
                />
                <Label className="font-normal text-sm cursor-pointer">{cert}</Label>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              value={newCertification}
              onChange={(e) => setNewCertification(e.target.value)}
              placeholder="Add custom certification..."
              onKeyPress={(e) => e.key === "Enter" && addCustomCertification()}
            />
            <Button variant="outline" size="icon" onClick={addCustomCertification}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {data.certifications.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.certifications.map((cert) => (
                <Badge key={cert} variant="secondary" className="gap-1">
                  <Award className="h-3 w-3" />
                  {cert}
                  <button onClick={() => toggleCertification(cert)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Track Record */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Track Record</CardTitle>
          <CardDescription>Your experience and reputation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Label>Years Active</Label>
              <Input
                type="number"
                min={0}
                value={data.years_active}
                onChange={(e) => updateData({ years_active: parseInt(e.target.value) || 0 })}
                className="mt-2 text-center"
              />
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Label>Guests Served</Label>
              <Input
                type="number"
                min={0}
                value={data.guests_served}
                onChange={(e) => updateData({ guests_served: parseInt(e.target.value) || 0 })}
                className="mt-2 text-center"
              />
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Star className="h-8 w-8 mx-auto mb-2 text-amber-500" />
              <Label>Average Rating</Label>
              <Input
                type="number"
                min={0}
                max={5}
                step={0.1}
                value={data.average_rating}
                onChange={(e) => updateData({ average_rating: parseFloat(e.target.value) || 0 })}
                className="mt-2 text-center"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sustainability */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <Leaf className="h-5 w-5 text-[#174D3A]" />
            Sustainability
          </CardTitle>
          <CardDescription>Your environmental commitments</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg bg-[#174D3A]/5 dark:bg-[#174D3A]/10">
            <div>
              <Label className="text-[#174D3A] dark:text-[#174D3A]">Carbon Neutral</Label>
              <p className="text-sm text-[#174D3A] dark:text-[#174D3A]">
                Mark if your retreat is carbon neutral certified
              </p>
            </div>
            <Switch
              checked={data.is_carbon_neutral}
              onCheckedChange={(checked) => updateData({ is_carbon_neutral: checked })}
            />
          </div>

          <div>
            <Label className="mb-3 block">Sustainability Practices</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SUSTAINABILITY_PRACTICES.map((practice) => (
                <div
                  key={practice}
                  className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    data.sustainability_practices.includes(practice)
                      ? "border-[#174D3A]/30 bg-[#174D3A]/5 dark:bg-[#174D3A]/10"
                      : "border-border hover:border-muted-foreground"
                  }`}
                  onClick={() => toggleSustainability(practice)}
                >
                  <Checkbox checked={data.sustainability_practices.includes(practice)} />
                  <Label className="cursor-pointer font-normal text-sm">{practice}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
