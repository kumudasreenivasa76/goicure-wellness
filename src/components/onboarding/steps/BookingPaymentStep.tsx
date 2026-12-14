import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { CreditCard, Shield, RefreshCw } from "lucide-react";

interface BookingPaymentStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function BookingPaymentStep({ data, updateData }: BookingPaymentStepProps) {
  const [formData, setFormData] = useState({
    payment_gateway: data.payment_gateway || '',
    deposit_required: data.deposit_required || false,
    deposit_amount: data.deposit_amount || '',
    cancellation_policy: data.cancellation_policy || '',
    refund_policy: data.refund_policy || ''
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-wellness-sage-dark mb-2">Booking & Payment</h2>
        <p className="text-muted-foreground">
          Configure payment processing and booking policies for your retreat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Gateway */}
        <div className="space-y-2">
          <Label htmlFor="payment_gateway" className="flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            Preferred Payment Gateway *
          </Label>
          <Select value={formData.payment_gateway} onValueChange={(value) => handleChange('payment_gateway', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select payment gateway" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="stripe">Stripe</SelectItem>
              <SelectItem value="paypal">PayPal</SelectItem>
              <SelectItem value="razorpay">Razorpay</SelectItem>
              <SelectItem value="square">Square</SelectItem>
              <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
              <SelectItem value="multiple">Multiple Options</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Choose your preferred payment processing method. We'll help you set up integration.
          </p>
        </div>

        {/* Deposit Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="deposit_required"
              checked={formData.deposit_required}
              onCheckedChange={(checked) => handleChange('deposit_required', checked)}
            />
            <Label
              htmlFor="deposit_required"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Require deposit to secure booking
            </Label>
          </div>
          
          {formData.deposit_required && (
            <div className="space-y-2">
              <Label htmlFor="deposit_amount">Deposit Amount *</Label>
              <div className="flex gap-2">
                <Input
                  id="deposit_amount"
                  type="number"
                  value={formData.deposit_amount}
                  onChange={(e) => handleChange('deposit_amount', e.target.value)}
                  placeholder="500"
                  className="flex-1"
                />
                <span className="flex items-center px-3 text-sm text-muted-foreground">
                  USD
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Amount required to secure a booking (remaining balance due later)
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Cancellation Policy */}
      <div className="space-y-2">
        <Label htmlFor="cancellation_policy" className="flex items-center gap-2">
          <Shield className="w-4 h-4" />
          Cancellation Policy *
        </Label>
        <Textarea
          id="cancellation_policy"
          value={formData.cancellation_policy}
          onChange={(e) => handleChange('cancellation_policy', e.target.value)}
          placeholder="Describe your cancellation policy, including timeframes and any fees..."
          rows={4}
        />
        <div className="text-xs text-muted-foreground">
          <p className="mb-1"><strong>Example structure:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li>30+ days before: Full refund minus processing fee</li>
            <li>14-29 days before: 50% refund</li>
            <li>Less than 14 days: No refund</li>
          </ul>
        </div>
      </div>

      {/* Refund Policy */}
      <div className="space-y-2">
        <Label htmlFor="refund_policy" className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Refund Policy *
        </Label>
        <Textarea
          id="refund_policy"
          value={formData.refund_policy}
          onChange={(e) => handleChange('refund_policy', e.target.value)}
          placeholder="Describe your refund process, timeline, and any conditions..."
          rows={4}
        />
        <p className="text-xs text-muted-foreground">
          Include information about refund processing times, methods, and any administrative fees.
        </p>
      </div>

      {/* Policy Templates */}
      <Card className="p-6 bg-wellness-earth-light bg-opacity-20 border-wellness-earth">
        <h3 className="font-semibold text-wellness-sage-dark mb-3">Policy Template Examples</h3>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-medium text-wellness-sage-dark">Flexible Policy:</h4>
            <p className="text-muted-foreground mt-1">
              "Free cancellation up to 14 days before arrival. Cancellations within 14 days 
              are subject to a 50% charge. Emergency situations considered case-by-case."
            </p>
          </div>
          <div>
            <h4 className="font-medium text-wellness-sage-dark">Standard Policy:</h4>
            <p className="text-muted-foreground mt-1">
              "Cancellations more than 30 days: 10% administrative fee. 15-30 days: 25% charge. 
              Less than 15 days: 50% charge. No-shows: No refund."
            </p>
          </div>
          <div>
            <h4 className="font-medium text-wellness-sage-dark">Strict Policy:</h4>
            <p className="text-muted-foreground mt-1">
              "Non-refundable booking. In case of emergency, credit may be issued for future 
              retreats within 12 months, subject to availability."
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-wellness-sage-light bg-opacity-10 border-wellness-sage-light">
        <p className="text-sm text-wellness-sage-dark">
          <strong>Note:</strong> Clear, fair policies build trust with customers. Consider your 
          target market and local regulations when setting policies. Our team can help you 
          optimize these for better conversion rates.
        </p>
      </Card>
    </div>
  );
}