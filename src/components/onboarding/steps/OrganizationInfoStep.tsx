import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { countries, statesByCountry, citiesByState } from "@/data/countriesData";

interface OrganizationInfoStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function OrganizationInfoStep({ data, updateData }: OrganizationInfoStepProps) {
  const [formData, setFormData] = useState({
    owner_full_name: data.owner_full_name || '',
    owner_email: data.owner_email || '',
    owner_phone: data.owner_phone || '',
    owner_role: data.owner_role || '',
    retreat_name: data.retreat_name || '',
    organization_name: data.organization_name || '',
    brand_tagline: data.brand_tagline || '',
    organization_type: data.organization_type || '',
    registration_id: data.registration_id || '',
    contact_person_name: data.contact_person_name || '',
    contact_email: data.contact_email || '',
    contact_phone: data.contact_phone || '',
    website_url: data.website_url || '',
    country: data.country || '',
    state: data.state || '',
    city: data.city || '',
    address: data.address || '',
    timezone: data.timezone || '',
    languages_supported: data.languages_supported || ''
  });

  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [availableCities, setAvailableCities] = useState<string[]>([]);

  // Update available states when country changes
  useEffect(() => {
    if (formData.country) {
      const countryCode = countries.find(c => c.name === formData.country)?.code;
      if (countryCode && statesByCountry[countryCode]) {
        setAvailableStates(statesByCountry[countryCode]);
      } else {
        setAvailableStates([]);
      }
      // Reset state and city when country changes
      if (formData.state) {
        handleChange('state', '');
        handleChange('city', '');
      }
    }
  }, [formData.country]);

  // Update available cities when state changes
  useEffect(() => {
    if (formData.country && formData.state) {
      const countryCode = countries.find(c => c.name === formData.country)?.code;
      if (countryCode && citiesByState[countryCode] && citiesByState[countryCode][formData.state]) {
        setAvailableCities(citiesByState[countryCode][formData.state]);
      } else {
        setAvailableCities([]);
      }
      // Reset city when state changes
      if (formData.city && availableCities.length > 0) {
        handleChange('city', '');
      }
    }
  }, [formData.state]);

  const [emailValidating, setEmailValidating] = useState(false);
  const [emailValidation, setEmailValidation] = useState<{
    valid: boolean | null;
    message: string;
    suggestion: string | null;
  }>({ valid: null, message: '', suggestion: null });

  const [ownerEmailValidating, setOwnerEmailValidating] = useState(false);
  const [ownerEmailValidation, setOwnerEmailValidation] = useState<{
    valid: boolean | null;
    message: string;
    suggestion: string | null;
  }>({ valid: null, message: '', suggestion: null });

  const validateEmail = async (email: string) => {
    if (!email || !email.includes('@')) {
      setEmailValidation({ valid: null, message: '', suggestion: null });
      return;
    }

    setEmailValidating(true);
    setEmailValidation({ valid: null, message: '', suggestion: null });

    try {
      const { supabase } = await import('@/integrations/supabase/client');
      const { data, error } = await supabase.functions.invoke('validate-email', {
        body: { email }
      });

      if (error) {
        console.error('Email validation error:', error);
        setEmailValidation({ 
          valid: null, 
          message: 'Unable to validate email', 
          suggestion: null 
        });
        return;
      }

      setEmailValidation({
        valid: data.valid,
        message: data.message,
        suggestion: data.suggestion
      });
    } catch (error) {
      console.error('Email validation failed:', error);
      setEmailValidation({ 
        valid: null, 
        message: 'Validation service unavailable', 
        suggestion: null 
      });
    } finally {
      setEmailValidating(false);
    }
  };

