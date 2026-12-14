import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  HelpCircle, MessageCircle, Phone, Mail, FileText, 
  ChevronDown, ChevronRight, Search, Send, ExternalLink,
  BookOpen, Video, Headphones, Clock, CheckCircle, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const HelpSection = () => {
  const [activeTab, setActiveTab] = useState<'faq' | 'contact' | 'resources'>('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({ subject: '', message: '' });

  const faqs: FAQItem[] = [
    { id: '1', category: 'Booking', question: 'How do I book a retreat?', answer: 'Browse our retreats, select your preferred dates, choose your room type, and complete the checkout process. You can pay the full amount or use our payment plans.' },
    { id: '2', category: 'Booking', question: 'Can I cancel or modify my booking?', answer: 'Yes, you can modify or cancel your booking from the My Retreats section. Cancellation policies vary by retreat, so please check the specific terms before booking.' },
    { id: '3', category: 'Payments', question: 'What payment methods do you accept?', answer: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers. You can also use your wallet balance or reward points.' },
    { id: '4', category: 'Payments', question: 'How do payment plans work?', answer: 'Payment plans allow you to split your retreat cost into smaller installments. Typically, you pay a deposit upfront and the remaining balance in monthly payments before your retreat.' },
    { id: '5', category: 'Travel', question: 'Do I need a visa for my retreat?', answer: 'Visa requirements depend on your nationality and destination. Check the Travel Hub section for personalized visa information and requirements based on your passport country.' },
    { id: '6', category: 'Travel', question: 'Is airport pickup included?', answer: 'Many retreats offer airport pickup as part of their package or as an add-on. Check the retreat details or contact the host directly through our messaging system.' },
    { id: '7', category: 'Account', question: 'How do I earn reward points?', answer: 'Earn points by booking retreats, referring friends, writing reviews, and participating in wellness challenges. Points can be redeemed for discounts on future bookings.' },
    { id: '8', category: 'Account', question: 'How do I update my profile?', answer: 'Go to Settings from the sidebar menu to update your personal information, preferences, dietary requirements, and notification settings.' },
  ];

  const resources = [
    { icon: BookOpen, title: 'Retreat Guide', description: 'Everything you need to know before your first retreat', link: '#' },
    { icon: Video, title: 'Video Tutorials', description: 'Step-by-step guides for using the platform', link: '#' },
    { icon: FileText, title: 'Packing Checklist', description: 'What to bring for your wellness journey', link: '#' },
    { icon: Sparkles, title: 'Wellness Blog', description: 'Tips, stories, and inspiration', link: '#' },
  ];

  const filteredFAQs = faqs.filter(
    faq => faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
           faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [...new Set(faqs.map(f => f.category))];

  const handleSubmitContact = () => {
    if (!contactForm.subject || !contactForm.message) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setContactForm({ subject: '', message: '' });
  };

  const tabs = [
    { id: 'faq', label: 'FAQs', icon: HelpCircle },
    { id: 'contact', label: 'Contact Us', icon: MessageCircle },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex gap-2 p-1 bg-muted/50 rounded-xl overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white shadow-sm text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'faq' && (
          <motion.div
            key="faq"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/50 border-border/50"
              />
            </div>

            {/* Category Badges */}
            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <Badge 
                  key={cat} 
                  variant="outline" 
                  className="cursor-pointer hover:bg-primary/10 hover:border-primary/50"
                  onClick={() => setSearchQuery(cat)}
                >
                  {cat}
                </Badge>
              ))}
            </div>

            {/* FAQ List */}
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardContent className="p-4 space-y-2">
                {filteredFAQs.map((faq) => (
                  <div
                    key={faq.id}
                    className="border border-border/50 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <HelpCircle className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{faq.question}</p>
                          <Badge variant="secondary" className="text-[10px] mt-1">{faq.category}</Badge>
                        </div>
                      </div>
                      {expandedFAQ === faq.id ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      )}
                    </button>
                    <AnimatePresence>
                      {expandedFAQ === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-0">
                            <p className="text-sm text-muted-foreground pl-11">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                {filteredFAQs.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <HelpCircle className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p>No FAQs found matching your search</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid md:grid-cols-2 gap-4"
          >
            {/* Contact Options */}
            <div className="space-y-4">
              <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-outfit">Get in Touch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { icon: Headphones, label: 'Live Chat', desc: 'Chat with our support team', time: 'Available 24/7', action: 'Start Chat' },
                    { icon: Phone, label: 'Phone Support', desc: '+1 (888) 123-4567', time: 'Mon-Fri 9AM-6PM EST', action: 'Call Now' },
                    { icon: Mail, label: 'Email Support', desc: 'support@goiretreat.com', time: 'Response within 24h', action: 'Send Email' },
                  ].map((option, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <option.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{option.label}</p>
                        <p className="text-xs text-muted-foreground">{option.desc}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                          <Clock className="w-3 h-3" />
                          {option.time}
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="text-xs">
                        {option.action}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Response Time */}
              <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Average Response Time</p>
                    <p className="text-2xl font-outfit font-bold text-primary">Under 2 hours</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-outfit">Send a Message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Subject</label>
                  <Input
                    placeholder="What can we help you with?"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="bg-white/50"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea
                    placeholder="Describe your question or issue..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="bg-white/50 min-h-[120px]"
                  />
                </div>
                <Button onClick={handleSubmitContact} className="w-full gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'resources' && (
          <motion.div
            key="resources"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {resources.map((resource, i) => (
              <Card key={i} className="border-border/50 bg-white/50 backdrop-blur-sm hover:border-primary/30 transition-all cursor-pointer group">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <resource.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{resource.title}</h3>
                        <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Emergency Section */}
            <Card className="sm:col-span-2 border-red-200 bg-red-50/50">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-red-800">Emergency Support</h3>
                    <p className="text-sm text-red-600">For urgent safety concerns during your retreat</p>
                  </div>
                  <Button variant="destructive" size="sm">
                    Emergency Line
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
