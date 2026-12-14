import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, BarChart3, Check, Globe, LifeBuoy, Quote, Car, Gift, Leaf, Package, Palette, QrCode, ScanLine, Send, Shirt, ShoppingBag, Sparkles, UserCheck, Users, Utensils, Wallet, X } from "lucide-react";
import { cn } from "@/lib/utils";
import AutomationDemo from "@/components/partner/AutomationDemo";
import AddOnServices from "@/components/partner/AddOnServices";
import { toast } from "sonner";

// Images
import partnerHeroImage from "@/assets/partner-hero-new.jpg";
import partnerDashboardImage from "@/assets/partner-dashboard-real.jpg";
import retreatYogaImage from "@/assets/retreat-gallery-yoga.jpg";
import retreatAyurvedaImage from "@/assets/retreat-gallery-ayurveda.jpg";
import retreatMeditationImage from "@/assets/retreat-gallery-meditation.jpg";
import retreatSpaImage from "@/assets/retreat-gallery-spa.jpg";
import retreatDetoxImage from "@/assets/retreat-gallery-detox.jpg";
import retreatCorporateImage from "@/assets/retreat-gallery-corporate.jpg";
import testimonialSarahImage from "@/assets/testimonial-sarah.jpg";
import testimonialMichaelImage from "@/assets/testimonial-michael.jpg";
import testimonialEmmaImage from "@/assets/testimonial-emma.jpg";

const merchItems = ["T-shirts and hoodies", "Yoga mats", "Tote bags", "Water bottles", "Journals", "Candles and oils", "Tea blends", "Welcome kits"];
const merchSides = [
  {
    icon: ShoppingBag,
    eyebrow: "For guests",
    title: "Guests Can Buy",
    text: "Guests can add your merchandise when they book, or buy it during their stay.",
    steps: [
      "Your items show as add-ons on the booking page.",
      "Guests pick what they want and pay with their booking.",
      "During the stay, they can buy more by showing their QR guest pass.",
      "Items are handed over at check-in or at your front desk.",
    ],
  },
  {
    icon: Shirt,
    eyebrow: "For retreats",
    title: "We Design It and Get It Made",
    text: "You tell us what you want. Our team does the design, the making and the delivery.",
    steps: [
      "Choose the products you want and send us your logo and colours.",
      "We design them for your retreat and show you a preview.",
      "Once you approve, we get them made and delivered to you.",
      "You set the selling price for your guests.",
    ],
  },
  {
    icon: Leaf,
    eyebrow: "Sustainable",
    title: "Made With Care for the Planet",
    text: "Merchandise should match what a wellness retreat stands for.",
    steps: [
      "Sustainable materials wherever we can use them.",
      "Made in small batches, so less goes to waste.",
      "All packaging is biodegradable.",
      "Products made to last, not to be thrown away.",
    ],
  },
];

const WRAP = "mx-auto w-full max-w-[1180px] px-5 md:px-8";
const SECTION = "py-16 md:py-24";
const EYEBROW = "text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]";
const H2 = "font-outfit text-[28px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[36px]";
const SOFT_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]";
const LIFT = "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_22px_40px_-18px_rgba(16,24,40,0.3)]";
const GREEN_BUTTON = "rounded-full bg-[#174D3A] text-white hover:bg-[#123E2F]";
const TEXT_LINK = "inline-flex items-center gap-1 text-[15px] font-medium text-[#174D3A] hover:underline";

