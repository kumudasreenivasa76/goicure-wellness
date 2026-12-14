import { useState, useRef } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { 
  Upload, Save, Globe, Phone, Mail, MapPin, Building2, User, Users,
  CreditCard, Shield, Settings, Plus, Trash2, Edit2, CheckCircle2,
  Briefcase, Languages, Clock, Wallet, Building, FileText, UserPlus
} from "lucide-react";
import { toast } from "sonner";
import { useOwnerPasswordCheck } from "@/components/partner/OwnerPasswordCheck";
import { PhoneField } from "@/components/partner/PhoneField";
import { AddressLookup } from "@/components/partner/AddressLookup";
import { motion, AnimatePresence } from "framer-motion";

// Types
interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'finance' | 'support';
  status: 'active' | 'pending' | 'inactive';
  avatar?: string;
}

interface AccountProfile {
  // Account Type
  role: string;
  preferredLanguage: string;
  timezone: string;
  
  // Owner/Primary Contact
  firstName: string;
  lastName: string;
  displayName: string;
  profilePhoto: string;
  email: string;
  phone: string;
  phoneCountry: string;
  whatsappCountry: string;
  supportPhoneCountry: string;
  whatsapp: string;
  position: string;
  
  // Business Details
  legalBusinessName: string;
  brandName: string;
  businessRegNumber: string;
  vatId: string;
  businessAddress: string;
  businessCity: string;
  businessCountry: string;
  businessPostalCode: string;
  supportEmail: string;
  supportPhone: string;
  
  // Payout & Billing
  payoutMethod: 'stripe' | 'bank_transfer' | 'paypal';
  payoutCurrency: string;
  beneficiaryName: string;
  bankName: string;
  bankAccountNumber: string;
  bankRoutingNumber: string;
  bankSwiftCode: string;
  billingContactEmail: string;
  stripeConnected: boolean;
  paypalEmail: string;
}

const ROLE_OTHER = 'other';
const ROLES = [
  { value: 'founder', label: 'Founder / Owner' },
  { value: 'director', label: 'Retreat director' },
  { value: 'manager', label: 'Manager' },
  { value: 'teacher', label: 'Teacher / Guide' },
  { value: 'bookings', label: 'Bookings and guest care' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'operations', label: 'Operations' },
  { value: 'finance', label: 'Finance' },
  { value: ROLE_OTHER, label: 'Other' },
];

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'hi', label: 'Hindi' },
  { value: 'it', label: 'Italian' },
  { value: 'ja', label: 'Japanese' },
  { value: 'zh', label: 'Chinese' },
];

const TIMEZONES = [
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { value: 'America/New_York', label: 'Eastern Time (US & Canada)' },
  { value: 'America/Chicago', label: 'Central Time (US & Canada)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (US & Canada)' },
  { value: 'Europe/London', label: 'London (GMT)' },
  { value: 'Europe/Paris', label: 'Paris, Berlin, Rome' },
  { value: 'Asia/Dubai', label: 'Dubai, Abu Dhabi' },
  { value: 'Asia/Kolkata', label: 'Mumbai, New Delhi' },
  { value: 'Asia/Singapore', label: 'Singapore' },
  { value: 'Asia/Tokyo', label: 'Tokyo, Japan' },
  { value: 'Australia/Sydney', label: 'Sydney, Australia' },
  { value: 'Pacific/Auckland', label: 'Auckland, New Zealand' },
];

const CURRENCIES = [
  { value: 'USD', label: 'USD - US Dollar' },
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'GBP', label: 'GBP - British Pound' },
  { value: 'INR', label: 'INR - Indian Rupee' },
  { value: 'AUD', label: 'AUD - Australian Dollar' },
  { value: 'CAD', label: 'CAD - Canadian Dollar' },
  { value: 'THB', label: 'THB - Thai Baht' },
  { value: 'IDR', label: 'IDR - Indonesian Rupiah' },
  { value: 'MXN', label: 'MXN - Mexican Peso' },
  { value: 'CHF', label: 'CHF - Swiss Franc' },
];

const TEAM_ROLES = [
  { value: 'admin', label: 'Admin', description: 'Full access to all features' },
  { value: 'editor', label: 'Editor', description: 'Can edit retreats and content' },
  { value: 'finance', label: 'Finance', description: 'View and manage payments' },
  { value: 'support', label: 'Support', description: 'Handle customer inquiries' },
];