  const validateOwnerEmail = async (email: string) => {
    if (!email || !email.includes('@')) {
      setOwnerEmailValidation({ valid: null, message: '', suggestion: null });
      return;
    }

    setOwnerEmailValidating(true);
    setOwnerEmailValidation({ valid: null, message: '', suggestion: null });

    try {
      const { supabase } = await import('@/integrations/supabase/client');
      const { data, error } = await supabase.functions.invoke('validate-email', {
        body: { email }
      });

      if (error) {
        console.error('Email validation error:', error);
        setOwnerEmailValidation({ 
          valid: null, 
          message: 'Unable to validate email', 
          suggestion: null 
        });
        return;
      }

      setOwnerEmailValidation({
        valid: data.valid,
        message: data.message,
        suggestion: data.suggestion
      });
    } catch (error) {
      console.error('Email validation failed:', error);
      setOwnerEmailValidation({ 
        valid: null, 
        message: 'Validation service unavailable', 
        suggestion: null 
      });
    } finally {
      setOwnerEmailValidating(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);

    // Validate email on change
    if (field === 'contact_email') {
      setTimeout(() => validateEmail(value), 800);
    }
    if (field === 'owner_email') {
      setTimeout(() => validateOwnerEmail(value), 800);
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8 pb-6 border-b border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-3 flex items-center gap-3">
          <span className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white text-lg font-bold">1</span>
          Owner & Retreat Information
        </h2>
        <p className="text-muted-foreground text-justify leading-relaxed max-w-3xl">
          Please share key details about yourself as the owner and your wellness center or retreat so we can create an accurate profile that attracts the right guests.
        </p>
      </div>

      {/* Owner Information Section */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Owner Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="owner_full_name">Owner Full Name *</Label>
            <Input
              id="owner_full_name"
              value={formData.owner_full_name}
              onChange={(e) => handleChange('owner_full_name', e.target.value)}
              placeholder="Enter your full name"
              className="focus:ring-blue-600 focus:border-blue-600 transition-all bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner_email">Owner Email *</Label>
            <div className="relative">
              <Input
                id="owner_email"
                type="email"
                value={formData.owner_email}
                onChange={(e) => handleChange('owner_email', e.target.value)}
                placeholder="owner@yourretreat.com"
                className={`pr-10 bg-white ${
                  ownerEmailValidation.valid === true ? 'border-green-500' : 
                  ownerEmailValidation.valid === false ? 'border-red-500' : ''
                }`}
              />
              {ownerEmailValidating && (
                <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 animate-spin text-gray-400" />
              )}
              {!ownerEmailValidating && ownerEmailValidation.valid === true && (
                <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500" />
              )}
              {!ownerEmailValidating && ownerEmailValidation.valid === false && (
                <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-red-500" />
              )}
            </div>
            {ownerEmailValidation.message && (
              <p className={`text-sm ${ownerEmailValidation.valid ? 'text-green-600' : 'text-red-600'}`}>
                {ownerEmailValidation.message}
              </p>
            )}
            {ownerEmailValidation.suggestion && (
              <p className="text-sm text-blue-600">
                Suggested: {ownerEmailValidation.suggestion}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner_phone">Owner Phone *</Label>
            <Input
              id="owner_phone"
              value={formData.owner_phone}
              onChange={(e) => handleChange('owner_phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="focus:ring-blue-600 focus:border-blue-600 transition-all bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner_role">Owner Role *</Label>
            <Select value={formData.owner_role} onValueChange={(value) => handleChange('owner_role', value)}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="owner">Owner</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="instructor">Instructor</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Retreat Basic Information Section */}
      <Card className="p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Retreat Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="retreat_name">Retreat Name *</Label>
            <Input
              id="retreat_name"
              value={formData.retreat_name}
              onChange={(e) => handleChange('retreat_name', e.target.value)}
              placeholder="e.g., Serenity Wellness Retreat"
              className="focus:ring-blue-600 focus:border-blue-600 transition-all"
            />
          </div>
        </div>
      </Card>

      {/* Organization Details Section */}
      <Card className="p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Organization Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="org_name">Organization Name *</Label>
          <Input
            id="org_name"
            value={formData.organization_name}
            onChange={(e) => handleChange('organization_name', e.target.value)}
            placeholder="Enter your organization name"
            className="focus:ring-blue-600 focus:border-blue-600 transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="brand_tagline">Brand Tagline</Label>
          <Input
            id="brand_tagline"
            value={formData.brand_tagline}
            onChange={(e) => handleChange('brand_tagline', e.target.value)}
            placeholder="e.g., Find Your Inner Peace"
            className="focus:ring-blue-600 focus:border-blue-600 transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="org_type">Organization Type *</Label>
          <Select value={formData.organization_type} onValueChange={(value) => handleChange('organization_type', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="retreat">Wellness Retreat</SelectItem>
              <SelectItem value="spa">Spa & Wellness Center</SelectItem>
              <SelectItem value="wellness_center">Wellness Center</SelectItem>
              <SelectItem value="yoga_retreat">Yoga Retreat</SelectItem>
              <SelectItem value="resort">Wellness Resort</SelectItem>
              <SelectItem value="nature">Nature & Adventure</SelectItem>
              <SelectItem value="thermal">Thermal Springs</SelectItem>
            <SelectItem value="medical">Medical Wellness</SelectItem>
            </SelectContent>
          </Select>
        </div>
        </div>
      </Card>

      {/* Contact & Location Section */}
      <Card className="p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact & Location</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="registration_id">Registration ID</Label>
          <Input
            id="registration_id"
            value={formData.registration_id}
            onChange={(e) => handleChange('registration_id', e.target.value)}
            placeholder="Government/Licensing registration ID"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact_person">Contact Person *</Label>
          <Input
            id="contact_person"
            value={formData.contact_person_name}
            onChange={(e) => handleChange('contact_person_name', e.target.value)}
            placeholder="Primary contact person"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact_email">Contact Email *</Label>
          <div className="relative">
            <Input
              id="contact_email"
              type="email"
              value={formData.contact_email}
              onChange={(e) => handleChange('contact_email', e.target.value)}
              placeholder="contact@yourretreat.com"
              className={`pr-10 ${
                emailValidation.valid === true ? 'border-green-500' : 
                emailValidation.valid === false ? 'border-red-500' : ''
              }`}
            />
            {emailValidating && (
              <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 animate-spin text-gray-400" />
            )}
            {!emailValidating && emailValidation.valid === true && (
              <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500" />
            )}
            {!emailValidating && emailValidation.valid === false && (
              <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-red-500" />
            )}
          </div>
          {emailValidation.message && (
            <p className={`text-sm ${emailValidation.valid ? 'text-green-600' : 'text-red-600'}`}>
              {emailValidation.message}
            </p>
          )}
          {emailValidation.suggestion && (
            <p className="text-sm text-blue-600">
              Suggested: {emailValidation.suggestion}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact_phone">Contact Phone *</Label>
          <Input
            id="contact_phone"
            value={formData.contact_phone}
            onChange={(e) => handleChange('contact_phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">Website URL</Label>
          <Input
            id="website"
            value={formData.website_url}
            onChange={(e) => handleChange('website_url', e.target.value)}
            placeholder="https://yourretreat.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country *</Label>
          <Select value={formData.country} onValueChange={(value) => handleChange('country', value)}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50 max-h-[300px]">
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.name}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State/Province *</Label>
          {availableStates.length > 0 ? (
            <Select 
              value={formData.state} 
              onValueChange={(value) => handleChange('state', value)}
              disabled={!formData.country}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select state/province" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50 max-h-[300px]">
                {availableStates.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id="state"
              value={formData.state}
              onChange={(e) => handleChange('state', e.target.value)}
              placeholder="Enter state/province"
              disabled={!formData.country}
            />
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          {availableCities.length > 0 ? (
            <Select 
              value={formData.city} 
              onValueChange={(value) => handleChange('city', value)}
              disabled={!formData.state}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50 max-h-[300px]">
                {availableCities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id="city"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="Enter city"
              disabled={!formData.state}
            />
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="timezone">Timezone</Label>
          <Select value={formData.timezone} onValueChange={(value) => handleChange('timezone', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
              <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
              <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
              <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
              <SelectItem value="Europe/London">GMT</SelectItem>
              <SelectItem value="Asia/Kolkata">IST</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="languages">Languages Supported</Label>
          <Input
            id="languages"
            value={formData.languages_supported}
            onChange={(e) => handleChange('languages_supported', e.target.value)}
            placeholder="e.g., English, Spanish, French"
          />
        </div>
        </div>

      <div className="space-y-2 px-6">
        <Label htmlFor="address">Full Address *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleChange('address', e.target.value)}
          placeholder="Complete address including street, city, state, postal code"
          rows={3}
        />
      </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-blue-50 to-teal-50 border-blue-200 shadow-sm mt-6">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-900 font-semibold mb-1">Important Information</p>
            <p className="text-sm text-gray-700 text-justify leading-relaxed">
              Fields marked with <span className="text-red-600 font-bold">*</span> are required. This information will be used to create your 
              public profile and verify your business credentials. Accurate details help build trust with potential guests and ensure a smooth approval process.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}