const ListYourRetreat = () => {
  const navigate = useNavigate();
  
  const [callForm, setCallForm] = useState({
    name: "",
    email: "",
    retreatName: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCallFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!callForm.name.trim() || !callForm.email.trim()) {
      toast.error("Please fill in your name and email");
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(callForm.email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Thank you! We'll be in touch within 24 hours to schedule your call.");
    setCallForm({ name: "", email: "", retreatName: "", message: "" });
    setIsSubmitting(false);
  };

  const stats = [
    { value: "1M+", label: "Annual Visitors" },
    { value: "80+", label: "Countries" },
    { value: "500+", label: "Partners" },
    { value: "4.2x", label: "Avg ROI" }
  ];

  const retreatCategories = [
    { image: retreatYogaImage, title: "Yoga Retreats", count: "120+" },
    { image: retreatAyurvedaImage, title: "Ayurveda", count: "85+" },
    { image: retreatMeditationImage, title: "Meditation", count: "95+" },
    { image: retreatSpaImage, title: "Spa & Wellness", count: "60+" },
    { image: retreatDetoxImage, title: "Detox Programs", count: "70+" },
    { image: retreatCorporateImage, title: "Corporate", count: "45+" }
  ];

  const benefits = [
    { title: "Global Reach", description: "Access wellness travelers from 80+ countries actively searching for retreats.", image: retreatYogaImage },
    { title: "Zero Upfront Costs", description: "No subscription fees. Pay only a commission on confirmed bookings.", image: retreatAyurvedaImage },
    { title: "Qualified Leads", description: "Connect with pre-qualified travelers ready to book their wellness journey.", image: retreatMeditationImage },
    { title: "Full Support", description: "We handle guest inquiries, travel logistics, and booking coordination.", image: retreatSpaImage },
    { title: "Analytics Dashboard", description: "Track bookings, revenue, and guest demographics in real-time.", image: retreatDetoxImage },
    { title: "Success Manager", description: "Dedicated account manager to optimize your listing and strategy.", image: retreatCorporateImage }
  ];

  const pricingPlans = [
    { 
      name: "Starter", 
      commission: "15%", 
      description: "For new retreat centers", 
      features: ["Up to 10 bookings/month", "Standard placement", "Email support", "Payment processing", "Monthly reports"], 
      ideal: "New Retreats" 
    },
    { 
      name: "Professional", 
      commission: "12%", 
      description: "For growing retreats", 
      features: ["Up to 50 bookings/month", "Enhanced visibility", "Priority support", "Advanced analytics", "Marketing tools", "Success manager"], 
      ideal: "Growing Retreats", 
      highlighted: true 
    },
    { 
      name: "Enterprise", 
      commission: "10%", 
      description: "For large operations", 
      features: ["Unlimited bookings", "Premium placement", "24/7 VIP support", "API integrations", "White-label options", "Strategy reviews"], 
      ideal: "Large Operations" 
    }
  ];

  const marketingPlans = [
    { 
      name: "Growth", 
      price: "$149", 
      period: "/month",
      description: "Increase visibility and reach", 
      features: ["Featured homepage placement", "Social media promotion 2x/month", "Email newsletter inclusion", "SEO-optimized listing", "Priority search ranking"], 
      ideal: "Growing Retreats"
    },
    { 
      name: "Accelerate", 
      price: "$349", 
      period: "/month",
      description: "Maximum market exposure", 
      features: ["Everything in Growth", "Dedicated landing page", "Google & Meta ads", "Influencer access", "Monthly strategy calls", "A/B tested campaigns"], 
      ideal: "Established Retreats",
      highlighted: true
    },
    { 
      name: "Premium", 
      price: "$699", 
      period: "/month",
      description: "White-glove marketing", 
      features: ["Everything in Accelerate", "Quarterly video production", "PR & media outreach", "Dedicated marketing manager", "Competitor analysis", "VIP placement guarantee"], 
      ideal: "Premium Retreats"
    }
  ];

  const testimonials = [
    { 
      image: testimonialSarahImage,
      quote: "Within three months, our bookings increased by 340%. The platform brought us guests from countries we never reached before.", 
      author: "Sarah Chen", 
      role: "Founder, Ananda Wellness Village",
      location: "Ubud, Bali"
    },
    { 
      image: testimonialMichaelImage,
      quote: "The analytics dashboard helped us optimize pricing strategy, resulting in 28% higher revenue per booking.", 
      author: "Michael Torres", 
      role: "Director, Mountain Spirit Retreat",
      location: "Sedona, Arizona"
    },
    { 
      image: testimonialEmmaImage,
      quote: "Having a dedicated success manager who understands wellness made all the difference in our positioning.", 
      author: "Emma Larsson", 
      role: "Owner, Nordic Wellness Center",
      location: "Stockholm, Sweden"
    }
  ];

  const faqs = [
    { q: "What costs are involved?", a: "Listing is completely free. No setup fees or subscriptions. You only pay a commission (10-15%) on confirmed bookings." },
    { q: "How long does onboarding take?", a: "The application takes 15-20 minutes. Our team reviews submissions within 24-48 hours, then you go live immediately." },
    { q: "What types of retreats do you accept?", a: "Yoga, meditation, wellness resorts, Ayurveda, fitness camps, corporate venues, spa resorts, and detox programs that meet our quality standards." },
    { q: "How does payment work?", a: "Guest payments are processed securely. Partner payouts are issued within 7 days after check-out via bank transfer, PayPal, or Stripe." },
    { q: "Can I manage multiple properties?", a: "Yes, our Enterprise tier supports multi-property management with unified dashboard and consolidated reporting." }
  ];

  const challenges = [
    "Enquiries pile up and good ones slip through the cracks",
    "Support teams that never take the time to understand what you offer",
    "Quiet months when bookings drop",
    "No time left to grow your programmes",
    "Bank transfers and payments that are hard to follow",
    "Too much to figure out on your own",
  ];

  const solutions = [
    "Every enquiry in one inbox, so nothing gets missed",
    "A success manager who learns how your retreat works",
    "Campaign tools to help fill the quiet months",
    "Bookings, calendar and reviews handled in one dashboard",
    "Payments processed for you, paid out within 7 days of check-out",
    "A short application and a team to guide you through it",
  ];

  const reasons = [
    {
      title: "We Invest in Your Success",
      text: "Dedicated success managers who understand the wellness industry and help you get the most from your listing.",
    },
    {
      title: "Quality Over Quantity",
      text: "We choose our retreats carefully, so travelers find the best experiences and you get qualified leads.",
    },
    {
      title: "Transparent Partnership",
      text: "No hidden fees and no complicated contracts. A simple commission that only applies when you get a booking.",
    },
  ];

  const benefitIcons = [Globe, Wallet, Users, LifeBuoy, BarChart3, UserCheck];

  const payments = [
    { title: "Zero subscription fees", text: "No hidden charges or monthly commitments. You only pay when you earn." },
    { title: "Fast, reliable payouts", text: "Paid to your bank account or PayPal within 7 days of check-out." },
    { title: "Hassle-free processing", text: "We handle payment logistics, refunds and currency conversions for you." },
  ];

  const dashboardPoints = [
    "Real-time booking management",
    "Revenue and occupancy analytics",
    "Direct guest messaging",
    "Availability calendar",
    "Review management",
  ];

  const guestPackages = [
    {
      name: "Basic Retreat Package",
      tag: "Base package",
      text: "The essentials for a good stay.",
      items: ["Accommodation", "Standard meals", "Retreat sessions", "Welcome kit"],
    },
    {
      name: "Premium Retreat Package",
      tag: "Everything in Basic, plus",
      text: "More care and more time for each guest.",
      items: ["Spa sessions", "Premium meals", "Wellness consultation", "Private activities"],
    },
    {
      name: "Luxury Retreat Package",
      tag: "Fully personal",
      text: "A private stay planned around one guest.",
      items: ["Private accommodation", "Personalized wellness plan", "Exclusive experiences", "Airport transfers", "Concierge service"],
    },
  ];

  const addOns = [
    { icon: Package, title: "Welcome kits", text: "Robes, skincare, candles, journals and wellness kits." },
    { icon: Leaf, title: "Wellness products", text: "Yoga mats, meditation cushions, essential oils and accessories." },
    { icon: Utensils, title: "Food and beverages", text: "Meal upgrades, detox juices, snacks and personalized diets." },
    { icon: Sparkles, title: "Extra experiences", text: "Massage, yoga classes, sound healing and private sessions." },
    { icon: Car, title: "Travel services", text: "Airport pickup, local transportation and excursions." },
    { icon: Shirt, title: "Merchandise", text: "Branded clothing, gift boxes and retreat souvenirs." },
  ];

  const qrSteps = [
    "Guest books a retreat.",
    "They get a booking confirmation with their QR code.",
    "The code arrives by email and in the GoiRetreat app.",
    "Guest arrives at the retreat.",
    "You scan the QR code.",
    "Check-in is done.",
    "The guest can now see their itinerary and everything they bought.",
  ];

  const qrUses = [
    "Check-in and check-out",
    "Session attendance",
    "Meal and activity access",
    "Spa appointment checks",
    "Guest identity and booking checks",
    "Digital guest pass",
    "Emergency contact details",
  ];

  const hostLevels = ["Explorer Host", "Growth Host", "Elite Host", "Signature Host"];

  const rewardPoints = [
    "Points for bookings, good reviews and referring other hosts",
    "Monthly challenges and achievements",
    "Fund your own offers for returning guests",
    "Host points and guest points are kept in separate wallets",
  ];

  const brandingPoints = [
    "Your own mini site with a choice of themes",
    "Brochures made with your photos, or upload your own",
    "Branded welcome kits, merchandise and gift boxes as add-ons",
    "Messages and campaigns sent in your retreat's name",
  ];

  const goToForm = () => document.getElementById("book-a-call")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-white font-jakarta text-neutral-800">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={partnerHeroImage} alt="A retreat centre at sunrise" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/20" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
        <div className={cn(WRAP, "relative pb-36 pt-20 md:pb-44 md:pt-28")}>
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#174D3A]/15 bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-[#174D3A] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#174D3A] text-[0px]" />
              Partner Program
            </span>
            <h1 className="mt-5 font-outfit text-[40px] font-semibold leading-[1.08] tracking-tight text-[#0F2F25] md:text-[58px]">
              List Your Retreat With Us
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] leading-relaxed text-neutral-700 md:text-lg">
              Reach millions of wellness travelers worldwide. Zero upfront costs, transparent pricing, dedicated support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className={cn(GREEN_BUTTON, "h-12 px-7 text-[15px] font-medium", SOFT_SHADOW)} onClick={() => navigate("/partner/onboard")}>
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-full border-neutral-300 bg-white/70 px-7 text-[15px] font-medium text-[#0F2F25] backdrop-blur-md hover:bg-white"
                onClick={goToForm}
              >
                Book a Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="relative z-10 -mt-20 md:-mt-24">
        <div className={WRAP}>
          <div className={cn("grid grid-cols-2 gap-y-6 rounded-[24px] border border-white/70 bg-white/80 px-4 py-7 backdrop-blur-xl md:grid-cols-4 md:px-8", SOFT_SHADOW)}>
            {stats.map((stat, i) => (
              <div key={stat.label} className={cn("text-center", i > 0 && "md:border-l md:border-neutral-200")}>
                <div className="font-outfit text-[30px] font-semibold leading-none text-[#174D3A] md:text-[36px]">{stat.value}</div>
                <div className="mt-2 text-sm text-neutral-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className={SECTION}>
        <div className={cn(WRAP, "grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
          <div>
            <p className={EYEBROW}>Our vision</p>
            <h2 className={cn(H2, "mt-3")}>Let's Fill Your Retreats Together</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-[17px]">
              We believe every wellness retreat deserves to be discovered. Our mission is to connect passionate retreat
              owners with travelers seeking transformation, creating meaningful experiences that change lives.
            </p>
            <button type="button" className={cn(TEXT_LINK, "mt-6")} onClick={() => navigate("/partner/onboard")}>
              Start your listing
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="relative">
            <div className={cn("overflow-hidden rounded-[24px]", SOFT_SHADOW)}>
              <img src={retreatYogaImage} alt="Guests practising yoga at a retreat" className="aspect-[4/3] h-full w-full object-cover" />
            </div>
            <div className={cn("absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-white md:block", SOFT_SHADOW)}>
              <img src={retreatMeditationImage} alt="" className="aspect-square h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Listening */}
      <section className={cn(SECTION, "bg-[#F6F8F5]")}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>Listening</p>
            <h2 className={cn(H2, "mt-3")}>We Talk With Partners Every Day. And We Listen.</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              We care about understanding your challenges, so we are always in conversation with retreat owners like you.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className={cn("rounded-2xl border border-[#F1D5D0] bg-[#FDF5F3] p-6 md:p-7", SOFT_SHADOW)}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8DDD8] text-[0px]">
                  <X className="h-4 w-4 text-[#B4432F]" />
                </span>
                <h3 className="font-outfit text-lg font-semibold text-[#8E2F1F]">Retreat challenges</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {challenges.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-neutral-700">
                    <X className="mt-1 h-4 w-4 flex-shrink-0 text-[#C2523D]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn("rounded-2xl border border-[#CFE3D6] bg-[#F1F8F3] p-6 md:p-7", SOFT_SHADOW)}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5EBDD] text-[0px]">
                  <Check className="h-4 w-4 text-[#174D3A]" />
                </span>
                <h3 className="font-outfit text-lg font-semibold text-[#174D3A]">Retreat solutions</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {solutions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-neutral-700">
                    <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="font-cormorant text-[26px] italic leading-snug text-[#0F2F25] md:text-[30px]">
              We've been there. That's why we built something different.
            </p>
            <Button className={cn(GREEN_BUTTON, "mt-5 h-11 px-6 text-[15px] font-medium")} onClick={goToForm}>
              Let's Talk About Your Retreat
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className={SECTION}>
        <div className={cn(WRAP, "grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16")}>
          <div>
            <p className={EYEBROW}>Why work with us</p>
            <h2 className={cn(H2, "mt-3")}>We're Not Just a Listing Site</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              We're your partner in growing your retreat business. From the moment you join, you work with a team that
              cares about your success.
            </p>
          </div>
          <div className="space-y-4">
            {reasons.map((item, i) => (
              <div key={item.title} className={cn("flex gap-5 rounded-2xl border border-neutral-200/80 bg-white p-5 md:p-6", SOFT_SHADOW, LIFT)}>
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#EAF2EA] font-outfit text-[15px] font-semibold text-[#174D3A]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-outfit text-[17px] font-semibold text-[#0F2F25]">{item.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-neutral-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreats we feature */}
      <section className={cn(SECTION, "bg-[#F6F8F5]")}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>Retreats We Feature</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">The kinds of retreats our partners run.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {retreatCategories.map((cat) => (
              <div key={cat.title} className={cn("group relative aspect-[3/4] overflow-hidden rounded-2xl", SOFT_SHADOW, LIFT)}>
                <img src={cat.image} alt={cat.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-outfit text-[15px] font-semibold leading-tight text-white">{cat.title}</p>
                  <p className="mt-1 text-xs text-white/80">{cat.count} partners</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why partner with us */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>Why Partner With Us</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">Everything you need to grow your retreat business.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = benefitIcons[i];
              return (
                <div key={b.title} className={cn("rounded-2xl border border-neutral-200/80 bg-white p-6", SOFT_SHADOW, LIFT)}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]">
                    <Icon className="h-5 w-5 text-[#174D3A]" />
                  </span>
                  <h3 className="mt-4 font-outfit text-[17px] font-semibold text-[#0F2F25]">{b.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{b.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages and add-ons */}
      <section className={cn(SECTION, "bg-[#F6F8F5]")}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>Packages and add-ons</p>
            <h2 className={cn(H2, "mt-3")}>Sell More Than a Room</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Build your own packages, then let guests add the extras they want when they book.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
            {guestPackages.map((pkg, i) => (
              <div key={pkg.name} className={cn("flex flex-col rounded-2xl border border-neutral-200/80 bg-white p-6 md:p-7", SOFT_SHADOW, LIFT)}>
                <span className="self-start rounded-full bg-[#EAF2EA] px-2.5 py-0.5 text-xs font-medium text-[#174D3A]">{pkg.tag}</span>
                <h3 className="mt-3 font-outfit text-xl font-semibold text-[#0F2F25]">{pkg.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{pkg.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                      {item}
                    </li>
                  ))}
                </ul>
                {i === 0 && <p className="mt-auto pt-5 text-[13px] text-neutral-500">You set the name, price and what goes in each package.</p>}
              </div>
            ))}
          </div>

          <h3 className="mt-14 text-center font-outfit text-[22px] font-semibold text-[#0F2F25]">Add-ons guests can buy</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((a) => (
              <div key={a.title} className={cn("flex gap-4 rounded-2xl border border-neutral-200/80 bg-white p-5", SOFT_SHADOW)}>
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]">
                  <a.icon className="h-5 w-5 text-[#174D3A]" />
                </span>
                <div>
                  <p className="font-outfit text-[16px] font-semibold text-[#0F2F25]">{a.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR check-in */}
      <section className={SECTION}>
        <div className={cn(WRAP, "grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16")}>
          <div>
            <p className={EYEBROW}>QR guest check-in</p>
            <h2 className={cn(H2, "mt-3")}>One Scan and Your Guest Is Checked In</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Every booking comes with its own guest QR code. No paper lists, no searching for names at the door.
            </p>
            <ol className="mt-7 space-y-3">
              {qrSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 text-[15px] leading-relaxed text-neutral-700">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#174D3A] text-[13px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-[15px]">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className={cn("mx-auto max-w-[360px] rounded-[26px] border border-neutral-200/80 bg-white p-6", SOFT_SHADOW)}>
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]">Digital guest pass</p>
                <span className="rounded-full bg-[#EAF2EA] px-2.5 py-0.5 text-xs font-medium text-[#174D3A]">Example</span>
              </div>
              <div className="mt-5 flex items-center justify-center rounded-2xl bg-[#F6F8F5] py-8">
                <QrCode className="h-32 w-32 text-[#0F2F25]" strokeWidth={1.25} />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-y-3 border-t border-dashed border-neutral-200 pt-5">
                <div>
                  <p className="text-xs text-neutral-500">Guest</p>
                  <p className="text-sm font-semibold text-[#0F2F25]">Guest name</p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Package</p>
                  <p className="text-sm font-semibold text-[#0F2F25]">Premium</p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Stay</p>
                  <p className="text-sm font-semibold text-[#0F2F25]">7 nights</p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Status</p>
                  <p className="text-sm font-semibold text-[#174D3A]">Ready to scan</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-neutral-200/80 bg-[#F6F8F5] p-5 md:p-6">
              <p className="font-outfit text-[16px] font-semibold text-[#0F2F25]">The same code also covers</p>
              <ul className="mt-3 grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
                {qrUses.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                    <ScanLine className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards and branding */}
      <section className={cn(SECTION, "bg-[#F6F8F5]")}>
        <div className={cn(WRAP, "grid gap-6 lg:grid-cols-2")}>
          <div className={cn("flex flex-col rounded-[22px] border border-neutral-200/80 bg-white p-6 md:p-8", SOFT_SHADOW)}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]">
              <Gift className="h-5 w-5 text-[#174D3A]" />
            </span>
            <p className={cn(EYEBROW, "mt-5")}>Host rewards</p>
            <h2 className="mt-2 font-outfit text-2xl font-semibold text-[#0F2F25] md:text-[28px]">Get Rewarded for Hosting Well</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
              Earn points as you host, move up through four host levels, and spend your points on things that help your
              retreat grow. Your guests earn their own points too, which gives them a reason to come back.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {hostLevels.map((level) => (
                <span key={level} className="rounded-full border border-neutral-200 bg-[#F6F8F5] px-3 py-1 text-[13px] font-medium text-[#0F2F25]">
                  {level}
                </span>
              ))}
            </div>
            <ul className="mt-5 space-y-2.5">
              {rewardPoints.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                  {item}
                </li>
              ))}
            </ul>
            <button type="button" className={cn(TEXT_LINK, "mt-auto self-start pt-6")} onClick={() => navigate("/partner/rewards")}>
              See host rewards
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className={cn("flex flex-col rounded-[22px] border border-neutral-200/80 bg-white p-6 md:p-8", SOFT_SHADOW)}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]">
              <Palette className="h-5 w-5 text-[#174D3A]" />
            </span>
            <p className={cn(EYEBROW, "mt-5")}>Your branding</p>
            <h2 className="mt-2 font-outfit text-2xl font-semibold text-[#0F2F25] md:text-[28px]">Your Retreat, Your Look</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
              Guests should recognise your retreat, not just our site. Put your own name, photos and style on everything
              they see.
            </p>
            <ul className="mt-5 space-y-2.5">
              {brandingPoints.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                  {item}
                </li>
              ))}
            </ul>
            <button type="button" className={cn(TEXT_LINK, "mt-auto self-start pt-6")} onClick={() => navigate("/partner/onboard")}>
              Start your listing
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Merchandise */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>Merchandise</p>
            <h2 className="mt-2 font-outfit text-[30px] font-semibold leading-tight text-[#0F2F25] md:text-[38px]">Your Own Merchandise, Designed and Made by Us</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              We design the products, get them made and send them to your retreat. Everything is made in a sustainable way and packed in biodegradable packaging, and your guests take a piece of your retreat home.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {merchItems.map((item) => (
              <span key={item} className="rounded-full border border-neutral-200 bg-[#F6F8F5] px-3.5 py-1.5 text-sm font-medium text-[#0F2F25]">{item}</span>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {merchSides.map((side) => (
              <div key={side.title} className={cn("flex flex-col rounded-[22px] border border-neutral-200/80 bg-white p-6 md:p-8", SOFT_SHADOW, LIFT)}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]">
                  <side.icon className="h-5 w-5 text-[#174D3A]" />
                </span>
                <p className={cn(EYEBROW, "mt-5")}>{side.eyebrow}</p>
                <h3 className="mt-2 font-outfit text-[22px] font-semibold leading-snug text-[#0F2F25]">{side.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">{side.text}</p>
                <ol className="mt-5 space-y-3">
                  {side.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-700">
                      {side.icon === Leaf
                        ? <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                        : <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#174D3A] text-xs font-semibold text-white">{index + 1}</span>}
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <button type="button" className={cn(TEXT_LINK, "mt-6")} onClick={() => navigate("/partner/packages")}>
            Set up merchandise in your add-ons
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <AutomationDemo />

      {/* Brochure */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className={cn("grid items-center gap-8 overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white p-6 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:p-10", SOFT_SHADOW)}>
            <button type="button" onClick={() => navigate("/partner-brochure")} aria-label="Open the partner brochure" className="group relative mx-auto w-full max-w-[340px]">
              <span className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-2xl border border-neutral-200 bg-[#F6F8F5]" />
              <span className={cn("relative block overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left transition-transform duration-300 group-hover:-translate-y-1", SOFT_SHADOW)}>
                <span className="relative block h-48">
                  <img src={partnerHeroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0B1F18] via-[#0B1F18]/40 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 block p-4">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CC7B0]">Partner brochure</span>
                    <span className="mt-1 block font-outfit text-xl font-semibold leading-tight text-white">List Your Retreat With Us</span>
                  </span>
                </span>
                <span className="block space-y-2 p-4">
                  {["Features for hosts", "Packages, add-ons and QR check-in", "Pricing and how to start"].map((line) => (
                    <span key={line} className="flex items-center gap-2 text-[13px] text-neutral-700"><Check className="h-3.5 w-3.5 text-[#174D3A]" />{line}</span>
                  ))}
                </span>
              </span>
            </button>
            <div>
              <p className={EYEBROW}>Partner brochure</p>
              <h2 className={cn(H2, "mt-3")}>Everything We Offer, in One Brochure</h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                A three-page summary of what hosts get: your listing, bookings and payments, packages and add-ons, QR check-in, marketing tools, branding, rewards, pricing and how to get started. Read it here, print it, or save it as a PDF to share with your team.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button className={cn(GREEN_BUTTON, "h-12 px-7 text-[15px] font-medium")} onClick={() => navigate("/partner-brochure")}>
                  View the brochure
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="h-12 rounded-full border-neutral-300 px-7 text-[15px] font-medium text-[#0F2F25]" onClick={() => window.open("/partner-brochure?print=1", "_blank")}>
                  Download as PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section className={cn(SECTION, "bg-[#0F2F25]")}>
        <div className={cn(WRAP, "grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#9CC7B0]">Partner dashboard</p>
            <h2 className="mt-3 font-outfit text-[26px] font-semibold leading-tight tracking-tight text-white md:text-[34px]">
              Manage Everything From One Dashboard
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Complete control over bookings, revenue analytics, guest communications and listing management.
            </p>
            <ul className="mt-6 space-y-3">
              {dashboardPoints.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-white/90">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white/15 text-[0px]">
                    <Check className="h-3 w-3 text-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Button
              className="mt-8 h-11 rounded-full bg-white px-6 text-[15px] font-medium text-[#0F2F25] hover:bg-white/90"
              onClick={() => navigate("/partner/dashboard")}
            >
              Explore Partner Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="rounded-[22px] border border-white/15 bg-white/10 p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] backdrop-blur-md">
            <img src={partnerDashboardImage} alt="The partner dashboard" className="w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>Simple, Transparent Pricing</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Free to list. You only pay a commission on confirmed bookings.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-6 md:p-7",
                  plan.highlighted
                    ? "border-[#174D3A] bg-[#174D3A] text-white shadow-[0_24px_50px_-22px_rgba(23,77,58,0.65)]"
                    : cn("border-neutral-200/80 bg-white", SOFT_SHADOW),
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#E9C46A] px-3 py-1 text-xs font-semibold text-[#3B2F0B]">
                    Most Popular
                  </span>
                )}
                <p className={cn("text-[13px] font-medium", plan.highlighted ? "text-white/70" : "text-neutral-500")}>{plan.ideal}</p>
                <h3 className={cn("mt-1 font-outfit text-xl font-semibold", plan.highlighted ? "text-white" : "text-[#0F2F25]")}>{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className={cn("font-outfit text-[44px] font-semibold leading-none", plan.highlighted ? "text-white" : "text-[#174D3A]")}>
                    {plan.commission}
                  </span>
                  <span className={cn("text-sm", plan.highlighted ? "text-white/70" : "text-neutral-500")}>per booking</span>
                </div>
                <p className={cn("mt-2 text-sm", plan.highlighted ? "text-white/75" : "text-neutral-600")}>{plan.description}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className={cn("flex items-start gap-2.5 text-sm leading-relaxed", plan.highlighted ? "text-white/90" : "text-neutral-700")}>
                      <Check className={cn("mt-0.5 h-4 w-4 flex-shrink-0", plan.highlighted ? "text-[#E9C46A]" : "text-[#174D3A]")} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className={cn(
                    "mt-6 h-11 w-full rounded-full text-[15px] font-medium",
                    plan.highlighted ? "bg-white text-[#0F2F25] hover:bg-white/90" : "bg-[#174D3A] text-white hover:bg-[#123E2F]",
                  )}
                  onClick={() => navigate("/partner/onboard")}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl border border-neutral-200/80 bg-[#F6F8F5] p-5 md:grid-cols-3 md:p-6">
            {payments.map((item) => (
              <div key={item.title} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#D5EBDD] text-[0px]">
                  <Check className="h-3.5 w-3.5 text-[#174D3A]" />
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-[#0F2F25]">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-neutral-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing services */}
      <section className={cn(SECTION, "bg-[#F6F8F5]")}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>Optional</p>
            <h2 className={cn(H2, "mt-3")}>Optional Marketing Services</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Add extra promotion when you want it. Your listing works without it.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
            {marketingPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-white p-6 md:p-7",
                  plan.highlighted ? "border-[#174D3A] ring-1 ring-[#174D3A]" : "border-neutral-200/80",
                  SOFT_SHADOW,
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#174D3A] px-3 py-1 text-xs font-semibold text-white">
                    Best Value
                  </span>
                )}
                <p className="text-[13px] font-medium text-neutral-500">{plan.ideal}</p>
                <h3 className="mt-1 font-outfit text-xl font-semibold text-[#0F2F25]">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-outfit text-[38px] font-semibold leading-none text-[#0F2F25]">{plan.price}</span>
                  <span className="text-sm text-neutral-500">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-neutral-600">{plan.description}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className={cn(
                    "mt-6 h-11 w-full rounded-full text-[15px] font-medium",
                    plan.highlighted
                      ? "border-[#174D3A] bg-[#174D3A] text-white hover:bg-[#123E2F] hover:text-white"
                      : "border-neutral-300 text-[#0F2F25] hover:bg-neutral-50",
                  )}
                  onClick={() => navigate("/partner/onboard")}
                >
                  Choose {plan.name}
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-neutral-500">
            90-day performance guarantee on Accelerate and Premium plans
          </p>
        </div>
      </section>

      <AddOnServices onAsk={() => document.getElementById("book-a-call")?.scrollIntoView({ behavior: "smooth" })} />

      {/* Success stories */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>Partner Success Stories</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">What retreat owners say about working with us.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.author} className={cn("flex flex-col rounded-2xl border border-neutral-200/80 bg-white p-6", SOFT_SHADOW)}>
                <Quote className="h-6 w-6 text-[#9CC7B0]" />
                <blockquote className="mt-4 flex-1">
                  <p className="text-[15px] leading-relaxed text-neutral-700">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-5">
                  <img src={t.image} alt={t.author} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-[15px] font-semibold text-[#0F2F25]">{t.author}</p>
                    <p className="text-[13px] text-neutral-500">{t.role}</p>
                    <p className="text-[13px] text-neutral-500">{t.location}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Questions and call form */}
      <section className={cn(SECTION, "bg-[#F6F8F5]")}>
        <div className={cn(WRAP, "grid gap-10 lg:grid-cols-2 lg:gap-14")}>
          <div>
            <h2 className={H2}>Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="mt-6 space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="rounded-xl border border-neutral-200/80 bg-white px-5">
                  <AccordionTrigger className="py-4 text-left text-[15px] font-medium text-[#0F2F25] hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[15px] leading-relaxed text-neutral-600">{faq.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div id="book-a-call" className="scroll-mt-28">
            <div className={cn("rounded-[22px] border border-neutral-200/80 bg-white p-6 md:p-8", SOFT_SHADOW)}>
              <p className={EYEBROW}>Book a call</p>
              <h2 className="mt-2 font-outfit text-2xl font-semibold text-[#0F2F25]">Let's Discuss Your Retreat</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                A free, no-obligation conversation with our partnership team about your retreat and how we can help fill
                your rooms.
              </p>
              <form onSubmit={handleCallFormSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name" className="text-[13px] font-medium text-neutral-800">Your name *</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={callForm.name}
                      onChange={(e) => setCallForm({ ...callForm, name: e.target.value })}
                      className="mt-1.5 h-11 rounded-lg text-sm"
                      maxLength={100}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-[13px] font-medium text-neutral-800">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@yourretreat.com"
                      value={callForm.email}
                      onChange={(e) => setCallForm({ ...callForm, email: e.target.value })}
                      className="mt-1.5 h-11 rounded-lg text-sm"
                      maxLength={255}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="retreatName" className="text-[13px] font-medium text-neutral-800">Retreat name</Label>
                  <Input
                    id="retreatName"
                    placeholder="Your retreat or wellness centre"
                    value={callForm.retreatName}
                    onChange={(e) => setCallForm({ ...callForm, retreatName: e.target.value })}
                    className="mt-1.5 h-11 rounded-lg text-sm"
                    maxLength={200}
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-[13px] font-medium text-neutral-800">Tell us about your retreat</Label>
                  <Textarea
                    id="message"
                    placeholder="What kind of retreats do you run? Any questions for us?"
                    value={callForm.message}
                    onChange={(e) => setCallForm({ ...callForm, message: e.target.value })}
                    className="mt-1.5 min-h-[104px] rounded-lg text-sm"
                    maxLength={1000}
                  />
                </div>
                <Button type="submit" className={cn(GREEN_BUTTON, "h-11 w-full text-[15px] font-medium")} disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Request a Call"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
                <p className="text-center text-[13px] text-neutral-500">We typically respond within 24 hours</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="bg-white px-5 py-14 md:py-16">
        <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[28px] bg-[#0F2F25] px-6 py-14 text-center md:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1F6B50]/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#1F6B50]/40 blur-3xl" />
          <div className="relative">
            <h2 className="font-outfit text-[28px] font-semibold leading-tight tracking-tight text-white md:text-[36px]">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/75">
              Join 500+ retreat partners. Free to list, pay only on bookings.
            </p>
            <Button
              className="mt-7 h-12 rounded-full bg-white px-7 text-[15px] font-medium text-[#0F2F25] hover:bg-white/90"
              onClick={() => navigate("/partner/onboard")}
            >
              Start Your Free Listing
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ListYourRetreat;