const ManageProfile = () => {
  const [activeTab, setActiveTab] = useState("account");
  const [isTeamDialogOpen, setIsTeamDialogOpen] = useState(false);
  const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [profile, setProfile] = useState<AccountProfile>({
    role: 'founder',
    preferredLanguage: 'en',
    timezone: 'UTC',
    firstName: '',
    lastName: '',
    displayName: '',
    profilePhoto: '',
    email: '',
    phone: '',
    phoneCountry: 'US',
    whatsappCountry: 'US',
    supportPhoneCountry: 'US',
    whatsapp: '',
    position: '',
    legalBusinessName: '',
    brandName: '',
    businessRegNumber: '',
    vatId: '',
    businessAddress: '',
    businessCity: '',
    businessCountry: '',
    businessPostalCode: '',
    supportEmail: '',
    supportPhone: '',
    payoutMethod: 'bank_transfer',
    payoutCurrency: 'USD',
    beneficiaryName: '',
    bankName: '',
    bankAccountNumber: '',
    bankRoutingNumber: '',
    bankSwiftCode: '',
    billingContactEmail: '',
    stripeConnected: false,
    paypalEmail: '',
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active' },
  ]);

  const [newTeamMember, setNewTeamMember] = useState({
    name: '',
    email: '',
    role: 'editor' as const,
  });

  const updateProfile = (field: keyof AccountProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    toast.success("Account saved");
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateProfile('profilePhoto', e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const { confirmOwner, ownerPasswordDialog } = useOwnerPasswordCheck();

  const openAddTeamMember = () => {
    setEditingTeamMember(null);
    setNewTeamMember({ name: '', email: '', role: 'editor' });
    setIsTeamDialogOpen(true);
  };

  const saveTeamMember = async () => {
    if (!newTeamMember.name || !newTeamMember.email) {
      toast.error("Name and email are required");
      return;
    }
    if (!(await confirmOwner("invite a teammate"))) return;
    
    const member: TeamMember = {
      id: Date.now().toString(),
      name: newTeamMember.name,
      email: newTeamMember.email,
      role: newTeamMember.role,
      status: 'pending',
    };
    
    setTeamMembers(prev => [...prev, member]);
    setIsTeamDialogOpen(false);
    toast.success("Invitation sent");
  };

  const changeTeamMemberRole = async (id: string, role: TeamMember['role']) => {
    const member = teamMembers.find(m => m.id === id);
    if (!member || member.role === role) return;
    if (!(await confirmOwner(`change ${member.name}'s role`))) return;
    setTeamMembers(prev => prev.map(m => (m.id === id ? { ...m, role } : m)));
    toast.success("Role updated");
  };

  const removeTeamMember = async (id: string) => {
    if (!(await confirmOwner("remove a teammate"))) return;
    setTeamMembers(prev => prev.filter(m => m.id !== id));
    toast.success("Removed from your team");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-neutral-50 font-jakarta">
        <PartnerSidebar />
        
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader 
            title="Account"
            subtitle="Personal details, business, payouts and team"
            actions={
              <Button onClick={handleSave} className="gap-2 h-9 px-4 rounded-lg text-sm font-medium text-white bg-[#174D3A] hover:bg-[#123E2F]">
                <Save className="h-4 w-4" />
                Save changes
              </Button>
            }
          />

          <main className="flex-1 p-4 sm:p-6 overflow-auto text-sm [&_input:not([type=file])]:h-10 [&_input]:rounded-lg [&_input]:border-neutral-300 [&_input]:bg-white [&_input]:text-sm [&_input:focus-visible]:ring-1 [&_input:focus-visible]:ring-[#174D3A] [&_input:focus-visible]:ring-offset-0 [&_textarea]:rounded-lg [&_textarea]:border-neutral-300 [&_textarea]:text-sm [&_button[role=combobox]]:h-10 [&_button[role=combobox]]:rounded-lg [&_button[role=combobox]]:border-neutral-300 [&_button[role=combobox]]:bg-white [&_button[role=combobox]]:text-sm [&_button[role=combobox]_span]:text-sm">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="mx-auto max-w-3xl space-y-6">
              <TabsList className="flex h-auto w-full justify-start gap-7 rounded-none border-b border-neutral-200 bg-transparent p-0">
                <TabsTrigger value="account" className="-mb-px rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 pt-1 text-sm font-medium text-neutral-500 shadow-none data-[state=active]:border-[#174D3A] data-[state=active]:bg-transparent data-[state=active]:text-neutral-900 data-[state=active]:shadow-none">
                  <span>Account</span>
                </TabsTrigger>
                <TabsTrigger value="business" className="-mb-px rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 pt-1 text-sm font-medium text-neutral-500 shadow-none data-[state=active]:border-[#174D3A] data-[state=active]:bg-transparent data-[state=active]:text-neutral-900 data-[state=active]:shadow-none">
                  <span>Business</span>
                </TabsTrigger>
                <TabsTrigger value="payout" className="-mb-px rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 pt-1 text-sm font-medium text-neutral-500 shadow-none data-[state=active]:border-[#174D3A] data-[state=active]:bg-transparent data-[state=active]:text-neutral-900 data-[state=active]:shadow-none">
                  <span>Payout</span>
                </TabsTrigger>
                <TabsTrigger value="team" className="-mb-px rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 pt-1 text-sm font-medium text-neutral-500 shadow-none data-[state=active]:border-[#174D3A] data-[state=active]:bg-transparent data-[state=active]:text-neutral-900 data-[state=active]:shadow-none">
                  <span>Team</span>
                </TabsTrigger>
              </TabsList>

              {/* 1) Account tab: account type and the owner's details */}
              <TabsContent value="account" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <Card className="border border-neutral-200 shadow-none rounded-xl bg-white">
                    <CardHeader className="border-b border-neutral-200 px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div>
                          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Personal details</CardTitle>
                          <CardDescription className="mt-0.5 text-[13px] leading-snug text-neutral-500">Used for sign-in and for messages about your account.</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6 px-6 py-6">
                      {/* Profile Photo */}
                      <div className="flex items-center gap-6">
                        <div className="relative">
                          <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
                            <AvatarImage src={profile.profilePhoto} />
                            <AvatarFallback className="text-2xl bg-[#174D3A]/10 text-[#174D3A]">
                              {profile.firstName?.[0]}{profile.lastName?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handlePhotoUpload}
                          />
                        </div>
                        <div className="space-y-2">
                          <Button
                            variant="outline"
                            onClick={() => fileInputRef.current?.click()}
                            className="gap-2 h-9 rounded-lg border-neutral-300 text-sm font-medium text-neutral-900 hover:bg-neutral-50 hover:text-neutral-900 [&_svg]:text-neutral-500"
                          >
                            <Upload className="h-4 w-4" />
                            Upload photo
                          </Button>
                          <p className="text-[13px] leading-snug text-neutral-500">JPG or PNG, up to 2 MB. A square photo works best.</p>
                        </div>
                      </div>

                      <Separator />

                      {/* Name Fields */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">First name *</Label>
                          <Input
                            value={profile.firstName}
                            onChange={(e) => updateProfile('firstName', e.target.value)}
                            placeholder="First name"
                            className="h-11 rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">Last name *</Label>
                          <Input
                            value={profile.lastName}
                            onChange={(e) => updateProfile('lastName', e.target.value)}
                            placeholder="Last name"
                            className="h-11 rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">Name guests see *</Label>
                          <Input
                            value={profile.displayName}
                            onChange={(e) => updateProfile('displayName', e.target.value)}
                            placeholder="How your name appears to guests"
                            className="h-11 rounded-xl"
                          />
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">
                            Email *
                          </Label>
                          <Input
                            type="email"
                            value={profile.email}
                            onChange={(e) => updateProfile('email', e.target.value)}
                            placeholder="name@example.com"
                            className="h-11 rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">
                            Phone *
                          </Label>
                          <PhoneField
                            label="Phone"
                            country={profile.phoneCountry}
                            number={profile.phone}
                            onCountryChange={(v) => updateProfile('phoneCountry', v)}
                            onNumberChange={(v) => updateProfile('phone', v)}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">WhatsApp (optional)</Label>
                          <PhoneField
                            label="WhatsApp"
                            country={profile.whatsappCountry}
                            number={profile.whatsapp}
                            onCountryChange={(v) => updateProfile('whatsappCountry', v)}
                            onNumberChange={(v) => updateProfile('whatsapp', v)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">Your role</Label>
                          <Select value={profile.role} onValueChange={(v) => updateProfile('role', v)}>
                            <SelectTrigger aria-label="Your role">
                              <SelectValue placeholder="Choose your role" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border border-neutral-200 bg-white">
                              {ROLES.map(role => (
                                <SelectItem key={role.value} value={role.value} className="rounded-lg text-sm">{role.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {profile.role === ROLE_OTHER && (
                            <Input
                              autoFocus
                              aria-label="Your role, in your own words"
                              value={profile.position}
                              maxLength={60}
                              onChange={(e) => updateProfile('position', e.target.value)}
                              placeholder="Type your role"
                            />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border border-neutral-200 shadow-none rounded-xl bg-white">
                    <CardHeader className="border-b border-neutral-200 px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div>
                          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Preferences</CardTitle>
                          <CardDescription className="mt-0.5 text-[13px] leading-snug text-neutral-500">Language and time zone for emails and dates.</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6 px-6 py-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">
                            Language
                          </Label>
                          <Select value={profile.preferredLanguage} onValueChange={(v) => updateProfile('preferredLanguage', v)}>
                            <SelectTrigger className="h-11 rounded-xl">
                              <SelectValue placeholder="Choose a language" />
                            </SelectTrigger>
                            <SelectContent>
                              {LANGUAGES.map(lang => (
                                <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">
                            Time zone *
                          </Label>
                          <Select value={profile.timezone} onValueChange={(v) => updateProfile('timezone', v)}>
                            <SelectTrigger className="h-11 rounded-xl">
                              <SelectValue placeholder="Choose a time zone" />
                            </SelectTrigger>
                            <SelectContent>
                              {TIMEZONES.map(tz => (
                                <SelectItem key={tz.value} value={tz.value}>{tz.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>


              {/* 3) Business Details Tab */}
              <TabsContent value="business" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                    <Card className="border border-neutral-200 shadow-none rounded-xl bg-white">
                      <CardHeader className="border-b border-neutral-200 px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div>
                            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Business details</CardTitle>
                            <CardDescription className="mt-0.5 text-[13px] leading-snug text-neutral-500">Legal name, address and the contact guests see.</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6 px-6 py-6">
                        {/* Company Names */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-[13px] font-medium text-neutral-700">Legal business name *</Label>
                            <Input
                              value={profile.legalBusinessName}
                              onChange={(e) => updateProfile('legalBusinessName', e.target.value)}
                              placeholder="Registered company name"
                              className="h-11 rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[13px] font-medium text-neutral-700">Brand name (public) *</Label>
                            <Input
                              value={profile.brandName}
                              onChange={(e) => updateProfile('brandName', e.target.value)}
                              placeholder="The name guests know you by"
                              className="h-11 rounded-xl"
                            />
                          </div>
                        </div>

                        {/* Registration Numbers */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-[13px] font-medium text-neutral-700">Business registration number</Label>
                            <Input
                              value={profile.businessRegNumber}
                              onChange={(e) => updateProfile('businessRegNumber', e.target.value)}
                              placeholder="Optional"
                              className="h-11 rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[13px] font-medium text-neutral-700">VAT / GST tax ID</Label>
                            <Input
                              value={profile.vatId}
                              onChange={(e) => updateProfile('vatId', e.target.value)}
                              placeholder="Optional"
                              className="h-11 rounded-xl"
                            />
                          </div>
                        </div>

                        <Separator />

                        {/* Business address: search, auto-fill and map */}
                        <div className="space-y-3">
                          <h3 className="text-[13px] font-medium text-neutral-700">Business address</h3>
                          <AddressLookup
                            value={{
                              street: profile.businessAddress,
                              city: profile.businessCity,
                              country: profile.businessCountry,
                              postalCode: profile.businessPostalCode,
                            }}
                            onChange={(address) =>
                              setProfile(prev => ({
                                ...prev,
                                businessAddress: address.street,
                                businessCity: address.city,
                                businessCountry: address.country,
                                businessPostalCode: address.postalCode,
                              }))
                            }
                          />
                        </div>

                        <Separator />

                        {/* Support Contact */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-[13px] font-medium text-neutral-700">
                              Support email (guests see this)
                            </Label>
                            <Input
                              type="email"
                              value={profile.supportEmail}
                              onChange={(e) => updateProfile('supportEmail', e.target.value)}
                              placeholder="support@yourretreat.com"
                              className="h-11 rounded-xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[13px] font-medium text-neutral-700">
                              Support phone (guests see this)
                            </Label>
                            <PhoneField
                              label="Support phone"
                              country={profile.supportPhoneCountry}
                              number={profile.supportPhone}
                              onCountryChange={(v) => updateProfile('supportPhoneCountry', v)}
                              onNumberChange={(v) => updateProfile('supportPhone', v)}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                </motion.div>
              </TabsContent>

              {/* 4) Payout & Billing Tab */}
              <TabsContent value="payout" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <Card className="border border-neutral-200 shadow-none rounded-xl bg-white">
                    <CardHeader className="border-b border-neutral-200 px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div>
                          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Payouts and billing</CardTitle>
                          <CardDescription className="mt-0.5 text-[13px] leading-snug text-neutral-500">How and where you get paid.</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6 px-6 py-6">
                      {/* Payout Method Selection */}
                      <div className="space-y-3">
                        <Label className="text-[13px] font-medium text-neutral-700">Payout method *</Label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            { value: 'stripe', label: 'Stripe', icon: CreditCard, color: 'violet' },
                            { value: 'bank_transfer', label: 'Bank Transfer', icon: Building, color: 'emerald' },
                            { value: 'paypal', label: 'PayPal', icon: Wallet, color: 'blue' },
                          ].map((method) => {
                            const Icon = method.icon;
                            return (
                              <motion.button
                                key={method.value}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => updateProfile('payoutMethod', method.value as any)}
                                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                                  profile.payoutMethod === method.value
                                    ? "border-[#174D3A] bg-[#174D3A]/10"
                                    : "border-border hover:border-[#174D3A]/50"
                                }`}
                              >
                                <div className={`p-2 rounded-lg ${
                                  profile.payoutMethod === method.value ? "bg-[#174D3A] text-primary-foreground" : "bg-muted"
                                }`}>
                                  <Icon className="h-5 w-5" />
                                </div>
                                <span className="font-medium">{method.label}</span>
                                {profile.payoutMethod === method.value && (
                                  <CheckCircle2 className="h-5 w-5 text-[#174D3A] ml-auto" />
                                )}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">Payout currency *</Label>
                          <Select value={profile.payoutCurrency} onValueChange={(v) => updateProfile('payoutCurrency', v)}>
                            <SelectTrigger className="h-11 rounded-xl">
                              <SelectValue placeholder="Choose a currency" />
                            </SelectTrigger>
                            <SelectContent>
                              {CURRENCIES.map(curr => (
                                <SelectItem key={curr.value} value={curr.value}>{curr.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-neutral-700">Beneficiary name *</Label>
                          <Input
                            value={profile.beneficiaryName}
                            onChange={(e) => updateProfile('beneficiaryName', e.target.value)}
                            placeholder="Name on account"
                            className="h-11 rounded-xl"
                          />
                        </div>
                      </div>

                      <Separator />

                      {/* Conditional Fields Based on Payment Method */}
                      <AnimatePresence mode="wait">
                        {profile.payoutMethod === 'stripe' && (
                          <motion.div
                            key="stripe"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between p-4 rounded-xl border bg-muted/30">
                              <div className="flex items-center gap-3">
                                <CreditCard className="h-8 w-8 text-[#174D3A]" />
                                <div>
                                  <p className="font-medium">Stripe Connect</p>
                                  <p className="text-sm text-muted-foreground">
                                    {profile.stripeConnected ? 'Connected and ready' : 'Connect your Stripe account'}
                                  </p>
                                </div>
                              </div>
                              <Button variant={profile.stripeConnected ? "outline" : "default"}>
                                {profile.stripeConnected ? 'Manage' : 'Connect Stripe'}
                              </Button>
                            </div>
                          </motion.div>
                        )}

                        {profile.payoutMethod === 'bank_transfer' && (
                          <motion.div
                            key="bank"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label className="text-[13px] font-medium text-neutral-700">Bank name</Label>
                                <Input
                                  value={profile.bankName}
                                  onChange={(e) => updateProfile('bankName', e.target.value)}
                                  placeholder="Your bank"
                                  className="h-11 rounded-xl"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-[13px] font-medium text-neutral-700">Account number</Label>
                                <Input
                                  value={profile.bankAccountNumber}
                                  onChange={(e) => updateProfile('bankAccountNumber', e.target.value)}
                                  placeholder="••••••••1234"
                                  className="h-11 rounded-xl"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-[13px] font-medium text-neutral-700">Routing number / sort code</Label>
                                <Input
                                  value={profile.bankRoutingNumber}
                                  onChange={(e) => updateProfile('bankRoutingNumber', e.target.value)}
                                  placeholder="123456789"
                                  className="h-11 rounded-xl"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-[13px] font-medium text-neutral-700">SWIFT/BIC code</Label>
                                <Input
                                  value={profile.bankSwiftCode}
                                  onChange={(e) => updateProfile('bankSwiftCode', e.target.value)}
                                  placeholder="BOFAUS3N"
                                  className="h-11 rounded-xl"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {profile.payoutMethod === 'paypal' && (
                          <motion.div
                            key="paypal"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4"
                          >
                            <div className="space-y-2">
                              <Label className="text-[13px] font-medium text-neutral-700">PayPal email address</Label>
                              <Input
                                type="email"
                                value={profile.paypalEmail}
                                onChange={(e) => updateProfile('paypalEmail', e.target.value)}
                                placeholder="payments@yourretreat.com"
                                className="h-11 rounded-xl"
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <Separator />

                      {/* Billing Contact */}
                      <div className="space-y-2">
                        <Label className="text-[13px] font-medium text-neutral-700">
                          Billing email *
                        </Label>
                        <Input
                          type="email"
                          value={profile.billingContactEmail}
                          onChange={(e) => updateProfile('billingContactEmail', e.target.value)}
                          placeholder="billing@yourretreat.com"
                          className="h-11 rounded-xl max-w-md"
                        />
                        <p className="text-[13px] leading-snug text-neutral-500">
                          We send invoices and payment confirmations here.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* 5) Team & Access Tab */}
              <TabsContent value="team" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <Card className="border border-neutral-200 shadow-none rounded-xl bg-white">
                    <CardHeader className="border-b border-neutral-200 px-6 py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div>
                            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Team and access</CardTitle>
                            <CardDescription className="mt-0.5 text-[13px] leading-snug text-neutral-500">People who can sign in to this account.</CardDescription>
                          </div>
                        </div>
                        <Button onClick={openAddTeamMember} className="gap-2">
                          <UserPlus className="h-4 w-4" />
                          Invite someone
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      {/* What each role can do Legend */}
                      <div className="mb-6 p-4 rounded-xl bg-muted/30 border">
                        <Label className="text-sm font-medium mb-3 block">What each role can do</Label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {TEAM_ROLES.map(role => (
                            <div key={role.value} className="flex items-start gap-2">
                              <Badge variant="outline" className="shrink-0">{role.label}</Badge>
                              <span className="text-xs text-muted-foreground">{role.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Team Members List */}
                      <div className="space-y-3">
                        {teamMembers.map((member) => (
                          <motion.div
                            key={member.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center justify-between p-4 rounded-xl border bg-card hover:bg-muted/30 transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={member.avatar} />
                                <AvatarFallback className="bg-[#174D3A]/10 text-[#174D3A]">
                                  {member.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-medium">{member.name}</p>
                                  <Badge 
                                    variant={member.status === 'active' ? 'default' : 'secondary'}
                                    className="text-xs"
                                  >
                                    {member.status}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{member.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Select value={member.role} onValueChange={(v) => changeTeamMemberRole(member.id, v as TeamMember['role'])}>
                                <SelectTrigger className="w-32 h-9 rounded-lg">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {TEAM_ROLES.map(role => (
                                    <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeTeamMember(member.id)}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </motion.div>
                        ))}

                        {teamMembers.length === 0 && (
                          <div className="text-center py-12 rounded-xl border-2 border-dashed">
                            <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground/30" />
                            <p className="text-muted-foreground mb-2">No one else on your team yet</p>
                            <Button variant="outline" onClick={openAddTeamMember} className="gap-2">
                              <Plus className="h-4 w-4" />
                              Invite your first teammate
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>

      {/* Invite a teammate Dialog */}
      <Dialog open={isTeamDialogOpen} onOpenChange={setIsTeamDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-[#174D3A]" />
              Invite a teammate
            </DialogTitle>
            <DialogDescription>
              They'll get an email with a link to join.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-[13px] font-medium text-neutral-700">Full name *</Label>
              <Input
                value={newTeamMember.name}
                onChange={(e) => setNewTeamMember(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Full name"
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[13px] font-medium text-neutral-700">Email address *</Label>
              <Input
                type="email"
                value={newTeamMember.email}
                onChange={(e) => setNewTeamMember(prev => ({ ...prev, email: e.target.value }))}
                placeholder="name@example.com"
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[13px] font-medium text-neutral-700">Role / permissions</Label>
              <Select 
                value={newTeamMember.role} 
                onValueChange={(v: any) => setNewTeamMember(prev => ({ ...prev, role: v }))}
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TEAM_ROLES.map(role => (
                    <SelectItem key={role.value} value={role.value}>
                      <div className="flex flex-col">
                        <span>{role.label}</span>
                        <span className="text-xs text-muted-foreground">{role.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTeamDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveTeamMember} className="gap-2">
              <Mail className="h-4 w-4" />
              Send invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {ownerPasswordDialog}
    </SidebarProvider>
  );
};

export default ManageProfile;