import { useState, useEffect } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  User, Users, Building2, Mail, Phone, Globe, MapPin, ChevronRight, ChevronLeft,
  CheckCircle2, Lock, Eye, EyeOff, Loader2, Shield, ArrowRight, Check,
  BadgePercent, Sparkles, Headphones, ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { DIAL_CODES, dialCode } from "@/lib/dialCodes";
import { PASSWORD_RULES, isStrongPassword } from "@/lib/passwordRules";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/goiretreat-logo.png";
import partnerHeroImage from "@/assets/partner-hero-retreat.jpg";

const ACCOUNT_TYPES = [
  { value: 'individual', label: 'Teacher / Guide', description: 'I teach or guide retreats', icon: User },
  { value: 'company', label: 'Retreat Center', description: 'I run a retreat center', icon: Building2 },
  { value: 'organizer', label: 'Retreat Organizer', description: 'I run retreats at different venues', icon: Users },
];

// Country calling codes for the phone and WhatsApp fields

// Dropdown styling for this page: white rounded panel, soft grey hover, black tick
const DROPDOWN_TRIGGER = "h-12 rounded-xl px-4 bg-white text-[15px] text-black border-neutral-300 hover:border-neutral-400 focus:ring-0 focus:border-[#174D3A] data-[state=open]:border-[#174D3A] data-[placeholder]:text-black/45 transition-colors";
const DROPDOWN_PANEL = "max-h-72 rounded-2xl border border-neutral-200 bg-white text-black shadow-lg shadow-black/5";
const DROPDOWN_ITEM = "rounded-lg py-2 pl-9 pr-4 text-sm text-black cursor-pointer focus:bg-neutral-100 data-[state=checked]:font-medium [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:text-[#174D3A]";


const COUNTRIES = [
  "United States", "United Kingdom", "India", "Indonesia", "Thailand", "Mexico",
  "Costa Rica", "Spain", "Portugal", "Australia", "Canada", "Germany", "France",
  "Italy", "Netherlands", "Switzerland", "Austria", "Bali", "Sri Lanka", "Nepal"
];

// Cities offered for each country; "Other" lets the partner type one in
const CITIES: Record<string, string[]> = {
  "United States": ["Sedona", "Los Angeles", "San Diego", "Big Sur", "New York", "Miami", "Austin", "Asheville", "Boulder", "Maui", "Honolulu"],
  "United Kingdom": ["London", "Bath", "Brighton", "Cornwall", "Edinburgh", "Glastonbury", "Lake District"],
  "India": ["Rishikesh", "Goa", "Kochi", "Thiruvananthapuram", "Mysuru", "Bengaluru", "Dharamshala", "Pune", "Jaipur", "Varanasi", "Mumbai", "New Delhi"],
  "Indonesia": ["Ubud", "Canggu", "Seminyak", "Uluwatu", "Lombok", "Yogyakarta", "Jakarta"],
  "Thailand": ["Koh Samui", "Koh Phangan", "Phuket", "Chiang Mai", "Bangkok", "Krabi", "Hua Hin"],
  "Mexico": ["Tulum", "Playa del Carmen", "Oaxaca", "Sayulita", "Puerto Vallarta", "San Miguel de Allende", "Mexico City"],
  "Costa Rica": ["Nosara", "Santa Teresa", "Tamarindo", "Puerto Viejo", "Uvita", "La Fortuna", "San José"],
  "Spain": ["Ibiza", "Mallorca", "Barcelona", "Málaga", "Marbella", "Valencia", "Tenerife"],
  "Portugal": ["Lisbon", "Porto", "Ericeira", "Lagos", "Sintra", "Faro", "Madeira"],
  "Australia": ["Byron Bay", "Sydney", "Melbourne", "Gold Coast", "Noosa", "Perth", "Cairns"],
  "Canada": ["Vancouver", "Tofino", "Whistler", "Banff", "Toronto", "Montreal", "Salt Spring Island"],
  "Germany": ["Berlin", "Munich", "Baden-Baden", "Hamburg", "Freiburg", "Garmisch-Partenkirchen"],
  "France": ["Paris", "Nice", "Biarritz", "Provence", "Chamonix", "Bordeaux", "Évian-les-Bains"],
  "Italy": ["Tuscany", "Rome", "Milan", "Lake Como", "Puglia", "Sicily", "Sardinia", "Dolomites"],
  "Netherlands": ["Amsterdam", "Utrecht", "Rotterdam", "The Hague", "Texel"],
  "Switzerland": ["Zurich", "Lucerne", "Interlaken", "St. Moritz", "Zermatt", "Geneva", "Montreux"],
  "Austria": ["Vienna", "Salzburg", "Innsbruck", "Bad Gastein", "Kitzbühel", "Graz"],
  "Bali": ["Ubud", "Canggu", "Seminyak", "Uluwatu", "Sanur", "Sidemen", "Amed", "Munduk"],
  "Sri Lanka": ["Colombo", "Galle", "Kandy", "Ella", "Weligama", "Hikkaduwa", "Arugam Bay"],
  "Nepal": ["Kathmandu", "Pokhara", "Lumbini", "Nagarkot", "Bhaktapur"],
};
const OTHER_CITY = "__other__";

