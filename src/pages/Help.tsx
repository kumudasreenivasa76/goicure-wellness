import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  Search, 
  BookOpen, 
  Calendar, 
  CreditCard,
  Shield,
  MapPin,
  Users,
  Send,
  Building2,
  Briefcase,
  TrendingUp,
  MessageCircle,
  Mail,
  Phone,
  Clock,
  ChevronRight,
  Loader2
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import heroImage from '@/assets/hero-help-calm.jpg';

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'customers' | 'partners'>('customers');
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supportSections = [
    {
      id: 'getting-started',
      icon: BookOpen,
      title: 'Getting Started',
      count: 12,
      articles: [
        { q: 'What is GoiRetreat?', a: 'GoiRetreat is a global wellness platform connecting you to trusted retreats, hospitals, and clinics worldwide — with personalized support from discovery to recovery.' },
        { q: 'How does GoiRetreat work?', a: 'Browse verified wellness programs, compare options, book your experience, and receive ongoing support — including travel, accommodation, and post-care assistance.' },
        { q: 'How do I create an account?', a: 'Click Sign Up, enter your email or continue with Google/Apple, and verify your email to access your personalized dashboard.' },
        { q: 'Is GoiRetreat available globally?', a: 'Yes! We serve wellness travelers from over 60+ countries, with partner facilities across Asia, Europe, the Middle East, and the Americas.' },
        { q: 'What types of wellness programs are offered?', a: 'From detox and yoga retreats to advanced medical treatments, rehabilitation, and corporate wellness programs.' },
        { q: 'Are all retreats verified?', a: 'Yes. Each partner undergoes a 7-step verification covering licensing, hygiene, quality, and guest feedback standards.' }
      ]
    },
    {
      id: 'booking',
      icon: Calendar,
      title: 'Booking & Reservations',
      count: 18,
      articles: [
        { q: 'How do I make a booking?', a: 'Search for your retreat, select preferred dates, review inclusions, and complete payment. A confirmation email will follow instantly.' },
        { q: 'Can I modify my booking?', a: 'Log into your account → My Bookings → Modify or Reschedule. You can also contact us for concierge support.' },
        { q: 'Can I book for someone else?', a: 'Yes! Simply provide their name and contact details during checkout.' },
        { q: 'What documents do I need?', a: 'For medical programs: passport, visa, and health documents. For retreats: ID proof and booking confirmation.' },
        { q: 'Can I extend my stay?', a: 'Yes, contact our team to extend your stay or add services.' },
        { q: 'Can I pay a deposit?', a: 'Yes. For select programs, a 30–50% deposit is accepted with balance due before arrival.' }
      ]
    },
    {
      id: 'payments',
      icon: CreditCard,
      title: 'Payments & Refunds',
      count: 15,
      articles: [
        { q: 'What payment methods do you accept?', a: 'Visa, Mastercard, American Express, PayPal, bank transfer, and local gateways (Razorpay, Stripe, etc.).' },
        { q: 'Is my payment secure?', a: 'Yes — GoiRetreat uses PCI DSS Level 1 certified payment processors with end-to-end encryption.' },
        { q: 'Can I pay in installments?', a: 'Yes. Select wellness programs support 3–6 month payment plans.' },
        { q: 'How do I request a refund?', a: 'Visit My Bookings → Request Refund, select your booking, and choose a reason.' },
        { q: 'How long does a refund take?', a: 'Typically 5–10 business days, depending on your payment provider.' }
      ]
    },
    {
      id: 'account',
      icon: Users,
      title: 'Account Management',
      count: 10,
      articles: [
        { q: 'How do I reset my password?', a: 'Click Forgot Password on the login page and follow the reset link sent to your email.' },
        { q: 'How do I update my personal details?', a: 'Go to My Profile → Edit Details, and save changes.' },
        { q: 'Can I delete my account?', a: 'Yes, email privacy@goiretreat.com. Your data will be permanently removed within 7 days.' },
        { q: 'How do I manage notifications?', a: 'You can customize email, SMS, and push notifications in your profile settings.' }
      ]
    },
    {
      id: 'safety',
      icon: Shield,
      title: 'Safety & Security',
      count: 8,
      articles: [
        { q: 'How are partners verified?', a: 'Each partner undergoes a multi-level audit of medical licensing, hygiene standards, and guest feedback.' },
        { q: 'Are programs safe for solo travelers?', a: 'Yes, we carefully vet retreats and hospitals with 24/7 on-site assistance.' },
        { q: 'How is my data protected?', a: 'We comply with GDPR, HIPAA, and data privacy laws using AES-256 encryption.' },
        { q: 'How do I report an issue?', a: 'Submit a report via Support → Safety Concern. Urgent cases get same-day resolution.' }
      ]
    },
    {
      id: 'travel',
      icon: MapPin,
      title: 'Travel & Logistics',
      count: 14,
      articles: [
        { q: 'Do you assist with visa applications?', a: 'Yes, we provide visa assistance letters and coordination for most destinations.' },
        { q: 'Can GoiRetreat arrange airport transfers?', a: 'Yes, airport pickup and drop-off can be added during booking or upon request.' },
        { q: 'Do you offer travel insurance?', a: 'Yes, we can connect you with global travel insurance providers.' },
        { q: 'What if my flight is delayed?', a: 'Contact us — we\'ll inform your retreat and help reschedule transfers.' }
      ]
    }
  ];

  const partnerSections = [
    {
      id: 'partnership-setup',
      icon: Building2,
      title: 'Partnership Setup',
      count: 8,
      articles: [
        { q: 'How do I become a partner?', a: 'Click "List Your Retreat" and complete our partnership application. Our team reviews applications within 5-7 business days.' },
        { q: 'What are the requirements?', a: 'Partners must have valid business registration, appropriate certifications, liability insurance, and professional facilities.' },
        { q: 'Is there a fee to join?', a: 'No upfront fees. We operate on a commission-based model (15-20%) where we only earn when you receive bookings.' },
        { q: 'How long does verification take?', a: 'Typically 5-7 business days. We conduct thorough verification of licensing, facilities, and certifications.' }
      ]
    },
    {
      id: 'listing-management',
      icon: Briefcase,
      title: 'Listing Management',
      count: 10,
      articles: [
        { q: 'How do I create an effective listing?', a: 'Include high-quality photos, detailed program descriptions, clear pricing, and highlight unique aspects.' },
        { q: 'Can I update my listing?', a: 'Yes! Update your listing anytime through the partner dashboard. Changes take effect instantly.' },
        { q: 'How do I manage availability?', a: 'Use our calendar management system to set available dates and manage capacity with real-time sync.' },
        { q: 'Can I offer packages and add-ons?', a: 'Yes! Create different package tiers and optional add-ons like spa treatments or private sessions.' }
      ]
    },
    {
      id: 'payments-payouts',
      icon: CreditCard,
      title: 'Payments & Payouts',
      count: 9,
      articles: [
        { q: 'When do I receive payments?', a: 'Payments transfer to your account within 48 hours of guest check-in via bank transfer, PayPal, or other methods.' },
        { q: 'What is the commission structure?', a: 'Standard 15-20% commission based on partnership tier. Higher volume = lower rates.' },
        { q: 'Are there hidden fees?', a: 'No hidden fees! Only the transparent commission on completed bookings.' },
        { q: 'Can I see earnings in real-time?', a: 'Yes! Your partner dashboard shows real-time earnings, pending payouts, and complete transaction history.' }
      ]
    },
    {
      id: 'marketing-growth',
      icon: TrendingUp,
      title: 'Marketing & Growth',
      count: 8,
      articles: [
        { q: 'How does GoiRetreat promote my retreat?', a: 'SEO optimization, paid advertising, social media campaigns, email marketing, and curated collections.' },
        { q: 'Can I run special promotions?', a: 'Yes! Create limited-time offers, early-bird discounts, and seasonal promotions through your dashboard.' },
        { q: 'Do you feature top partners?', a: 'Top-rated retreats receive featured placement, promotional campaigns, and premium visibility.' },
        { q: 'Can I access booking analytics?', a: 'Yes! Comprehensive analytics on views, booking conversions, seasonal trends, and guest demographics.' }
      ]
    }
  ];


  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: contactForm.name,
          email: contactForm.email,
          subject: contactForm.subject,
          message: contactForm.message,
          status: 'pending'
        });

      if (error) throw error;
      
      toast.success('Message sent! Our team will respond within 24 hours.');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLiveChat = () => {
    toast.info('Live chat is coming soon! Please use email or phone for now.');
  };

  const handleCallUs = () => {
    window.location.href = 'tel:+18884642873';
  };

  const handleEmailUs = () => {
    window.location.href = 'mailto:hello@goiretreat.com';
  };

  const handlePopularTopic = (topic: string) => {
    setSearchQuery(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSections = activeTab === 'customers' ? supportSections : partnerSections;
  
  const filteredSections = searchQuery 
    ? currentSections.map(section => ({
        ...section,
        articles: section.articles.filter(article =>
          article.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(section => section.articles.length > 0)
    : currentSections;

  const WRAP = 'mx-auto w-full max-w-[1180px] px-5 md:px-8';
  const SOFT_SHADOW = 'shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]';
  const H2 = 'font-outfit text-[26px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[34px]';
  const popularTopics = ['Booking', 'Cancel', 'Refund', 'Deposit', 'Verified', 'Airport', 'Password', 'Partner'];
  const openSection = filteredSections.find((s) => s.id === activeSection) || filteredSections[0];
  const shownSections = searchQuery ? filteredSections : openSection ? [openSection] : [];
  const matchCount = filteredSections.reduce((sum, s) => sum + s.articles.length, 0);

  return (
    <div className="min-h-screen bg-white font-jakarta text-neutral-800">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/80 to-white" />
        <div className={`${WRAP} relative py-16 text-center md:py-24`}>
          <span className="inline-flex rounded-full border border-[#174D3A]/15 bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-[#174D3A] backdrop-blur-md">Help centre</span>
          <h1 className="mt-5 font-outfit text-[40px] font-semibold leading-[1.08] tracking-tight text-[#0F2F25] md:text-[56px]">How can we help?</h1>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-neutral-700">Search the answers below, or send us a message and a person will reply.</p>

          <div className={`mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-full border border-white/70 bg-white/85 py-2 pl-6 pr-2 backdrop-blur-xl ${SOFT_SHADOW}`}>
            <Search className="h-5 w-5 flex-shrink-0 text-neutral-400" />
            <input
              type="search"
              aria-label="Search help"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type a word, like refund or deposit"
              className="h-12 w-full bg-transparent text-base text-neutral-900 outline-none placeholder:text-neutral-400"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="rounded-full px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100">Clear</button>
            )}
          </div>

          <div className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2">
            {popularTopics.map((topic) => (
              <button key={topic} type="button" onClick={() => setSearchQuery(topic)}
                className="rounded-full border border-neutral-200 bg-white/80 px-3.5 py-1.5 text-sm text-neutral-700 backdrop-blur-md transition-colors hover:border-[#174D3A] hover:text-[#174D3A]">
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Answers */}
      <section className="pb-16 md:pb-24">
        <div className={WRAP}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1 shadow-sm">
              {([['customers', 'For travelers'], ['partners', 'For retreat hosts']] as const).map(([id, label]) => (
                <button key={id} type="button" aria-pressed={activeTab === id}
                  onClick={() => { setActiveTab(id); setActiveSection(null); }}
                  className={`rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${activeTab === id ? 'bg-[#174D3A] text-white' : 'text-neutral-600 hover:text-neutral-900'}`}>
                  {label}
                </button>
              ))}
            </div>
            {searchQuery && <p className="text-[15px] text-neutral-600">{matchCount} {matchCount === 1 ? 'answer' : 'answers'} for "{searchQuery}"</p>}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[300px_1fr]">
            <nav aria-label="Help topics" className="lg:sticky lg:top-24 lg:self-start">
              <ul className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
                {filteredSections.map((section) => {
                  const Icon = section.icon;
                  const isOpen = !searchQuery && openSection?.id === section.id;
                  return (
                    <li key={section.id} className="flex-shrink-0">
                      <button type="button" onClick={() => { setActiveSection(section.id); if (searchQuery) setSearchQuery(''); }} aria-current={isOpen}
                        className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${isOpen ? 'border-[#174D3A] bg-[#EAF2EA]' : 'border-neutral-200/80 bg-white hover:border-neutral-300'}`}>
                        <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-[0px] ${isOpen ? 'bg-[#174D3A]' : 'bg-[#EAF2EA]'}`}>
                          <Icon className={`h-5 w-5 ${isOpen ? 'text-white' : 'text-[#174D3A]'}`} />
                        </span>
                        <span className="block">
                          <span className="block whitespace-nowrap text-[15px] font-semibold text-[#0F2F25]">{section.title}</span>
                          <span className="block text-[13px] text-neutral-500">{section.articles.length} {section.articles.length === 1 ? 'answer' : 'answers'}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-8">
              {shownSections.length === 0 && (
                <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#F6F8F5] px-6 py-12 text-center">
                  <p className="font-outfit text-xl font-semibold text-[#0F2F25]">No answers found</p>
                  <p className="mx-auto mt-1 max-w-sm text-[15px] leading-relaxed text-neutral-600">Try a different word, or send us your question below.</p>
                  <Button asChild className="mt-5 h-11 rounded-full bg-[#174D3A] px-6 text-[15px] font-medium text-white hover:bg-[#123E2F]">
                    <a href="#contact" className="text-[15px]">Ask us directly</a>
                  </Button>
                </div>
              )}
              {shownSections.map((section) => (
                <div key={section.id}>
                  <h2 className={H2}>{section.title}</h2>
                  <Accordion type="single" collapsible className="mt-5 space-y-3">
                    {section.articles.map((article, index) => (
                      <AccordionItem key={article.q} value={`${section.id}-${index}`} className={`rounded-2xl border border-neutral-200/80 bg-white px-5 md:px-6 ${SOFT_SHADOW}`}>
                        <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#0F2F25] hover:no-underline md:text-[17px]">{article.q}</AccordionTrigger>
                        <AccordionContent>
                          <p className="pb-1 text-[15px] leading-relaxed text-neutral-600 md:text-base">{article.a}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 bg-[#F4F8F5] py-16 md:py-24">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14`}>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]">Still need help?</p>
            <h2 className={`${H2} mt-3`}>Talk to a person</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-neutral-600">Choose whichever is easiest for you.</p>

            <div className="mt-7 space-y-3">
              <button type="button" onClick={handleEmailUs} className={`flex w-full items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white p-4 text-left ${SOFT_SHADOW}`}>
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]"><Mail className="h-5 w-5 text-[#174D3A]" /></span>
                <span className="block flex-1">
                  <span className="block font-outfit text-[17px] font-semibold text-[#0F2F25]">Email us</span>
                  <span className="block text-sm text-neutral-600">hello@goiretreat.com · reply within 24 hours</span>
                </span>
                <ChevronRight className="h-4 w-4 text-neutral-400" />
              </button>
              <button type="button" onClick={handleCallUs} className={`flex w-full items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white p-4 text-left ${SOFT_SHADOW}`}>
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]"><Phone className="h-5 w-5 text-[#174D3A]" /></span>
                <span className="block flex-1">
                  <span className="block font-outfit text-[17px] font-semibold text-[#0F2F25]">Call us</span>
                  <span className="block text-sm text-neutral-600">+1 888-RETREAT · Monday to Friday, 9am to 6pm</span>
                </span>
                <ChevronRight className="h-4 w-4 text-neutral-400" />
              </button>
              <button type="button" onClick={handleLiveChat} className={`flex w-full items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white p-4 text-left ${SOFT_SHADOW}`}>
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]"><MessageCircle className="h-5 w-5 text-[#174D3A]" /></span>
                <span className="block flex-1">
                  <span className="block font-outfit text-[17px] font-semibold text-[#0F2F25]">Live chat</span>
                  <span className="block text-sm text-neutral-600">Coming soon</span>
                </span>
                <ChevronRight className="h-4 w-4 text-neutral-400" />
              </button>
            </div>
          </div>

          <form onSubmit={handleFormSubmit} className="rounded-[24px] border border-white/70 bg-white/90 p-6 shadow-[0_2px_4px_rgba(16,24,40,0.05),0_30px_60px_-28px_rgba(16,24,40,0.35)] backdrop-blur-xl md:p-8">
            <h3 className="font-outfit text-[22px] font-semibold text-[#0F2F25]">Send us a message</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-neutral-600">Tell us what you need and we will answer by email.</p>
            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="help-name" className="text-[13px] font-medium text-neutral-800">Your name</Label>
                  <Input id="help-name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="mt-1.5 h-12 rounded-xl text-[15px]" maxLength={100} required />
                </div>
                <div>
                  <Label htmlFor="help-email" className="text-[13px] font-medium text-neutral-800">Your email</Label>
                  <Input id="help-email" type="email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="mt-1.5 h-12 rounded-xl text-[15px]" maxLength={255} required />
                </div>
              </div>
              <div>
                <Label htmlFor="help-subject" className="text-[13px] font-medium text-neutral-800">Subject</Label>
                <Input id="help-subject" value={contactForm.subject} onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })} className="mt-1.5 h-12 rounded-xl text-[15px]" maxLength={150} required />
              </div>
              <div>
                <Label htmlFor="help-message" className="text-[13px] font-medium text-neutral-800">Your message</Label>
                <Textarea id="help-message" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="mt-1.5 min-h-[130px] resize-none rounded-xl text-[15px]" maxLength={1000} required />
              </div>
            </div>
            <Button type="submit" disabled={isSubmitting} className="mt-5 h-12 w-full rounded-full bg-[#174D3A] text-base font-medium text-white hover:bg-[#123E2F]">
              {isSubmitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…</>) : (<>Send message <Send className="ml-2 h-4 w-4" /></>)}
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Help;
