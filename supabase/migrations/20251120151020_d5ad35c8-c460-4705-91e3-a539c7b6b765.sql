-- Create enum for onboarding application status
CREATE TYPE onboarding_status AS ENUM ('draft', 'submitted', 'under_review', 'approved', 'rejected');

-- Create enum for user roles
CREATE TYPE retreat_user_role AS ENUM ('owner', 'manager', 'instructor', 'admin');

-- Create enum for cancellation policies
CREATE TYPE cancellation_policy_type AS ENUM ('flexible', 'moderate', 'strict', 'custom');

-- Create enum for payout methods
CREATE TYPE payout_method_type AS ENUM ('bank_transfer', 'wise', 'paypal', 'stripe');

-- Main onboarding applications table
CREATE TABLE IF NOT EXISTS public.onboarding_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  status onboarding_status NOT NULL DEFAULT 'draft',
  
  -- 1. Account/Login Info
  owner_full_name TEXT NOT NULL,
  owner_email TEXT NOT NULL,
  owner_phone TEXT NOT NULL,
  owner_role retreat_user_role NOT NULL,
  
  -- 2. Basic Info
  retreat_name TEXT NOT NULL,
  brand_tagline TEXT,
  short_description TEXT,
  long_description TEXT,
  retreat_type TEXT[], -- array for multiselect
  founded_year INTEGER,
  languages TEXT[],
  
  -- 3. Location & Contact
  country TEXT NOT NULL,
  state TEXT,
  city TEXT NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  postal_code TEXT NOT NULL,
  google_maps_link TEXT,
  primary_contact_name TEXT NOT NULL,
  primary_contact_email TEXT NOT NULL,
  primary_contact_phone TEXT NOT NULL,
  website_url TEXT,
  instagram_url TEXT,
  facebook_url TEXT,
  whatsapp_number TEXT,
  
  -- 4. Focus & Themes
  primary_focus TEXT NOT NULL,
  secondary_focus TEXT[],
  wellness_goals TEXT[],
  target_audience TEXT[],
  retreat_categories TEXT[],
  
  -- 5. Capacity & Logistics
  max_guests_per_retreat INTEGER NOT NULL,
  min_guests_per_retreat INTEGER,
  rooms_count INTEGER NOT NULL,
  room_types TEXT[],
  shared_bathrooms BOOLEAN DEFAULT false,
  private_bathrooms BOOLEAN DEFAULT false,
  check_in_time TIME,
  check_out_time TIME,
  wheelchair_access BOOLEAN DEFAULT false,
  airport_pickup BOOLEAN DEFAULT false,
  nearest_airport TEXT,
  distance_to_airport_km NUMERIC,
  
  -- 7. Schedule & Availability
  operates_year_round BOOLEAN DEFAULT true,
  seasonal_months TEXT[],
  fixed_retreat_dates JSONB, -- array of date ranges
  accepts_custom_dates BOOLEAN DEFAULT true,
  weekly_class_schedule JSONB,
  
  -- 8. Food, Diet & Health
  meal_type TEXT NOT NULL,
  meals_per_day INTEGER,
  dietary_accommodations TEXT[],
  alcohol_policy TEXT,
  smoking_policy TEXT,
  medical_support_on_site BOOLEAN DEFAULT false,
  emergency_hospital_distance TEXT,
  
  -- 10. Amenities & Facilities
  amenities TEXT[],
  wifi_available BOOLEAN DEFAULT true,
  wifi_quality TEXT,
  workspace_available BOOLEAN DEFAULT false,
  nature_access TEXT[],
  
  -- 11. Policies & Terms
  cancellation_policy cancellation_policy_type NOT NULL,
  cancellation_policy_text TEXT NOT NULL,
  minimum_notice_days INTEGER,
  house_rules TEXT,
  age_restrictions TEXT,
  liability_waiver_required BOOLEAN DEFAULT false,
  terms_accepted BOOLEAN NOT NULL DEFAULT false,
  privacy_accepted BOOLEAN NOT NULL DEFAULT false,
  
  -- 12. Media & Branding
  logo_url TEXT,
  cover_image_url TEXT,
  gallery_images TEXT[],
  promo_video_url TEXT,
  brand_colors JSONB,
  
  -- 13. Compliance & Certifications
  business_registration_number TEXT,
  tax_id TEXT,
  certifications_list TEXT,
  insurance_coverage TEXT,
  cert_documents TEXT[],
  
  -- 14. Payouts / Finance
  payout_method payout_method_type,
  bank_account_holder TEXT,
  bank_account_number TEXT,
  bank_swift_code TEXT,
  bank_name TEXT,
  billing_currency TEXT,
  invoice_email TEXT,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  submitted_at TIMESTAMP WITH TIME ZONE,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  reviewed_by UUID,
  reviewer_notes TEXT,
  
  CONSTRAINT valid_terms CHECK (terms_accepted = true),
  CONSTRAINT valid_privacy CHECK (privacy_accepted = true)
);

-- Packages table (linked to onboarding application)
CREATE TABLE IF NOT EXISTS public.onboarding_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.onboarding_applications(id) ON DELETE CASCADE,
  
  package_name TEXT NOT NULL,
  package_type TEXT NOT NULL,
  duration_nights INTEGER NOT NULL,
  base_price_per_person NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  price_includes TEXT[],
  price_excludes TEXT,
  corporate_only BOOLEAN DEFAULT false,
  min_team_size INTEGER,
  max_team_size INTEGER,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Instructors table (linked to onboarding application)
CREATE TABLE IF NOT EXISTS public.onboarding_instructors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.onboarding_applications(id) ON DELETE CASCADE,
  
  instructor_name TEXT NOT NULL,
  instructor_role TEXT NOT NULL,
  certifications TEXT,
  years_experience INTEGER,
  bio TEXT,
  specializations TEXT[],
  photo_url TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.onboarding_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_instructors ENABLE ROW LEVEL SECURITY;

-- RLS Policies for onboarding_applications
CREATE POLICY "Users can create their own applications"
  ON public.onboarding_applications
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own applications"
  ON public.onboarding_applications
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can update their own draft applications"
  ON public.onboarding_applications
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id AND status IN ('draft', 'rejected'))
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can update all applications"
  ON public.onboarding_applications
  FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete applications"
  ON public.onboarding_applications
  FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

-- RLS Policies for onboarding_packages
CREATE POLICY "Users can manage packages for their applications"
  ON public.onboarding_packages
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.onboarding_applications 
      WHERE id = application_id AND user_id = auth.uid()
    ) OR has_role(auth.uid(), 'admin')
  );

-- RLS Policies for onboarding_instructors
CREATE POLICY "Users can manage instructors for their applications"
  ON public.onboarding_instructors
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.onboarding_applications 
      WHERE id = application_id AND user_id = auth.uid()
    ) OR has_role(auth.uid(), 'admin')
  );

-- Trigger to update updated_at timestamp
CREATE TRIGGER update_onboarding_applications_updated_at
  BEFORE UPDATE ON public.onboarding_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_onboarding_packages_updated_at
  BEFORE UPDATE ON public.onboarding_packages
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_onboarding_instructors_updated_at
  BEFORE UPDATE ON public.onboarding_instructors
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Indexes for better performance
CREATE INDEX idx_onboarding_applications_user_id ON public.onboarding_applications(user_id);
CREATE INDEX idx_onboarding_applications_status ON public.onboarding_applications(status);
CREATE INDEX idx_onboarding_packages_application_id ON public.onboarding_packages(application_id);
CREATE INDEX idx_onboarding_instructors_application_id ON public.onboarding_instructors(application_id);