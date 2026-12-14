import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, Shield } from "lucide-react";
import type { RetreatPolicies } from "@/types/retreatOnboarding";
import { CANCELLATION_POLICIES, CONTRAINDICATIONS } from "@/types/retreatOnboarding";

interface PoliciesSectionProps {
  data: RetreatPolicies;
  updateData: (updates: Partial<RetreatPolicies>) => void;
}

export const PoliciesSection = ({ data, updateData }: PoliciesSectionProps) => {
  const toggleContraindication = (item: string) => {
    if (data.contraindications.includes(item)) {
      updateData({ contraindications: data.contraindications.filter((c) => c !== item) });
    } else {
      updateData({ contraindications: [...data.contraindications, item] });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Policies & Legal</h2>
        <p className="text-muted-foreground">Define cancellation, payment, and health policies</p>
      </div>

      {/* Cancellation & Payment */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Cancellation & Payment Policy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Cancellation Policy Type</Label>
            <Select
              value={data.cancellation_policy_type}
              onValueChange={(v: RetreatPolicies["cancellation_policy_type"]) =>
                updateData({ cancellation_policy_type: v })
              }
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CANCELLATION_POLICIES.map((policy) => (
                  <SelectItem key={policy.value} value={policy.value}>
                    {policy.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {data.cancellation_policy_type === "custom" && (
            <div>
              <Label>Custom Cancellation Policy</Label>
              <Textarea
                value={data.custom_cancellation_policy || ""}
                onChange={(e) => updateData({ custom_cancellation_policy: e.target.value })}
                placeholder="Describe your custom cancellation policy..."
                className="mt-1.5"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Deposit Amount</Label>
              <div className="flex gap-2 mt-1.5">
                <Input
                  type="number"
                  min={0}
                  value={data.deposit_amount}
                  onChange={(e) => updateData({ deposit_amount: parseFloat(e.target.value) || 0 })}
                />
                <Select
                  value={data.deposit_type}
                  onValueChange={(v: "percentage" | "fixed") => updateData({ deposit_type: v })}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">%</SelectItem>
                    <SelectItem value="fixed">USD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Balance Due (Days Before)</Label>
              <Input
                type="number"
                min={0}
                value={data.balance_due_days}
                onChange={(e) => updateData({ balance_due_days: parseInt(e.target.value) || 0 })}
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label>Refund Rules</Label>
            <Textarea
              value={data.refund_rules}
              onChange={(e) => updateData({ refund_rules: e.target.value })}
              placeholder="Describe your refund policy details..."
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* Health & Legal */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Health & Legal Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Health Disclaimer</Label>
            <Textarea
              value={data.health_disclaimer}
              onChange={(e) => updateData({ health_disclaimer: e.target.value })}
              placeholder="Any health-related disclaimers or requirements guests should know..."
              className="mt-1.5"
            />
          </div>

          <div>
            <Label className="mb-3 block">Contraindications (Who should NOT attend)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {CONTRAINDICATIONS.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Checkbox
                    checked={data.contraindications.includes(item)}
                    onCheckedChange={() => toggleContraindication(item)}
                  />
                  <Label className="font-normal text-sm cursor-pointer">{item}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <Label>Liability Waiver Required</Label>
                <p className="text-sm text-muted-foreground">Guests must sign a waiver before participating</p>
              </div>
              <Switch
                checked={data.liability_waiver_required}
                onCheckedChange={(checked) => updateData({ liability_waiver_required: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Privacy Policy Acknowledgment</Label>
                <p className="text-sm text-muted-foreground">Guests acknowledge your privacy policy</p>
              </div>
              <Switch
                checked={data.privacy_policy_acknowledgment}
                onCheckedChange={(checked) => updateData({ privacy_policy_acknowledgment: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
