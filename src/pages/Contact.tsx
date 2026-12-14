import { useState } from 'react';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  MessageCircle,
  Globe,
  Users,
  Building,
  Sparkles,
  CheckCircle2,
  HeartHandshake,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useNavigate } from 'react-router-dom';

// Form validation schema
const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z.string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  phone: z.string()
    .trim()
    .max(20, { message: "Phone number must be less than 20 characters" })
    .optional(),
  category: z.string().optional(),
  subject: z.string()
    .trim()
    .max(200, { message: "Subject must be less than 200 characters" })
    .optional(),
  message: z.string()
    .trim()
    .min(10, { message: "Message must be at least 10 characters" })
    .max(2000, { message: "Message must be less than 2000 characters" })
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate form data
      contactSchema.parse(contactForm);
      
      // Clear any previous errors
      setErrors({});

      // Here you would normally send the data to your backend
      // For now, we'll just show a success message
      toast({
        title: "Message sent successfully!",
        description: "Our wellness concierge team will reach out to you shortly.",
      });
      
      // Reset form
      setContactForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        category: '',
        message: ''
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Set validation errors
        const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof ContactFormData] = err.message;
          }
        });
        setErrors(newErrors);
        
        toast({
          title: "Validation error",
          description: "Please check the form for errors and try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handlePhoneCall = () => {
    window.open('tel:+1-800-464-7387', '_self'); // GOIRETREAT
  };

  const handleEmailContact = () => {
    const subject = encodeURIComponent("Inquiry from GoiRetreat Website");
    window.open(`mailto:hello@goiretreat.com?subject=${subject}`, '_self');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (800) RETREAT",
      action: handlePhoneCall,
      clickable: true
    },
    {
      icon: Mail,
      title: "Email",
      value: "hello@goiretreat.com",
      action: handleEmailContact,
      clickable: true
    },
    {
      icon: MapPin,
      title: "Address",
      value: "San Francisco, California",
      clickable: false
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Monday – Friday: 9 AM – 6 PM PST",
      clickable: false
    }
  ];

  const quickLinks = [
    {
      icon: Users,
      title: "For Travelers",
      description: "Discover your perfect wellness experience",
      action: () => navigate('/search')
    },
    {
      icon: Building,
      title: "For Partners",
      description: "Join our trusted global network of wellness and healthcare providers",
      action: () => navigate('/list-your-retreat')
    },
    {
      icon: HelpCircle,
      title: "Support Center",
      description: "Access help, guidance, and answers anytime",
      action: () => navigate('/help')
    },
    {
      icon: Globe,
      title: "About GoiRetreat",
      description: "Learn more about our mission to make wellness accessible worldwide",
      action: () => navigate('/about')
    }
  ];

  const faqs = [
    {
      question: "How do I book a wellness retreat?",
      answer: "Browse our curated retreats, select your preferred destination and dates, and complete your booking. Our concierge team will assist you through every detail—from arrival to rejuvenation."
    },
    {
      question: "Are GoiRetreat wellness partners verified?",
      answer: "Absolutely. Each partner undergoes a multi-step vetting process to ensure world-class quality, safety, and authenticity in every experience."
    },
    {
      question: "What's included in corporate wellness programs?",
      answer: "Corporate wellness packages include premium accommodations, nourishing meals, expert-led sessions, immersive activities, and personalized modules tailored to your organization's goals."
    },
    {
      question: "Can I cancel or modify my booking?",
      answer: "Yes. We offer flexible and transparent cancellation options. Policies vary by partner and program, but our team will ensure a smooth and supportive process."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary via-primary to-accent overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545389336-cf090694435e?w=1600&q=80')] bg-cover bg-center opacity-10" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <Badge className="mb-4 bg-white/20 hover:bg-white/30 text-white border-white/30 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              GET IN TOUCH
            </Badge>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Ready to Begin Your
              <span className="block mt-2">Wellness Journey?</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Whether you're exploring a rejuvenating retreat or seeking partnership opportunities, 
              our team is here to guide you every step of the way.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Phone className="w-6 h-6 text-primary" />
                Contact Information
              </h2>
              
              <div className="space-y-3">
                {contactInfo.map((info, index) => (
                  info.clickable ? (
                    <button
                      key={index}
                      onClick={info.action}
                      className="w-full flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all hover:shadow-md hover:-translate-y-1 text-left group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground">{info.title}</p>
                        <p className="text-foreground font-medium">{info.value}</p>
                      </div>
                    </button>
                  ) : (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-muted-foreground">{info.title}</p>
                        <p className="text-foreground font-medium text-sm">{info.value}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-primary" />
                  Quick Links
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={link.action}
                    className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-all text-left group"
                  >
                    <link.icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-semibold text-sm group-hover:text-primary transition-colors">{link.title}</p>
                      <p className="text-xs text-muted-foreground">{link.description}</p>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-2 shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Have a question or need personalized guidance? Fill out the form below and our wellness concierge team will reach out shortly.
                </p>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <Label htmlFor="name" className="text-sm font-semibold">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input 
                        id="name" 
                        placeholder="Your full name" 
                        className="mt-2"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive mt-1">{errors.name}</p>
                      )}
                    </div>
                    
                    {/* Email */}
                    <div>
                      <Label htmlFor="email" className="text-sm font-semibold">
                        Email Address <span className="text-destructive">*</span>
                      </Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="your@email.com" 
                        className="mt-2"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive mt-1">{errors.email}</p>
                      )}
                    </div>
                    
                    {/* Phone */}
                    <div>
                      <Label htmlFor="phone" className="text-sm font-semibold">
                        Phone Number
                      </Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+1 (555) 123-4567" 
                        className="mt-2"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      />
                      {errors.phone && (
                        <p className="text-xs text-destructive mt-1">{errors.phone}</p>
                      )}
                    </div>
                    
                    {/* Inquiry Type */}
                    <div>
                      <Label htmlFor="category" className="text-sm font-semibold">
                        Inquiry Type
                      </Label>
                      <Select 
                        value={contactForm.category} 
                        onValueChange={(value) => setContactForm({...contactForm, category: value})}
                      >
                        <SelectTrigger className="mt-2 bg-background">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent className="bg-background z-50">
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="booking">Booking Support</SelectItem>
                          <SelectItem value="partner">Partner Interest</SelectItem>
                          <SelectItem value="corporate">Corporate Wellness</SelectItem>
                          <SelectItem value="technical">Technical Support</SelectItem>
                          <SelectItem value="media">Media & Press</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {/* Subject */}
                  <div>
                    <Label htmlFor="subject" className="text-sm font-semibold">
                      Subject
                    </Label>
                    <Input 
                      id="subject" 
                      placeholder="Brief subject line" 
                      className="mt-2"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    />
                    {errors.subject && (
                      <p className="text-xs text-destructive mt-1">{errors.subject}</p>
                    )}
                  </div>
                  
                  {/* Message */}
                  <div>
                    <Label htmlFor="message" className="text-sm font-semibold">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us how we can help you..." 
                      className="mt-2"
                      rows={6}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive mt-1">{errors.message}</p>
                    )}
                  </div>
                  
                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full hover:shadow-lg transition-all group"
                  >
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              <HelpCircle className="w-4 h-4 mr-2" />
              FAQ
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Quick answers to the most common inquiries
            </p>
          </div>
          
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border-2 rounded-lg px-6 bg-card hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <AccordionTrigger className="text-left font-bold hover:text-primary">
                  <span className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <span>{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-8 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Bottom CTA */}
        <Card className="mt-16 border-2 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-8 text-center">
            <HeartHandshake className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our wellness concierge team is available to provide personalized guidance and support. 
              Reach out anytime—we're here to help you find your perfect wellness experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" onClick={handlePhoneCall} className="group">
                <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Call Us Now
              </Button>
              <Button size="lg" variant="outline" onClick={handleEmailContact} className="group">
                <Mail className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Email Us
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
