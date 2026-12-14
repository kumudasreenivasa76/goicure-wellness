import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sparkles, Send, Wand2, Copy, RefreshCw, Heart,
  MessageSquare, FileText, AlertTriangle, CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const empathyTemplates = [
  { id: '1', label: 'Pre-Travel Reassurance', prompt: 'Generate a warm message for a guest feeling anxious about solo travel' },
  { id: '2', label: 'Delay Comfort', prompt: 'Generate a supportive message for a guest whose flight is delayed' },
  { id: '3', label: 'Check-in Follow-up', prompt: 'Generate a gentle follow-up after a low wellbeing score' },
  { id: '4', label: 'Integration Support', prompt: 'Generate encouraging words for post-retreat integration' },
];

const safetyGuidelines = [
  { id: '1', rule: 'Never provide medical advice', example: '❌ "Try taking this supplement" → ✅ "Please consult with the retreat\'s wellness team"' },
  { id: '2', rule: 'Avoid dismissing feelings', example: '❌ "Don\'t worry about it" → ✅ "It\'s completely natural to feel this way"' },
  { id: '3', rule: 'Always offer human support', example: 'Include: "Would you like to schedule a call with me?"' },
  { id: '4', rule: 'Use trauma-aware language', example: '❌ "You must push through" → ✅ "Listen to your body and honor your limits"' },
];

export function AICareAssistant() {
  const [activeTab, setActiveTab] = useState('empathy');
  const [prompt, setPrompt] = useState('');
  const [generatedResponse, setGeneratedResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedResponse(`Hi there 🌷

It's completely natural to feel nervous before a big journey, especially when traveling alone for the first time. You're being incredibly brave by taking this step towards your wellbeing.

Here's what will happen next:
• Our local team will meet you at the airport
• You'll have my number for any questions
• The retreat staff are warm and welcoming

You don't have to do this alone — we're here for you every step of the way. Would you like to schedule a quick call before your departure?

With care and support 💛`);
      setIsGenerating(false);
      toast.success('Response generated!');
    }, 2000);
  };

  const handleTemplateClick = (template: typeof empathyTemplates[0]) => {
    setPrompt(template.prompt);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-rose-100 to-rose-50">
          <Heart className="h-6 w-6 text-rose-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">AI Care Assistant</h2>
          <p className="text-sm text-muted-foreground">Empathetic support for guest communications</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="empathy">Empathy Assistant</TabsTrigger>
          <TabsTrigger value="escalation">Escalation Guide</TabsTrigger>
          <TabsTrigger value="safety">Safety Guidelines</TabsTrigger>
          <TabsTrigger value="summaries">Journey Summaries</TabsTrigger>
        </TabsList>

        <TabsContent value="empathy" className="space-y-4 mt-4">
          {/* Quick Templates */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Quick Templates</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {empathyTemplates.map((template) => (
                <Button
                  key={template.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleTemplateClick(template)}
                >
                  {template.label}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Prompt Input */}
          <Card className="border-border/50">
            <CardContent className="p-4 space-y-4">
              <Textarea
                placeholder="Describe the situation and what kind of message you need... e.g., 'Guest Sarah is anxious about traveling alone to Bali for the first time'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-24"
              />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setPrompt('')}>Clear</Button>
                <Button className="gap-2" onClick={handleGenerate} disabled={isGenerating}>
                  <Wand2 className={cn("h-4 w-4", isGenerating && "animate-spin")} />
                  Generate Response
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Generated Response */}
          {generatedResponse && (
            <Card className="border-border/50 border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-medium flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    AI Generated Response
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => {
                      navigator.clipboard.writeText(generatedResponse);
                      toast.success('Copied to clipboard!');
                    }}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={handleGenerate}>
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-wrap">{generatedResponse}</p>
                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button className="flex-1 gap-2">
                    <Send className="h-4 w-4" />
                    Send to Guest
                  </Button>
                  <Button variant="outline" className="flex-1">Edit First</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="escalation" className="mt-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Escalation Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <h4 className="font-medium text-emerald-800 mb-2">Low Risk</h4>
                  <p className="text-sm text-emerald-700">Mild anxiety, questions about logistics. Handle with empathetic messaging and reassurance.</p>
                </div>
                <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                  <h4 className="font-medium text-amber-800 mb-2">Medium Risk</h4>
                  <p className="text-sm text-amber-700">Sustained distress, travel disruptions. Schedule calls, involve senior coordinator.</p>
                </div>
                <div className="p-4 rounded-lg bg-rose-50 border border-rose-200">
                  <h4 className="font-medium text-rose-800 mb-2">High Risk</h4>
                  <p className="text-sm text-rose-700">Crisis indicators, safety concerns. Immediate human intervention, emergency contacts.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="mt-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium">Communication Safety Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {safetyGuidelines.map((guideline) => (
                <div key={guideline.id} className="p-4 rounded-lg border border-border/50">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <h4 className="font-medium text-sm">{guideline.rule}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">{guideline.example}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summaries" className="mt-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Generate Journey Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                AI can create a quick summary of any guest's journey including their preferences, mood history, and key notes.
              </p>
              <Button onClick={() => toast.info('Select a guest to generate their summary')}>
                Generate Summary
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
