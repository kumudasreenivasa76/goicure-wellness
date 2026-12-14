import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sparkles, FileText, TrendingUp, MessageSquare, 
  Heart, Wand2, Copy, Check, RefreshCw, Send
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface GeneratedContent {
  id: string;
  type: string;
  content: string;
  timestamp: Date;
}

const quickActions = [
  { id: 'description', label: 'Retreat Description', icon: FileText },
  { id: 'social', label: 'Social Post', icon: MessageSquare },
  { id: 'email', label: 'Email Response', icon: Send },
  { id: 'itinerary', label: 'Itinerary Copy', icon: FileText },
  { id: 'meditation', label: 'Meditation Script', icon: Heart },
];

const sampleGenerations: GeneratedContent[] = [
  {
    id: '1',
    type: 'Retreat Description',
    content: `Nestled in the heart of Bali's spiritual center, our 7-day transformative retreat offers a sanctuary for those seeking deep inner healing. 

Wake to the sound of tropical birds, practice yoga overlooking rice terraces, and nourish your body with farm-to-table organic cuisine. 

Our expert facilitators guide you through ancient meditation techniques, breathwork sessions, and personalized wellness consultations. Leave feeling renewed, centered, and equipped with tools for lasting transformation.`,
    timestamp: new Date()
  }
];

export function AICopilotPanel() {
  const [activeTab, setActiveTab] = useState('write');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<GeneratedContent[]>(sampleGenerations);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }
    
    setIsGenerating(true);
    toast.info('AI is generating content...');
    
    setTimeout(() => {
      const newContent: GeneratedContent = {
        id: Date.now().toString(),
        type: 'Custom',
        content: `Here's your AI-generated content based on your prompt:\n\n${prompt}\n\nThis is a sample response demonstrating the AI copilot capability. In production, this would be powered by Lovable AI to generate high-quality, context-aware content for your wellness retreat.`,
        timestamp: new Date()
      };
      setGenerations([newContent, ...generations]);
      setPrompt('');
      setIsGenerating(false);
      toast.success('Content generated!');
    }, 2000);
  };

  const handleQuickAction = (actionId: string) => {
    const action = quickActions.find(a => a.id === actionId);
    setPrompt(`Write a compelling ${action?.label.toLowerCase()} for my wellness retreat`);
  };

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5">
          <Sparkles className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">AI Partner Copilot</h2>
          <p className="text-sm text-muted-foreground">Your AI-powered business assistant</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="optimize">Optimize</TabsTrigger>
          <TabsTrigger value="respond">Respond</TabsTrigger>
          <TabsTrigger value="guide">Safety Guide</TabsTrigger>
        </TabsList>

        <TabsContent value="write" className="space-y-6 mt-6">
          {/* Quick Actions */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Quick Generate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action) => (
                  <Button
                    key={action.id}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => handleQuickAction(action.id)}
                  >
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Input Area */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <Textarea
                placeholder="Tell the AI what you need... e.g., 'Write a warm welcome message for guests arriving at my yoga retreat'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-24 resize-none mb-4"
              />
              <div className="flex justify-end gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setPrompt('')}
                  disabled={!prompt}
                >
                  Clear
                </Button>
                <Button 
                  className="gap-2"
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt}
                >
                  <Wand2 className={cn("h-4 w-4", isGenerating && "animate-spin")} />
                  Generate
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Generated Content */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground">Recent Generations</h3>
            {generations.map((gen, index) => (
              <motion.div
                key={gen.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary">{gen.type}</Badge>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 gap-1"
                          onClick={() => handleCopy(gen.id, gen.content)}
                        >
                          {copiedId === gen.id ? (
                            <Check className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                          Copy
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 gap-1">
                          <RefreshCw className="h-4 w-4" />
                          Regenerate
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-foreground whitespace-pre-wrap">{gen.content}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="optimize" className="space-y-6 mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Growth Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'Pricing Suggestion', description: 'Based on market analysis, consider $175-195/night for optimal bookings' },
                { title: 'Best Session Times', description: 'Your guests prefer morning yoga (6-8am) and evening meditation (6-7pm)' },
                { title: 'Ideal Duration', description: '7-day retreats have 40% higher completion and satisfaction rates' },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-lg bg-muted/50 border border-border/50">
                  <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="respond" className="space-y-6 mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                AI Response Assistant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-muted/50 mb-4">
                <p className="text-sm text-muted-foreground mb-2">Sample Guest Message:</p>
                <p className="text-sm">"Hi! I'm interested in your retreat but I have some dietary restrictions. Do you accommodate vegan guests?"</p>
              </div>
              <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <p className="text-sm font-medium text-primary">AI Suggested Response:</p>
                </div>
                <p className="text-sm text-foreground">
                  "Hello! Thank you for your interest in our retreat! 🌿 Yes, we absolutely accommodate vegan guests. Our kitchen team specializes in plant-based cuisine using fresh, locally-sourced ingredients. We can also cater to other dietary needs - just let us know your preferences when booking. Would you like me to share our sample vegan menu?"
                </p>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" className="flex-1">Edit</Button>
                <Button className="flex-1 gap-2">
                  <Send className="h-4 w-4" />
                  Send Response
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guide" className="space-y-6 mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Emotional Safety Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                AI-powered suggestions for trauma-aware language and emotionally safe communication.
              </p>
              {[
                { 
                  original: '"You must push through the discomfort"',
                  suggested: '"Listen to your body and honor your boundaries"',
                  reason: 'Respects individual limits and promotes self-awareness'
                },
                { 
                  original: '"Let go of your past"',
                  suggested: '"Allow yourself to explore and process at your own pace"',
                  reason: 'Acknowledges healing is non-linear and personal'
                },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-lg border border-border/50">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="text-sm text-rose-600 line-through mb-2">{item.original}</p>
                      <p className="text-sm text-emerald-600 font-medium mb-2">{item.suggested}</p>
                      <p className="text-xs text-muted-foreground">{item.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
