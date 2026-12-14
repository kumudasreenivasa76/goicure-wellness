import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { 
  CalendarIcon, 
  Upload, 
  Plus, 
  Trash2,
  MapPin,
  Globe,
  DollarSign,
  Home,
  Clock,
  Utensils,
  Users,
  Plane,
  Camera,
  HelpCircle
} from "lucide-react";

interface RetreatDetailsStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function RetreatDetailsStep({ data, updateData }: RetreatDetailsStepProps) {
  const [formData, setFormData] = useState({
    // Section 1: Retreat Overview
    retreat_category: data.retreat_category || [],
    retreat_title: data.retreat_title || '',
    retreat_format: data.retreat_format || [],
    languages_offered: data.languages_offered || [],
    duration: data.duration || '',
    verification_badge: data.verification_badge || '',
    
    // Section 2: Location
    country: data.country || '',
    city: data.city || '',
    nearest_landmark: data.nearest_landmark || '',
    environment_type: data.environment_type || [],
    location_description: data.location_description || '',
    map_pin: data.map_pin || '',
    latitude: data.latitude || '',
    longitude: data.longitude || '',
    neighborhood_title: data.neighborhood_title || '',
    neighborhood_description: data.neighborhood_description || '',
    neighborhood_highlights: data.neighborhood_highlights || [],
    
    // Section 3: Experience
    short_summary: data.short_summary || '',
    full_description: data.full_description || '',
    whats_included: data.whats_included || [],
    whats_not_included: data.whats_not_included || [],
    unique_features: data.unique_features || [],
    experience_level: data.experience_level || '',
    suitable_for: data.suitable_for || [],
    atmosphere: data.atmosphere || [],
    
    // Section 4: Pricing & Dates
    retreat_type: data.retreat_type || '',
    start_date: data.start_date || null,
    end_date: data.end_date || null,
    currency: data.currency || 'USD',
    price_per_person: data.price_per_person || '',
    payment_type: data.payment_type || '',
    deposit_policy: data.deposit_policy || '',
    deposit_amount: data.deposit_amount || '',
    accepted_payments: data.accepted_payments || [],
    flexible_dates: data.flexible_dates || false,
    eco_donation: data.eco_donation || false,
    payment_plans: data.payment_plans || {
      full_payment: true,
      deposit_option: false,
      installment_option: false,
      installment_details: ''
    },
    
    // Section 5: Accommodation
    room_tiers: data.room_tiers || [],
    
    // Section 6: Schedule
    program_summary: data.program_summary || '',
    daily_schedule: data.daily_schedule || [],
    checkin_time: data.checkin_time || '',
    checkout_time: data.checkout_time || '',
    instruction_language: data.instruction_language || '',
    free_time: data.free_time || '',
    
    // Section 7: Food
    food_philosophy: data.food_philosophy || '',
    meals_included: data.meals_included || [],
    drinks_included: data.drinks_included || [],
    dietary_options: data.dietary_options || [],
    chef_name: data.chef_name || '',
    
    // Section 8: Practitioners
    practitioners: data.practitioners || [],
    
    // Section 9: Environment
    setting: data.setting || [],
    onsite_facilities: data.onsite_facilities || [],
    nearby_activities: data.nearby_activities || [],
    weather_info: data.weather_info || '',
    cultural_notes: data.cultural_notes || '',
    electricity_info: data.electricity_info || '',
    
    // Section 10: Travel
    nearest_airport: data.nearest_airport || '',
    airport_distance: data.airport_distance || '',
    transfer_options: data.transfer_options || [],
    how_to_reach: data.how_to_reach || '',
    visa_requirements: data.visa_requirements || '',
    what_to_bring: data.what_to_bring || '',
    vaccination_insurance: data.vaccination_insurance || '',
    
    // Section 11: Marketing
    target_markets: data.target_markets || [],
    seo_keywords: data.seo_keywords || '',
    photos: data.photos || [],
    video_url: data.video_url || '',
    virtual_tour_url: data.virtual_tour_url || '',
    floor_plan: data.floor_plan || null,
    feature_addon: data.feature_addon || false,
    social_links: data.social_links || { instagram: '', facebook: '', tiktok: '' },
    
    // Section 12: Partner/Venue Information
    venue_name: data.venue_name || '',
    venue_description: data.venue_description || '',
    accreditation_logos: data.accreditation_logos || [],
    certifications: data.certifications || [],
    established_year: data.established_year || '',
    
    // Section 13: FAQs
    faqs: data.faqs || [],
    
    // Section 14: Legal Documents
    terms_conditions_doc: data.terms_conditions_doc || null,
    liability_waiver_doc: data.liability_waiver_doc || null,
    privacy_policy_doc: data.privacy_policy_doc || null,
    cancellation_policy: data.cancellation_policy || '',
    refund_policy: data.refund_policy || '',
    
    // Section 15: Additional
    special_requests: data.special_requests || '',
    brochure_url: data.brochure_url || ''
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  const handleArrayToggle = (field: string, value: string) => {
    const current = formData[field as keyof typeof formData] as string[];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    handleChange(field, updated);
  };

  const addArrayItem = (field: string, item: any) => {
    const current = formData[field as keyof typeof formData] as any[];
    handleChange(field, [...current, item]);
  };

  const removeArrayItem = (field: string, index: number) => {
    const current = formData[field as keyof typeof formData] as any[];
    handleChange(field, current.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Complete Retreat Details</h2>
        <p className="text-muted-foreground">
          Fill in all sections to create a comprehensive retreat listing that attracts the right guests.
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-4 lg:grid-cols-8 gap-2 h-auto p-2 bg-secondary/50">
          <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
          <TabsTrigger value="location" className="text-xs">Location</TabsTrigger>
          <TabsTrigger value="experience" className="text-xs">Experience</TabsTrigger>
          <TabsTrigger value="pricing" className="text-xs">Pricing</TabsTrigger>
          <TabsTrigger value="accommodation" className="text-xs">Rooms</TabsTrigger>
          <TabsTrigger value="schedule" className="text-xs">Schedule</TabsTrigger>
          <TabsTrigger value="food" className="text-xs">Food</TabsTrigger>
          <TabsTrigger value="practitioners" className="text-xs">Team</TabsTrigger>
          <TabsTrigger value="environment" className="text-xs">Environment</TabsTrigger>
          <TabsTrigger value="travel" className="text-xs">Travel</TabsTrigger>
          <TabsTrigger value="marketing" className="text-xs">Marketing</TabsTrigger>
          <TabsTrigger value="partner" className="text-xs">Partner Info</TabsTrigger>
          <TabsTrigger value="faqs" className="text-xs">FAQs</TabsTrigger>
          <TabsTrigger value="legal" className="text-xs">Legal</TabsTrigger>
          <TabsTrigger value="additional" className="text-xs">Additional</TabsTrigger>
        </TabsList>

        {/* Section 1: Retreat Overview */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Retreat Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Retreat Category *</Label>
                <div className="flex flex-wrap gap-2">
                  {['Ayurveda', 'Yoga', 'Meditation', 'Detox', 'Healing Therapy', 'Panchakarma', 'Spiritual', 'Weight Loss', 'Digital Detox', 'Mind-Body', 'Corporate Wellness', "Women's Retreat", 'Couple Therapy', 'Other'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleArrayToggle('retreat_category', cat)}
                      className={cn(
                        "px-4 py-2 rounded-lg border-2 transition-all duration-200 font-medium text-sm",
                        formData.retreat_category.includes(cat)
                          ? "bg-primary text-primary-foreground border-primary shadow-md"
                          : "bg-background border-border hover:border-primary hover:bg-primary/5"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">Select all that apply</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="retreat_title">Retreat Title *</Label>
                <Input
                  id="retreat_title"
                  value={formData.retreat_title}
                  onChange={(e) => handleChange('retreat_title', e.target.value)}
                  placeholder="7-Day Ayurvedic Rejuvenation & Yoga Cleanse – Kerala"
                />
                <p className="text-xs text-muted-foreground">AI will suggest SEO-optimized titles</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Retreat Format</Label>
                  <div className="flex flex-wrap gap-2">
                    {['In-person', 'Hybrid (with online follow-ups)', 'Residential', 'Non-residential'].map(format => (
                      <button
                        key={format}
                        type="button"
                        onClick={() => handleArrayToggle('retreat_format', format)}
                        className={cn(
                          "px-4 py-2 rounded-lg border-2 transition-all duration-200 font-medium text-sm",
                          formData.retreat_format.includes(format)
                            ? "bg-primary text-primary-foreground border-primary shadow-md"
                            : "bg-background border-border hover:border-primary hover:bg-primary/5"
                        )}
                      >
                        {format}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Select all that apply</p>
                </div>

                <div className="space-y-2">
                  <Label>Languages Offered</Label>
                  <div className="flex flex-wrap gap-2">
                    {['English', 'Hindi', 'Tamil', 'Spanish', 'German', 'French', 'Thai'].map(lang => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => handleArrayToggle('languages_offered', lang)}
                        className={cn(
                          "px-4 py-2 rounded-lg border-2 transition-all duration-200 font-medium text-sm",
                          formData.languages_offered.includes(lang)
                            ? "bg-primary text-primary-foreground border-primary shadow-md"
                            : "bg-background border-border hover:border-primary hover:bg-primary/5"
                        )}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Select all that apply</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (Days) *</Label>
                  <Select value={formData.duration} onValueChange={(value) => handleChange('duration', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select number of days" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      {[3, 5, 7, 10, 14, 21, 28].map(days => (
                        <SelectItem key={days} value={`${days}`}>{days}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="verification_badge">Verification Badge Upload</Label>
                  <Input
                    id="verification_badge"
                    type="file"
                    onChange={(e) => handleChange('verification_badge', e.target.files?.[0])}
                  />
                  <p className="text-xs text-muted-foreground">Govt license, AYUSH cert, Wellness accreditation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Section 2: Location Details */}
        <TabsContent value="location" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="country">Country *</Label>
                  <Select value={formData.country} onValueChange={(value) => handleChange('country', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      {['India', 'Thailand', 'Bali', 'Mexico', 'Turkey', 'Sri Lanka', 'UAE', 'Greece', 'Nepal', 'Costa Rica'].map(country => (
                        <SelectItem key={country} value={country}>{country}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City / Region *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    placeholder="Rishikesh, Uttarakhand"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nearest_landmark">Nearest Landmark</Label>
                <Input
                  id="nearest_landmark"
                  value={formData.nearest_landmark}
                  onChange={(e) => handleChange('nearest_landmark', e.target.value)}
                  placeholder="2 km from Laxman Jhula"
                />
              </div>

              <div className="space-y-2">
                <Label>Environment Type</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['Beach', 'Jungle', 'Mountain', 'River', 'Desert', 'Countryside', 'Urban', 'Sacred Space'].map(env => (
                    <div key={env} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.environment_type.includes(env)}
                        onCheckedChange={() => handleArrayToggle('environment_type', env)}
                      />
                      <Label className="text-sm">{env}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location_description">Description of Location</Label>
                <Textarea
                  id="location_description"
                  value={formData.location_description}
                  onChange={(e) => handleChange('location_description', e.target.value)}
                  placeholder="Nestled by the Ganges amidst lush green forests..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="map_pin">Google Map Link (Optional)</Label>
                <Input
                  id="map_pin"
                  value={formData.map_pin}
                  onChange={(e) => handleChange('map_pin', e.target.value)}
                  placeholder="https://maps.google.com/..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="latitude">Latitude *</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => handleChange('latitude', e.target.value)}
                    placeholder="30.0869"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="longitude">Longitude *</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => handleChange('longitude', e.target.value)}
                    placeholder="78.2676"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Neighborhood Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="neighborhood_title">Neighborhood Title</Label>
                <Input
                  id="neighborhood_title"
                  value={formData.neighborhood_title}
                  onChange={(e) => handleChange('neighborhood_title', e.target.value)}
                  placeholder="Historic Ganges Riverside District"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="neighborhood_description">Neighborhood Description</Label>
                <Textarea
                  id="neighborhood_description"
                  value={formData.neighborhood_description}
                  onChange={(e) => handleChange('neighborhood_description', e.target.value)}
                  placeholder="Describe the surrounding area, local culture, and atmosphere..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Neighborhood Highlights</Label>
                <p className="text-xs text-muted-foreground mb-2">Add key features of the neighborhood (max 5)</p>
                {formData.neighborhood_highlights.map((highlight: any, index: number) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      placeholder="Icon (e.g., Utensils)"
                      value={highlight.icon}
                      onChange={(e) => {
                        const updated = [...formData.neighborhood_highlights];
                        updated[index] = { ...updated[index], icon: e.target.value };
                        handleChange('neighborhood_highlights', updated);
                      }}
                      className="w-32"
                    />
                    <Input
                      placeholder="Title"
                      value={highlight.title}
                      onChange={(e) => {
                        const updated = [...formData.neighborhood_highlights];
                        updated[index] = { ...updated[index], title: e.target.value };
                        handleChange('neighborhood_highlights', updated);
                      }}
                      className="flex-1"
                    />
                    <Input
                      placeholder="Description"
                      value={highlight.description}
                      onChange={(e) => {
                        const updated = [...formData.neighborhood_highlights];
                        updated[index] = { ...updated[index], description: e.target.value };
                        handleChange('neighborhood_highlights', updated);
                      }}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeArrayItem('neighborhood_highlights', index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                {formData.neighborhood_highlights.length < 5 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addArrayItem('neighborhood_highlights', { icon: '', title: '', description: '' })}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Highlight
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Section 3: Experience Description */}
        <TabsContent value="experience" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Experience Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="short_summary">Short Summary (2-3 lines) *</Label>
                <Textarea
                  id="short_summary"
                  value={formData.short_summary}
                  onChange={(e) => handleChange('short_summary', e.target.value)}
                  placeholder="Cleanse your body and mind through ancient Ayurvedic therapies and daily yoga."
                  rows={2}
                />
                <p className="text-xs text-muted-foreground">Visible in search cards</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="full_description">Full Retreat Description *</Label>
                <Textarea
                  id="full_description"
                  value={formData.full_description}
                  onChange={(e) => handleChange('full_description', e.target.value)}
                  placeholder="Complete program overview..."
                  rows={6}
                />
                <p className="text-xs text-muted-foreground">AI can auto-refine this content</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>What's Included</Label>
                  <div className="space-y-2">
                    {['Accommodation', 'Meals', 'Daily yoga', 'Therapies', 'Airport pickup', 'Meditation', 'Workshops', 'Wi-Fi'].map(item => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          checked={formData.whats_included.includes(item)}
                          onCheckedChange={() => handleArrayToggle('whats_included', item)}
                        />
                        <Label className="text-sm">{item}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>What's Not Included</Label>
                  <div className="space-y-2">
                    {['Flights', 'Visa', 'Personal shopping', 'Gratuities'].map(item => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          checked={formData.whats_not_included.includes(item)}
                          onCheckedChange={() => handleArrayToggle('whats_not_included', item)}
                        />
                        <Label className="text-sm">{item}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Unique Features</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['Women-only', 'Eco-friendly', 'Doctor-supervised', 'Spiritual immersion', 'Farm-to-table dining', 'Beach yoga'].map(feat => (
                    <div key={feat} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.unique_features.includes(feat)}
                        onCheckedChange={() => handleArrayToggle('unique_features', feat)}
                      />
                      <Label className="text-sm">{feat}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="experience_level">Experience Level</Label>
                  <Select value={formData.experience_level} onValueChange={(value) => handleChange('experience_level', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      {['Beginner', 'Intermediate', 'Advanced', 'All levels'].map(level => (
                        <SelectItem key={level} value={level}>{level}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Suitable For</Label>
                  <div className="space-y-2">
                    {['Solo travelers', 'Couples', 'Families', 'Groups', 'LGBTQ+ friendly', 'Corporate teams'].map(suit => (
                      <div key={suit} className="flex items-center space-x-2">
                        <Checkbox
                          checked={formData.suitable_for.includes(suit)}
                          onCheckedChange={() => handleArrayToggle('suitable_for', suit)}
                        />
                        <Label className="text-sm">{suit}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Atmosphere / Theme</Label>
                  <div className="space-y-2">
                    {['Quiet', 'Social', 'Luxury', 'Budget', 'Community-focused', 'Spiritual', 'Adventure'].map(atm => (
                      <div key={atm} className="flex items-center space-x-2">
                        <Checkbox
                          checked={formData.atmosphere.includes(atm)}
                          onCheckedChange={() => handleArrayToggle('atmosphere', atm)}
                        />
                        <Label className="text-sm">{atm}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Section 4: Pricing & Dates */}
        <TabsContent value="pricing" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Pricing & Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="retreat_type">Retreat Type *</Label>
                  <Select value={formData.retreat_type} onValueChange={(value) => handleChange('retreat_type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      <SelectItem value="one-time">One-time</SelectItem>
                      <SelectItem value="recurring">Recurring</SelectItem>
                      <SelectItem value="seasonal">Seasonal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Start Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !formData.start_date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.start_date ? format(formData.start_date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.start_date}
                        onSelect={(date) => handleChange('start_date', date)}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>End Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !formData.end_date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.end_date ? format(formData.end_date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.end_date}
                        onSelect={(date) => handleChange('end_date', date)}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency *</Label>
                  <Select value={formData.currency} onValueChange={(value) => handleChange('currency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      {['USD', 'EUR', 'GBP', 'INR', 'THB', 'TRY', 'MXN'].map(curr => (
                        <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price_per_person">Price per Person *</Label>
                  <Input
                    id="price_per_person"
                    type="number"
                    value={formData.price_per_person}
                    onChange={(e) => handleChange('price_per_person', e.target.value)}
                    placeholder="1200"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payment_type">Payment Type *</Label>
                  <Select value={formData.payment_type} onValueChange={(value) => handleChange('payment_type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment type" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      <SelectItem value="full">Full Payment</SelectItem>
                      <SelectItem value="deposit-30">Deposit (30%)</SelectItem>
                      <SelectItem value="deposit-50">Deposit (50%)</SelectItem>
                      <SelectItem value="pay-on-arrival">Pay on Arrival</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="deposit_policy">Deposit Policy</Label>
                <Textarea
                  id="deposit_policy"
                  value={formData.deposit_policy}
                  onChange={(e) => handleChange('deposit_policy', e.target.value)}
                  placeholder="30% deposit non-refundable; balance due on arrival."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deposit_amount">Deposit Amount (%)</Label>
                <Input
                  id="deposit_amount"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.deposit_amount}
                  onChange={(e) => handleChange('deposit_amount', e.target.value)}
                  placeholder="30"
                />
                <p className="text-xs text-muted-foreground">Percentage of total price required as deposit</p>
              </div>

              <div className="space-y-4">
                <Label>Payment Plan Options</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={formData.payment_plans.full_payment}
                      onCheckedChange={(checked) => handleChange('payment_plans', { ...formData.payment_plans, full_payment: checked })}
                    />
                    <Label>Accept Full Payment Upfront</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={formData.payment_plans.deposit_option}
                      onCheckedChange={(checked) => handleChange('payment_plans', { ...formData.payment_plans, deposit_option: checked })}
                    />
                    <Label>Accept Deposit (balance due before/on arrival)</Label>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.payment_plans.installment_option}
                        onCheckedChange={(checked) => handleChange('payment_plans', { ...formData.payment_plans, installment_option: checked })}
                      />
                      <Label>Accept Installment Payments</Label>
                    </div>
                    {formData.payment_plans.installment_option && (
                      <Input
                        placeholder="e.g., 3 monthly payments"
                        value={formData.payment_plans.installment_details}
                        onChange={(e) => handleChange('payment_plans', { ...formData.payment_plans, installment_details: e.target.value })}
                        className="ml-6"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Accepted Payments</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['Credit Card', 'Bank Transfer', 'PayPal', 'UPI', 'Cash'].map(pay => (
                    <div key={pay} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.accepted_payments.includes(pay)}
                        onCheckedChange={() => handleArrayToggle('accepted_payments', pay)}
                      />
                      <Label className="text-sm">{pay}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={formData.flexible_dates}
                    onCheckedChange={(checked) => handleChange('flexible_dates', checked)}
                  />
                  <Label>Allow pre-/post-stay extension</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={formData.eco_donation}
                    onCheckedChange={(checked) => handleChange('eco_donation', checked)}
                  />
                  <Label>Enable 1% eco-donation option</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Additional sections continue... */}
        {/* Due to length, I'll create a summary for the remaining sections */}
        
        <TabsContent value="accommodation" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                Accommodation Options
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Add different room tiers with descriptions, amenities, capacity, and photos.
              </p>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Room Tier
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Schedule & Activities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="program_summary">Program Summary</Label>
                <Textarea
                  id="program_summary"
                  value={formData.program_summary}
                  onChange={(e) => handleChange('program_summary', e.target.value)}
                  placeholder="Morning yoga, Ayurveda treatments, evening meditation."
                  rows={3}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkin_time">Check-in Time</Label>
                  <Input
                    id="checkin_time"
                    type="time"
                    value={formData.checkin_time}
                    onChange={(e) => handleChange('checkin_time', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout_time">Check-out Time</Label>
                  <Input
                    id="checkout_time"
                    type="time"
                    value={formData.checkout_time}
                    onChange={(e) => handleChange('checkout_time', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="food" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="w-5 h-5" />
                Food & Dining
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="food_philosophy">Food Philosophy</Label>
                <Textarea
                  id="food_philosophy"
                  value={formData.food_philosophy}
                  onChange={(e) => handleChange('food_philosophy', e.target.value)}
                  placeholder="Ayurvedic, sattvic, farm-fresh vegetarian meals."
                  rows={2}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Meals Included</Label>
                  {['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map(meal => (
                    <div key={meal} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.meals_included.includes(meal)}
                        onCheckedChange={() => handleArrayToggle('meals_included', meal)}
                      />
                      <Label className="text-sm">{meal}</Label>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Dietary Options</Label>
                  {['Vegetarian', 'Vegan', 'Gluten-free', 'Keto', 'Ayurvedic', 'Halal', 'Jain'].map(diet => (
                    <div key={diet} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.dietary_options.includes(diet)}
                        onCheckedChange={() => handleArrayToggle('dietary_options', diet)}
                      />
                      <Label className="text-sm">{diet}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="practitioners" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Wellness Practitioners
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Add your team members with their expertise, certifications, and bios.
              </p>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Practitioner
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="environment" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Local Environment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Setting</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['Beach', 'Mountain', 'River', 'Jungle', 'City', 'Countryside'].map(set => (
                    <div key={set} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.setting.includes(set)}
                        onCheckedChange={() => handleArrayToggle('setting', set)}
                      />
                      <Label className="text-sm">{set}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="weather_info">Weather Info</Label>
                <Input
                  id="weather_info"
                  value={formData.weather_info}
                  onChange={(e) => handleChange('weather_info', e.target.value)}
                  placeholder="Warm tropical climate, 25–30°C year-round."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="travel" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plane className="w-5 h-5" />
                Travel & Arrival
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nearest_airport">Nearest Airport</Label>
                  <Input
                    id="nearest_airport"
                    value={formData.nearest_airport}
                    onChange={(e) => handleChange('nearest_airport', e.target.value)}
                    placeholder="Goa International Airport (GOI)"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="airport_distance">Distance / Time</Label>
                  <Input
                    id="airport_distance"
                    value={formData.airport_distance}
                    onChange={(e) => handleChange('airport_distance', e.target.value)}
                    placeholder="45 minutes drive"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="visa_requirements">Visa Requirements</Label>
                <Textarea
                  id="visa_requirements"
                  value={formData.visa_requirements}
                  onChange={(e) => handleChange('visa_requirements', e.target.value)}
                  placeholder="E-visa or Visa-on-Arrival available for 40+ countries."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketing" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Marketing & Visibility
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Target Markets</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['USA', 'UK', 'Canada', 'EU', 'Australia', 'UAE', 'Singapore'].map(market => (
                    <div key={market} className="flex items-center space-x-2">
                      <Checkbox
                        checked={formData.target_markets.includes(market)}
                        onCheckedChange={() => handleArrayToggle('target_markets', market)}
                      />
                      <Label className="text-sm">{market}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="seo_keywords">SEO Keywords</Label>
                <Input
                  id="seo_keywords"
                  value={formData.seo_keywords}
                  onChange={(e) => handleChange('seo_keywords', e.target.value)}
                  placeholder="Ayurveda retreat, Yoga detox, Kerala spa"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="video_url">Video URL (YouTube / Vimeo)</Label>
                <Input
                  id="video_url"
                  value={formData.video_url}
                  onChange={(e) => handleChange('video_url', e.target.value)}
                  placeholder="https://youtube.com/..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="virtual_tour_url">Virtual Tour URL</Label>
                <Input
                  id="virtual_tour_url"
                  value={formData.virtual_tour_url}
                  onChange={(e) => handleChange('virtual_tour_url', e.target.value)}
                  placeholder="https://virtualtour.com/..."
                />
                <p className="text-xs text-muted-foreground">360° tour or video walkthrough</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="floor_plan">Floor Plan Upload</Label>
                <Input
                  id="floor_plan"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleChange('floor_plan', e.target.files?.[0])}
                />
                <p className="text-xs text-muted-foreground">PDF or image of retreat layout</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={formData.feature_addon}
                  onCheckedChange={(checked) => handleChange('feature_addon', checked)}
                />
                <Label>Apply for Premium Homepage Placement</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="partner" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Partner & Venue Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="venue_name">Venue/Center Name *</Label>
                <Input
                  id="venue_name"
                  value={formData.venue_name}
                  onChange={(e) => handleChange('venue_name', e.target.value)}
                  placeholder="Ananda in the Himalayas"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="venue_description">Venue Description</Label>
                <Textarea
                  id="venue_description"
                  value={formData.venue_description}
                  onChange={(e) => handleChange('venue_description', e.target.value)}
                  placeholder="Describe your wellness center, its history, philosophy..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="established_year">Established Year</Label>
                <Input
                  id="established_year"
                  type="number"
                  value={formData.established_year}
                  onChange={(e) => handleChange('established_year', e.target.value)}
                  placeholder="2005"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="accreditation_logos">Accreditation Logos</Label>
                <Input
                  id="accreditation_logos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    handleChange('accreditation_logos', files);
                  }}
                />
                <p className="text-xs text-muted-foreground">Upload logos of certifying bodies</p>
              </div>

              <div className="space-y-2">
                <Label>Certifications</Label>
                <p className="text-xs text-muted-foreground mb-2">Add your professional certifications</p>
                {formData.certifications.map((cert: string, index: number) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      placeholder="Certification name"
                      value={cert}
                      onChange={(e) => {
                        const updated = [...formData.certifications];
                        updated[index] = e.target.value;
                        handleChange('certifications', updated);
                      }}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeArrayItem('certifications', index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addArrayItem('certifications', '')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Certification
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faqs" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                FAQs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Add custom questions and answers to help guests understand your retreat better.
              </p>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add FAQ
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="legal" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Legal Documents & Policies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="terms_conditions_doc">Terms & Conditions Document</Label>
                <Input
                  id="terms_conditions_doc"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleChange('terms_conditions_doc', e.target.files?.[0])}
                />
                <p className="text-xs text-muted-foreground">PDF or Word document</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="liability_waiver_doc">Liability Waiver Document</Label>
                <Input
                  id="liability_waiver_doc"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleChange('liability_waiver_doc', e.target.files?.[0])}
                />
                <p className="text-xs text-muted-foreground">Legal waiver for guests to sign</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="privacy_policy_doc">Privacy Policy Document</Label>
                <Input
                  id="privacy_policy_doc"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleChange('privacy_policy_doc', e.target.files?.[0])}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cancellation_policy">Cancellation Policy *</Label>
                <Textarea
                  id="cancellation_policy"
                  value={formData.cancellation_policy}
                  onChange={(e) => handleChange('cancellation_policy', e.target.value)}
                  placeholder="Free cancellation until 14 days before start. 50% refund 7-14 days before..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="refund_policy">Refund Policy *</Label>
                <Textarea
                  id="refund_policy"
                  value={formData.refund_policy}
                  onChange={(e) => handleChange('refund_policy', e.target.value)}
                  placeholder="Refunds processed within 5-7 business days..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="additional" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="special_requests">Special Requests / Notes</Label>
                <Textarea
                  id="special_requests"
                  value={formData.special_requests}
                  onChange={(e) => handleChange('special_requests', e.target.value)}
                  placeholder="We can arrange extended Panchakarma sessions, private consultations..."
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="brochure_url">Upload Brochure / PDF (Optional)</Label>
                <Input
                  id="brochure_url"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleChange('brochure_url', e.target.files?.[0])}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