// Any email address is accepted (Gmail, Outlook, a company domain, ...), as long as it is shaped like name@domain.com
const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());


const FOCUS_OPTIONS = [
  { value: "yoga", label: "Yoga & Mindfulness" },
  { value: "meditation", label: "Meditation & Breathwork" },
  { value: "detox", label: "Detox & Cleanse" },
  { value: "ayurveda", label: "Ayurveda & Holistic Healing" },
  { value: "spa", label: "Luxury Spa & Rejuvenation" },
  { value: "womens", label: "Women's Wellness" },
  { value: "couples", label: "Couples & Relationship" },
  { value: "mental", label: "Mental Health & Emotional Healing" },
  { value: "spiritual", label: "Spiritual & Energy Healing" },
  { value: "nature", label: "Nature & Adventure Wellness" },
  { value: "corporate", label: "Corporate & Leadership Wellness" },
  { value: "fitness", label: "Fitness & Movement" },
  { value: "medical", label: "Medical Wellness & Longevity" },
  { value: "creative", label: "Creative & Learning" },
];

const steps = [
  { id: 1, title: "Profile", description: "Choose your account type" },
  { id: 2, title: "Details", description: "Personal information" },
  { id: 3, title: "Business", description: "Your retreat details" },
  { id: 4, title: "Account", description: "Set up your login" },
];


const PartnerOnboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [code, setCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [codeError, setCodeError] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (emailSent) setResendIn(30);
  }, [emailSent]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const verifyCode = async (value: string) => {
    if (value.length !== 6 || verifying) return;
    setVerifying(true);
    setCodeError("");
    const { error } = await supabase.auth.verifyOtp({
      email: formData.email.trim(),
      token: value,
      type: "signup",
    });
    setVerifying(false);
    if (error) {
      setCodeError("That code didn't work. Check it and try again.");
      setCode("");
      return;
    }
    toast.success("Email verified");
    navigate("/partner/dashboard");
  };

  const resendCode = async () => {
    if (resendIn > 0 || resending) return;
    setResending(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: formData.email.trim(),
    });
    setResending(false);
    if (error) {
      toast.error(error.message || "Couldn't resend the email. Try again shortly.");
      return;
    }
    setCode("");
    setCodeError("");
    setResendIn(30);
    toast.success("New email sent");
  };

  const [formData, setFormData] = useState({
    accountType: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneCountry: 'US',
    phone: '',
    whatsappCountry: 'US',
    whatsapp: '',
    retreatName: '',
    website: '',
    country: '',
    city: '',
    cityOther: false,
    primaryFocus: [] as string[],
    password: '',
    confirmPassword: '',
    termsAccepted: false,
    privacyAccepted: false,
  });

  const toggleFocus = (value: string) => {
    setFormData(prev => ({
      ...prev,
      primaryFocus: prev.primaryFocus.includes(value)
        ? prev.primaryFocus.filter(v => v !== value)
        : [...prev.primaryFocus, value],
    }));
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!formData.accountType;
      case 2:
        return !!(formData.firstName && formData.lastName && isValidEmail(formData.email) && formData.phone);
      case 3:
        return !!(formData.retreatName && formData.country && formData.primaryFocus.length > 0);
      case 4:
        return !!(isStrongPassword(formData.password) && formData.password === formData.confirmPassword &&
                  formData.termsAccepted && formData.privacyAccepted);
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (currentStep === 2 && formData.email && !isValidEmail(formData.email)) {
      toast.error("Please enter a valid email address, like name@example.com");
      return;
    }
    if (!validateStep(currentStep)) {
      toast.error("Please fill in the required fields to continue");
      return;
    }
    if (currentStep < 4) setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      toast.error("Please complete all required fields");
      return;
    }

    setIsSubmitting(true);
    const fullPhone = `${dialCode(formData.phoneCountry)} ${formData.phone.trim()}`;

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/partner/dashboard`,
          data: {
            full_name: `${formData.firstName} ${formData.lastName}`,
            account_type: formData.accountType,
            retreat_name: formData.retreatName,
            phone: fullPhone,
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: orgError } = await supabase
          .from("organizations")
          .insert({
            name: formData.retreatName,
            owner_id: authData.user.id,
            website: formData.website || null,
            email: formData.email,
            phone: fullPhone,
            status: "pending"
          });

        if (orgError) console.error("Org creation error:", orgError);

        const { error: profileError } = await supabase
          .from("profiles")
          .update({
            full_name: `${formData.firstName} ${formData.lastName}`,
            phone: fullPhone,
          })
          .eq("id", authData.user.id);

        if (profileError) console.error("Profile update error:", profileError);
      }

      setEmailSent(true);
      toast.success("Account created. Check your email to verify it.");

    } catch (error: any) {
      console.error("Signup error:", error);
      if (error.message?.includes("already registered")) {
        toast.error("This email is already registered. Please log in instead.");
      } else {
        toast.error(error.message || "Failed to create account");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = (currentStep / 4) * 100;

  // Email sent confirmation screen
  if (emailSent) {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-4 font-jakarta">
        <img src={partnerHeroImage} alt="" className="fixed inset-0 w-full h-full object-cover" />
        <div className="fixed inset-0 bg-white/10" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-md w-full"
        >
          <Card className="border-0 shadow-2xl rounded-[32px] overflow-hidden bg-white/95 backdrop-blur-md">
            <CardContent className="p-8 text-center space-y-6">
              <div className="w-14 h-14 mx-auto rounded-full bg-neutral-100 flex items-center justify-center">
                <Mail className="h-6 w-6 text-black" />
              </div>
              <div>
                <h2 className="text-xl font-outfit font-semibold text-[#0F2F25] mb-2">Check your email</h2>
                <p className="text-black/70">
                  We sent a 6-digit code to
                  <br />
                  <span className="font-medium text-black">{formData.email}</span>
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-black/60">Enter your code</p>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={code}
                    onChange={(v) => {
                      const digits = v.replace(/\D/g, "");
                      setCode(digits);
                      if (codeError) setCodeError("");
                    }}
                    onComplete={verifyCode}
                    disabled={verifying}
                    inputMode="numeric"
                    autoFocus
                    aria-label="Verification code"
                  >
                    <InputOTPGroup className="gap-2">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className={`h-12 w-11 rounded-xl first:rounded-xl last:rounded-xl border first:border-l bg-white text-base font-semibold text-[#0F2F25] ring-[#174D3A] ${codeError ? "border-red-400" : "border-neutral-300"}`}
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                {codeError ? (
                  <p className="text-xs text-red-600" role="alert">{codeError}</p>
                ) : (
                  <p className="text-xs text-black/50">The code expires after a while. You can also click the link in the email.</p>
                )}
                <Button
                  className="w-full h-12 rounded-xl text-base bg-[#174D3A] hover:bg-[#123E2F] text-white font-semibold disabled:opacity-40"
                  disabled={code.length !== 6 || verifying}
                  onClick={() => verifyCode(code)}
                >
                  {verifying ? "Checking..." : "Verify email"}
                </Button>
              </div>
              <div className="p-5 rounded-2xl bg-neutral-100 border border-neutral-200 space-y-3 text-sm text-left">
                <p className="font-semibold text-[#0F2F25]">What happens next:</p>
                <div className="space-y-3">
                  {[
                    "Enter the code from the email",
                    "You'll land on your partner dashboard",
                    "Finish your listing and go live"
                  ].map((step, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded-full bg-[#174D3A]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-black">{i + 1}</span>
                      </div>
                      <span className="text-black/70">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 pl-4 pr-1.5 py-1.5">
                  <span className="text-xs text-black/60 text-left">No email yet? Check your spam folder.</span>
                  <button
                    type="button"
                    onClick={resendCode}
                    disabled={resendIn > 0 || resending}
                    className="shrink-0 h-8 px-3.5 rounded-lg bg-neutral-100 text-xs font-medium text-black hover:bg-neutral-200 transition-colors disabled:text-black/40 disabled:hover:bg-neutral-100 disabled:cursor-not-allowed"
                  >
                    {resending ? "Sending..." : resendIn > 0 ? `Resend in ${resendIn}s` : "Resend"}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/partner-login")}
                  className="text-xs text-black/60 hover:text-black transition-colors"
                >
                  Already verified? <span className="font-medium text-black underline underline-offset-2">Sign in</span>
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-start sm:items-center justify-center px-4 py-10 font-jakarta">
      <img src={partnerHeroImage} alt="" className="fixed inset-0 w-full h-full object-cover" />
      <div className="fixed inset-0 bg-white/10" />

      <div className="relative z-10 w-full max-w-[540px] rounded-[32px] bg-white/95 backdrop-blur-md shadow-2xl px-6 py-9 sm:px-11 sm:py-10">
        {/* Logo */}
        <div className="flex justify-center mb-7">
          <button onClick={() => navigate("/")} aria-label="GoiRetreat home">
            <img src={logo} alt="GoiRetreat" className="h-11" />
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-3 text-[#174D3A]">
            Partner registration
          </p>
          <h1 className="font-outfit text-[30px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#0F2F25]">
            Create a partner account
          </h1>
          <div className="mx-auto mt-4 mb-4 h-[2px] w-10 rounded-full bg-[#174D3A]" />
          <p className="text-[15px] leading-relaxed text-neutral-600">
            Free to join. Four short steps.
          </p>
        </div>

        <div>
            {/* Progress */}
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold text-neutral-500">
                Step {currentStep} of 4
              </p>

              {/* Step indicators */}
              <div className="flex items-center gap-2">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex-1 flex items-center">
                    <div className={`flex-1 h-[3px] rounded-full transition-all duration-300 ${
                      step.id <= currentStep ? 'bg-[#174D3A]' : 'bg-neutral-200'
                    }`} />
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-3">
                {steps.map((step) => (
                  <span 
                    key={step.id}
                    className={`flex-1 text-xs transition-colors ${
                      step.id <= currentStep ? 'text-black' : 'text-black/45'
                    }`}
                  >
                    {step.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Form Steps */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Step 1: Account Type */}
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-outfit font-semibold text-[#0F2F25] mb-1">What best describes you?</h3>
                      <p className="text-sm text-black/60">Choose the option that fits you best.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {ACCOUNT_TYPES.map((type) => (
                        <motion.button
                          key={type.value}
                                                    onClick={() => updateField('accountType', type.value)}
                          className={`flex items-center gap-3 p-3 pr-5 rounded-2xl border transition-colors text-left ${
                            formData.accountType === type.value
                              ? "border-[#174D3A] bg-[#174D3A]/5"
                              : "border-neutral-200 bg-white hover:border-neutral-400"
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                            formData.accountType === type.value ? "bg-[#174D3A] text-white" : "bg-neutral-100 text-black"
                          }`}>
                            <type.icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm text-black">{type.label}</p>
                            <p className="text-xs text-black/60">{type.description}</p>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            formData.accountType === type.value 
                              ? "border-[#174D3A] bg-[#174D3A]" 
                              : "border-neutral-200"
                          }`}>
                            {formData.accountType === type.value && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Personal Details */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-outfit font-semibold text-[#0F2F25] mb-1">Your details</h3>
                      <p className="text-sm text-black/60">How can we reach you?</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label className="text-sm font-semibold text-neutral-900">First name *</Label>
                          <Input
                            placeholder="John"
                            value={formData.firstName}
                            onChange={(e) => updateField('firstName', e.target.value)}
                            className="h-12 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-sm font-semibold text-neutral-900">Last name *</Label>
                          <Input
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) => updateField('lastName', e.target.value)}
                            className="h-12 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">Email address *</Label>
                        <Input
                          type="email"
                          autoComplete="email"
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className={`h-12 rounded-xl px-4 bg-white text-[15px] ${
                            formData.email && !isValidEmail(formData.email)
                              ? 'border-red-300 focus:border-red-500'
                              : 'border-neutral-300 focus:border-[#174D3A]'
                          }`}
                        />
                        {formData.email && !isValidEmail(formData.email) ? (
                          <p className="text-xs text-red-500">Enter a full email address, like name@example.com</p>
                        ) : (
                          <p className="text-xs text-black/45">Gmail, Outlook, or your own domain all work.</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">Phone number *</Label>
                        <div className="flex gap-2">
                          <Select value={formData.phoneCountry} onValueChange={(v) => updateField('phoneCountry', v)}>
                            <SelectTrigger aria-label="Country code" className={`${DROPDOWN_TRIGGER} w-[78px] flex-shrink-0 px-3 gap-1`}>
                              <SelectValue>{dialCode(formData.phoneCountry)}</SelectValue>
                            </SelectTrigger>
                            <SelectContent className={`${DROPDOWN_PANEL} max-h-56 w-[210px] min-w-0`}>
                              {DIAL_CODES.map((c) => (
                                <SelectItem key={c.iso} value={c.iso} className={`${DROPDOWN_ITEM} py-1.5 pl-8 pr-3 text-xs`}>
                                  {c.name} <span className="ml-1 text-black/45">{c.dial}</span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            type="tel"
                            inputMode="tel"
                            placeholder="Phone number"
                            value={formData.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            className="h-12 flex-1 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">WhatsApp <span className="text-black/45 text-xs">optional</span></Label>
                        <div className="flex gap-2">
                          <Select value={formData.whatsappCountry} onValueChange={(v) => updateField('whatsappCountry', v)}>
                            <SelectTrigger aria-label="Country code" className={`${DROPDOWN_TRIGGER} w-[78px] flex-shrink-0 px-3 gap-1`}>
                              <SelectValue>{dialCode(formData.whatsappCountry)}</SelectValue>
                            </SelectTrigger>
                            <SelectContent className={`${DROPDOWN_PANEL} max-h-56 w-[210px] min-w-0`}>
                              {DIAL_CODES.map((c) => (
                                <SelectItem key={c.iso} value={c.iso} className={`${DROPDOWN_ITEM} py-1.5 pl-8 pr-3 text-xs`}>
                                  {c.name} <span className="ml-1 text-black/45">{c.dial}</span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            type="tel"
                            inputMode="tel"
                            placeholder="Phone number"
                            value={formData.whatsapp}
                            onChange={(e) => updateField('whatsapp', e.target.value)}
                            className="h-12 flex-1 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Business Info */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-outfit font-semibold text-[#0F2F25] mb-1">
                        {formData.accountType === 'company' ? 'Your retreat center' : 'Your practice'}
                      </h3>
                      <p className="text-sm text-black/60">Tell us about your retreat or practice.</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">
                          {formData.accountType === 'company' ? 'Retreat center name *' : 'Business or practice name *'}
                        </Label>
                        <Input
                          placeholder={formData.accountType === 'company' ? "e.g., Serenity Wellness Retreat" : "e.g., John's Yoga Classes"}
                          value={formData.retreatName}
                          onChange={(e) => updateField('retreatName', e.target.value)}
                          className="h-12 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">Website <span className="text-black/45 text-xs">optional</span></Label>
                        <Input
                          type="url"
                          placeholder="https://www.yourwebsite.com"
                          value={formData.website}
                          onChange={(e) => updateField('website', e.target.value)}
                          className="h-12 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label className="text-sm font-semibold text-neutral-900">Country *</Label>
                          <Select
                            value={formData.country}
                            onValueChange={(v) => setFormData(prev => ({ ...prev, country: v, city: '', cityOther: false }))}
                          >
                            <SelectTrigger className={DROPDOWN_TRIGGER}>
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                            <SelectContent className={DROPDOWN_PANEL}>
                              {COUNTRIES.map(country => (
                                <SelectItem key={country} value={country} className={DROPDOWN_ITEM}>{country}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-sm font-semibold text-neutral-900">City</Label>
                          <Select
                            value={formData.cityOther ? OTHER_CITY : formData.city}
                            onValueChange={(v) =>
                              setFormData(prev => ({ ...prev, city: v === OTHER_CITY ? '' : v, cityOther: v === OTHER_CITY }))
                            }
                            disabled={!formData.country}
                          >
                            <SelectTrigger className={DROPDOWN_TRIGGER}>
                              <SelectValue placeholder={formData.country ? "Select city" : "Choose country first"} />
                            </SelectTrigger>
                            <SelectContent className={DROPDOWN_PANEL}>
                              {(CITIES[formData.country] ?? []).map(city => (
                                <SelectItem key={city} value={city} className={DROPDOWN_ITEM}>{city}</SelectItem>
                              ))}
                              <SelectItem value={OTHER_CITY} className={DROPDOWN_ITEM}>Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {formData.cityOther && (
                        <div className="space-y-1.5">
                          <Label className="text-sm font-semibold text-neutral-900">City name</Label>
                          <Input
                            placeholder="Type your city"
                            value={formData.city}
                            onChange={(e) => updateField('city', e.target.value)}
                            className="h-12 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A]"
                          />
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">Primary focus * <span className="text-black/45 text-xs">choose all that apply</span></Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <button
                              type="button"
                              className="flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-neutral-300 bg-white px-4 text-[15px] text-black hover:border-neutral-400 focus:outline-none focus:border-[#174D3A] data-[state=open]:border-[#174D3A] transition-colors"
                            >
                              <span className={`truncate ${formData.primaryFocus.length ? "" : "text-black/45"}`}>
                                {formData.primaryFocus.length === 0
                                  ? "Choose one or more"
                                  : formData.primaryFocus.length === 1
                                    ? FOCUS_OPTIONS.find(o => o.value === formData.primaryFocus[0])?.label
                                    : `${formData.primaryFocus.length} selected`}
                              </span>
                              <ChevronDown className="h-4 w-4 flex-shrink-0 opacity-50" />
                            </button>
                          </PopoverTrigger>
                          <PopoverContent
                            align="start"
                            className="w-[var(--radix-popover-trigger-width)] max-h-72 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg shadow-black/5"
                          >
                            {FOCUS_OPTIONS.map(option => {
                              const selected = formData.primaryFocus.includes(option.value);
                              return (
                                <button
                                  key={option.value}
                                  type="button"
                                  role="menuitemcheckbox"
                                  aria-checked={selected}
                                  onClick={() => toggleFocus(option.value)}
                                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-black hover:bg-neutral-100 focus:outline-none focus:bg-neutral-100 ${selected ? "font-medium" : ""}`}
                                >
                                  <span className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${selected ? "border-[#174D3A] bg-[#174D3A] text-white" : "border-neutral-300"}`}>
                                    {selected && <Check className="h-3 w-3" />}
                                  </span>
                                  {option.label}
                                </button>
                              );
                            })}
                          </PopoverContent>
                        </Popover>
                        {formData.primaryFocus.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {formData.primaryFocus.map(value => (
                              <button
                                key={value}
                                type="button"
                                onClick={() => toggleFocus(value)}
                                aria-label={`Remove ${FOCUS_OPTIONS.find(o => o.value === value)?.label}`}
                                className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-black hover:bg-neutral-200"
                              >
                                {FOCUS_OPTIONS.find(o => o.value === value)?.label} ×
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Create Account */}
                {currentStep === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-outfit font-semibold text-[#0F2F25] mb-1">Create your account</h3>
                      <p className="text-sm text-black/60">Choose a password to sign in with.</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="px-4 py-2.5 rounded-xl bg-neutral-100">
                        <p className="text-sm text-black/70">
                          <span className="font-medium text-black">Email:</span> {formData.email}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">Password *</Label>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={(e) => updateField('password', e.target.value)}
                            className="h-12 rounded-xl px-4 bg-white text-[15px] border-neutral-300 focus:border-[#174D3A] pr-12"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-black/45 hover:text-black/70"
                          >
                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 rounded-2xl bg-neutral-100 px-4 py-3">
                          {PASSWORD_RULES.map(rule => {
                            const met = rule.test(formData.password);
                            return (
                              <li key={rule.label} className={`flex items-center gap-2 text-xs ${met ? "text-black" : "text-black/50"}`}>
                                <span className={`flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center rounded-full border ${met ? "border-[#174D3A] bg-[#174D3A] text-white" : "border-neutral-300 bg-white"}`}>
                                  {met && <Check className="h-2.5 w-2.5" />}
                                </span>
                                {rule.label}
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-neutral-900">Confirm password *</Label>
                        <div className="relative">
                          <Input
                            type={showConfirmPassword ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="Confirm password"
                            value={formData.confirmPassword}
                            onChange={(e) => updateField('confirmPassword', e.target.value)}
                            className={`h-12 rounded-xl px-4 bg-white text-[15px] pr-12 ${
                              formData.confirmPassword && formData.password !== formData.confirmPassword 
                                ? 'border-red-300 focus:border-red-500' 
                                : 'border-neutral-300 focus:border-[#174D3A]'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-black/45 hover:text-black/70"
                          >
                            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                        {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                          <p className="text-xs text-red-500">Passwords do not match</p>
                        )}
                      </div>

                      <Separator className="my-6" />

                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="terms"
                            checked={formData.termsAccepted}
                            onCheckedChange={(v) => updateField('termsAccepted', v)}
                            className="mt-1 border-[#174D3A] data-[state=checked]:bg-[#174D3A] data-[state=checked]:text-white"
                          />
                          <label htmlFor="terms" className="text-sm text-black/70 leading-relaxed cursor-pointer">
                            I agree to the <a href="/terms" className="text-[#174D3A] hover:underline font-medium">Terms of Service</a> and{" "}
                            <a href="/terms" className="text-[#174D3A] hover:underline font-medium">Partner Agreement</a>
                          </label>
                        </div>
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="privacy"
                            checked={formData.privacyAccepted}
                            onCheckedChange={(v) => updateField('privacyAccepted', v)}
                            className="mt-1 border-[#174D3A] data-[state=checked]:bg-[#174D3A] data-[state=checked]:text-white"
                          />
                          <label htmlFor="privacy" className="text-sm text-black/70 leading-relaxed cursor-pointer">
                            I agree to the <a href="/terms" className="text-[#174D3A] hover:underline font-medium">Privacy Policy</a> and consent to receive important updates
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <Button
                variant="ghost"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="gap-2 text-black/70 hover:text-black"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>

              {currentStep < 4 ? (
                <Button 
                  onClick={nextStep} 
                  className="gap-2 h-12 px-7 rounded-xl text-base bg-[#174D3A] hover:bg-[#123E2F] text-white font-semibold"
                >
                  Continue
                  <ChevronRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !validateStep(4)}
                  className="gap-2 h-12 px-7 rounded-xl text-base bg-[#174D3A] hover:bg-[#123E2F] text-white font-semibold min-w-44"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-black/50">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Free to join</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>No hidden fees</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span>List when you're ready</span>
              </div>
            </div>

          <div className="flex items-center gap-4 mt-8 mb-5">
            <div className="flex-1 border-t border-neutral-200" />
            <span className="text-sm text-neutral-500">Already a partner?</span>
            <div className="flex-1 border-t border-neutral-200" />
          </div>
          <Button
            variant="outline"
            className="w-full h-12 rounded-xl text-base font-semibold bg-white border-[#174D3A] text-[#174D3A] hover:bg-[#174D3A]/5 hover:text-[#174D3A]"
            onClick={() => navigate("/partner-login")}
          >
            Sign in
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PartnerOnboarding;