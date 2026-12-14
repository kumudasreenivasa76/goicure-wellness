-- Add extended columns to retreats table for the 12-section form

-- Basic & identity fields
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS tagline text,
ADD COLUMN IF NOT EXISTS categories text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS custom_category text,
ADD COLUMN IF NOT EXISTS duration_nights integer,
ADD COLUMN IF NOT EXISTS min_guests integer DEFAULT 1,
ADD COLUMN IF NOT EXISTS languages text[] DEFAULT '{English}',
ADD COLUMN IF NOT EXISTS other_language text,
ADD COLUMN IF NOT EXISTS hero_image text,
ADD COLUMN IF NOT EXISTS intro_gallery text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS ideal_for text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS fitness_level text,
ADD COLUMN IF NOT EXISTS age_requirement text,
ADD COLUMN IF NOT EXISTS mobility_level text,
ADD COLUMN IF NOT EXISTS guest_experience_images text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS highlights text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS custom_highlights text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS highlight_images text[] DEFAULT '{}';

-- Badges & tags
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS badges_trust_quality text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS badges_wellness_focus text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS badges_style text[] DEFAULT '{}';

-- About section
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS philosophy text,
ADD COLUMN IF NOT EXISTS what_youll_learn text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS what_you_take_home text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS story_images text[] DEFAULT '{}';

-- Program & schedule (stored as JSONB for flexibility)
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS modalities text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS modality_images jsonb DEFAULT '{}',
ADD COLUMN IF NOT EXISTS daily_schedule jsonb DEFAULT '[]';

-- Accommodation
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS property_name text,
ADD COLUMN IF NOT EXISTS property_type text,
ADD COLUMN IF NOT EXISTS environment text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS property_description text,
ADD COLUMN IF NOT EXISTS exterior_photos text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS accommodation_amenities text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS house_rules text[] DEFAULT '{}';

-- Food & nutrition
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS meal_type text,
ADD COLUMN IF NOT EXISTS nutrition_philosophy text,
ADD COLUMN IF NOT EXISTS meals_included text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS dining_style text,
ADD COLUMN IF NOT EXISTS chef_name text,
ADD COLUMN IF NOT EXISTS chef_bio text,
ADD COLUMN IF NOT EXISTS sample_menu text,
ADD COLUMN IF NOT EXISTS food_photos text[] DEFAULT '{}';

-- Location & travel
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS venue_name text,
ADD COLUMN IF NOT EXISTS full_address text,
ADD COLUMN IF NOT EXISTS environment_tags text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS nearby_activities text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS nearby_attractions text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS location_images text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS nearest_airport text,
ADD COLUMN IF NOT EXISTS airport_transfer text,
ADD COLUMN IF NOT EXISTS transfer_info text,
ADD COLUMN IF NOT EXISTS local_transport text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS wifi_availability text;

-- Policies
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS policy_type text,
ADD COLUMN IF NOT EXISTS custom_policy text,
ADD COLUMN IF NOT EXISTS deposit_amount numeric DEFAULT 0,
ADD COLUMN IF NOT EXISTS deposit_type text DEFAULT 'percentage',
ADD COLUMN IF NOT EXISTS balance_due_days integer DEFAULT 14,
ADD COLUMN IF NOT EXISTS refund_rules text,
ADD COLUMN IF NOT EXISTS health_disclaimer boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS contraindications text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS liability_waiver boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS privacy_policy_accepted boolean DEFAULT false;

-- Trust & sustainability
ALTER TABLE public.retreats
ADD COLUMN IF NOT EXISTS certifications text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS certification_docs text[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS years_active integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS guests_served integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS is_carbon_neutral boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS sustainability_practices text,
ADD COLUMN IF NOT EXISTS sustainability_images text[] DEFAULT '{}';

-- Create retreat_addons table for optional extras
CREATE TABLE IF NOT EXISTS public.retreat_addons (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  retreat_id uuid NOT NULL REFERENCES public.retreats(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  price numeric DEFAULT 0,
  charged_per text DEFAULT 'person',
  pre_booking_required boolean DEFAULT false,
  addon_image text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on retreat_addons
ALTER TABLE public.retreat_addons ENABLE ROW LEVEL SECURITY;

-- RLS policies for retreat_addons
CREATE POLICY "Anyone can view retreat addons"
ON public.retreat_addons FOR SELECT
USING (EXISTS (
  SELECT 1 FROM retreats r WHERE r.id = retreat_addons.retreat_id AND r.status = 'published'
) OR EXISTS (
  SELECT 1 FROM retreats r
  JOIN organizations o ON r.organization_id = o.id
  WHERE r.id = retreat_addons.retreat_id AND o.owner_id = auth.uid()
));

CREATE POLICY "Retreat owners can manage addons"
ON public.retreat_addons FOR ALL
USING (EXISTS (
  SELECT 1 FROM retreats r
  JOIN organizations o ON r.organization_id = o.id
  WHERE r.id = retreat_addons.retreat_id AND o.owner_id = auth.uid()
));

-- Create retreat_team table for team members specific to a retreat
CREATE TABLE IF NOT EXISTS public.retreat_team (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  retreat_id uuid NOT NULL REFERENCES public.retreats(id) ON DELETE CASCADE,
  name text NOT NULL,
  role text NOT NULL,
  photo_url text,
  short_bio text,
  full_bio text,
  credentials text,
  specialties text[] DEFAULT '{}',
  experience_years text,
  action_photos text[] DEFAULT '{}',
  display_order integer DEFAULT 0,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on retreat_team
ALTER TABLE public.retreat_team ENABLE ROW LEVEL SECURITY;

-- RLS policies for retreat_team
CREATE POLICY "Anyone can view retreat team"
ON public.retreat_team FOR SELECT
USING (EXISTS (
  SELECT 1 FROM retreats r WHERE r.id = retreat_team.retreat_id AND r.status = 'published'
) OR EXISTS (
  SELECT 1 FROM retreats r
  JOIN organizations o ON r.organization_id = o.id
  WHERE r.id = retreat_team.retreat_id AND o.owner_id = auth.uid()
));

CREATE POLICY "Retreat owners can manage team"
ON public.retreat_team FOR ALL
USING (EXISTS (
  SELECT 1 FROM retreats r
  JOIN organizations o ON r.organization_id = o.id
  WHERE r.id = retreat_team.retreat_id AND o.owner_id = auth.uid()
));

-- Add updated_at trigger for new tables
CREATE TRIGGER update_retreat_addons_updated_at
BEFORE UPDATE ON public.retreat_addons
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_retreat_team_updated_at
BEFORE UPDATE ON public.retreat_team
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();