import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { MessageCircle, Video, Phone, Plus, X } from "lucide-react";

interface CustomerInteractionStepProps {
  data: any;
  updateData: (data: any) => void;
}

interface FAQ {
  question: string;
  answer: string;
}

export function CustomerInteractionStep({ data, updateData }: CustomerInteractionStepProps) {
  const [formData, setFormData] = useState({
    faq: data.faq || [{ question: '', answer: '' }],
    chat_enabled: data.chat_enabled || false,
    virtual_consultation_available: data.virtual_consultation_available || false,
    customer_support_contact: data.customer_support_contact || ''
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  const addFAQ = () => {
    const newFAQ = [...formData.faq, { question: '', answer: '' }];
    handleChange('faq', newFAQ);
  };

  const removeFAQ = (index: number) => {
    const newFAQ = formData.faq.filter((_: any, i: number) => i !== index);
    handleChange('faq', newFAQ);
  };

  const updateFAQ = (index: number, field: 'question' | 'answer', value: string) => {
    const newFAQ = formData.faq.map((item: FAQ, i: number) => 
      i === index ? { ...item, [field]: value } : item
    );
    handleChange('faq', newFAQ);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-wellness-sage-dark mb-2">Customer Interaction & Support</h2>
        <p className="text-muted-foreground">
          Set up customer support options and frequently asked questions.
        </p>
      </div>

      {/* Contact Information */}
      <div className="space-y-2">
        <Label htmlFor="support_contact" className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          Customer Support Contact *
        </Label>
        <Input
          id="support_contact"
          value={formData.customer_support_contact}
          onChange={(e) => handleChange('customer_support_contact', e.target.value)}
          placeholder="support@yourretreat.com or +1 (555) 123-4567"
        />
        <p className="text-xs text-muted-foreground">
          Primary contact for customer inquiries and support
        </p>
      </div>

      {/* Support Options */}
      <Card className="p-6">
        <h3 className="font-semibold text-wellness-sage-dark mb-4">Support & Communication Options</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="chat_enabled"
              checked={formData.chat_enabled}
              onCheckedChange={(checked) => handleChange('chat_enabled', checked)}
            />
            <div>
              <Label
                htmlFor="chat_enabled"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Enable Live Chat Support
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Allow visitors to chat with your team in real-time
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Checkbox
              id="virtual_consultation"
              checked={formData.virtual_consultation_available}
              onCheckedChange={(checked) => handleChange('virtual_consultation_available', checked)}
            />
            <div>
              <Label
                htmlFor="virtual_consultation"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
              >
                <Video className="w-4 h-4" />
                Offer Virtual Consultations
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Provide video calls for personalized retreat planning
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* FAQ Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label className="text-lg font-medium text-wellness-sage-dark">
            Frequently Asked Questions
          </Label>
          <Button
            onClick={addFAQ}
            variant="outline"
            size="sm"
            className="border-wellness-sage text-wellness-sage hover:bg-wellness-sage hover:text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add FAQ
          </Button>
        </div>

        {formData.faq.map((faq: FAQ, index: number) => (
          <Card key={index} className="p-4 bg-gradient-card shadow-card-wellness">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-medium text-wellness-sage-dark">FAQ {index + 1}</h4>
              {formData.faq.length > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeFAQ(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor={`question_${index}`}>Question</Label>
                <Input
                  id={`question_${index}`}
                  value={faq.question}
                  onChange={(e) => updateFAQ(index, 'question', e.target.value)}
                  placeholder="e.g., What should I bring to the retreat?"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`answer_${index}`}>Answer</Label>
                <Textarea
                  id={`answer_${index}`}
                  value={faq.answer}
                  onChange={(e) => updateFAQ(index, 'answer', e.target.value)}
                  placeholder="Provide a comprehensive answer to this question..."
                  rows={3}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Common FAQ Suggestions */}
      <Card className="p-6 bg-wellness-earth-light bg-opacity-20 border-wellness-earth">
        <h3 className="font-semibold text-wellness-sage-dark mb-3">Suggested FAQ Topics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="space-y-2">
            <h4 className="font-medium text-wellness-sage">General:</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>What should I bring?</li>
              <li>What's included in the price?</li>
              <li>What's the daily schedule?</li>
              <li>Is this suitable for beginners?</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-wellness-sage">Practical:</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>How do I get there?</li>
              <li>What's the weather like?</li>
              <li>Can I extend my stay?</li>
              <li>What if I have dietary restrictions?</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-wellness-sage-light bg-opacity-10 border-wellness-sage-light">
        <p className="text-sm text-wellness-sage-dark">
          <strong>Pro Tip:</strong> Well-crafted FAQs reduce support inquiries and help potential 
          guests make informed decisions. Update them regularly based on actual customer questions.
        </p>
      </Card>
    </div>
  );
}