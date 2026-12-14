import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  FileText, Shield, AlertTriangle
} from "lucide-react";

const POLICY_TYPES = [
  { value: "free", label: "Free Cancellation" },
  { value: "flexible", label: "Flexible - Full refund 7 days before" },
  { value: "moderate", label: "Moderate - Full refund 14 days before" },
  { value: "strict", label: "Strict - Full refund 30 days before" },
  { value: "custom", label: "Custom Policy" }
];

const CONTRAINDICATIONS = [
  "Pregnancy", "Heart Conditions", "Recent Surgery", 
  "Severe Mental Health Issues", "Mobility Limitations", "Certain Medications"
];

interface PoliciesData {
  policy_type: string;
  custom_policy: string;
  deposit_amount: number;
  deposit_type: "percentage" | "fixed";
  balance_due_days: number;
  refund_rules: string;
  health_disclaimer: boolean;
  contraindications: string[];
  liability_waiver: boolean;
  privacy_policy: boolean;
}

interface Props {
  data: PoliciesData;
  updateData: (updates: Partial<PoliciesData>) => void;
}

export const PoliciesSection = ({ data, updateData }: Props) => {
  const toggleContraindication = (item: string) => {
    const current = data.contraindications || [];
    updateData({
      contraindications: current.includes(item)
        ? current.filter(c => c !== item)
        : [...current, item]
    });
  };

  return (
    <div className="space-y-6">
      {/* Cancellation & Payment */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">10. Cancellation & Payment</CardTitle>
              <CardDescription>Set your booking policies</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label>Policy Type *</Label>
            <Select value={data.policy_type || ""} onValueChange={(v) => updateData({ policy_type: v })}>
              <SelectTrigger><SelectValue placeholder="Select policy" /></SelectTrigger>
              <SelectContent>
                {POLICY_TYPES.map(p => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {data.policy_type === "custom" && (
            <div className="space-y-2">
              <Label>Custom Policy Details</Label>
              <Textarea
                placeholder="Describe your cancellation policy..."
                value={data.custom_policy || ""}
                onChange={(e) => updateData({ custom_policy: e.target.value })}
                rows={4}
              />
            </div>
          )}

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Deposit Amount</Label>
              <Input
                type="number"
                min={0}
                value={data.deposit_amount || ""}
                onChange={(e) => updateData({ deposit_amount: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label>Deposit Type</Label>
              <Select
                value={data.deposit_type || "percentage"}
                onValueChange={(v: "percentage" | "fixed") => updateData({ deposit_type: v })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">Percentage (%)</SelectItem>
                  <SelectItem value="fixed">Fixed Amount</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Balance Due (days before)</Label>
              <Input
                type="number"
                min={0}
                value={data.balance_due_days || ""}
                onChange={(e) => updateData({ balance_due_days: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Refund Rules</Label>
            <Textarea
              placeholder="Describe your refund terms..."
              value={data.refund_rules || ""}
              onChange={(e) => updateData({ refund_rules: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Legal & Health */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Legal & Health</CardTitle>
              <CardDescription>Health and safety requirements</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Contraindications
            </Label>
            <p className="text-sm text-muted-foreground">
              Select conditions that may not be suitable for this retreat
            </p>
            <div className="flex flex-wrap gap-2">
              {CONTRAINDICATIONS.map(item => (
                <Badge
                  key={item}
                  variant={data.contraindications?.includes(item) ? "default" : "outline"}
                  className="cursor-pointer py-2 px-4"
                  onClick={() => toggleContraindication(item)}
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-lg border bg-muted/30">
              <Checkbox
                id="health_disclaimer"
                checked={data.health_disclaimer || false}
                onCheckedChange={(v) => updateData({ health_disclaimer: v as boolean })}
              />
              <div>
                <Label htmlFor="health_disclaimer" className="font-medium cursor-pointer">
                  Health Disclaimer Required
                </Label>
                <p className="text-sm text-muted-foreground">
                  Guests must acknowledge health requirements before booking
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border bg-muted/30">
              <Checkbox
                id="liability_waiver"
                checked={data.liability_waiver || false}
                onCheckedChange={(v) => updateData({ liability_waiver: v as boolean })}
              />
              <div>
                <Label htmlFor="liability_waiver" className="font-medium cursor-pointer">
                  Liability Waiver Required *
                </Label>
                <p className="text-sm text-muted-foreground">
                  Guests must sign liability waiver before participation
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border bg-muted/30">
              <Checkbox
                id="privacy_policy"
                checked={data.privacy_policy || false}
                onCheckedChange={(v) => updateData({ privacy_policy: v as boolean })}
              />
              <div>
                <Label htmlFor="privacy_policy" className="font-medium cursor-pointer">
                  Privacy Policy Acknowledgment *
                </Label>
                <p className="text-sm text-muted-foreground">
                  Guests must agree to privacy policy
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
