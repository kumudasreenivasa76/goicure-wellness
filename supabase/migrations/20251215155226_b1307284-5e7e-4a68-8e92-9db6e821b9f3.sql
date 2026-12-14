-- Create enum for instructor roles
CREATE TYPE public.instructor_role AS ENUM (
  'lead_instructor',
  'yoga_teacher',
  'meditation_guide',
  'breathwork_facilitator',
  'sound_healing_practitioner',
  'wellness_coach',
  'ayurvedic_practitioner',
  'fitness_trainer',
  'guest_teacher',
  'retreat_founder',
  'other'
);

-- Create enum for experience years
CREATE TYPE public.experience_years AS ENUM (
  '1-3',
  '3-5',
  '5-10',
  '10+'
);

-- Create enum for instructor access role type
CREATE TYPE public.instructor_role_type AS ENUM (
  'instructor',
  'host_editor'
);

-- Create instructors table with comprehensive fields
CREATE TABLE public.instructors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  
  -- Basic Information
  name TEXT NOT NULL,
  role instructor_role NOT NULL DEFAULT 'yoga_teacher',
  role_other TEXT, -- For custom role when role = 'other'
  photo_url TEXT,
  
  -- Bio
  short_bio TEXT NOT NULL CHECK (char_length(short_bio) <= 300),
  full_bio TEXT,
  
  -- Credentials & Experience
  credentials TEXT,
  experience_years experience_years,
  certifications TEXT[] DEFAULT '{}',
  specialties TEXT[] DEFAULT '{}',
  languages TEXT[] DEFAULT '{}',
  
  -- Social & Trust
  instagram TEXT,
  website TEXT,
  verified BOOLEAN DEFAULT false,
  
  -- Session Assignment
  is_lead BOOLEAN DEFAULT false,
  role_type instructor_role_type DEFAULT 'instructor',
  
  -- Visibility & Status
  featured BOOLEAN DEFAULT false,
  visible BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create instructor session assignments table
CREATE TABLE public.instructor_session_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  instructor_id UUID NOT NULL REFERENCES public.instructors(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES public.retreat_sessions(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(instructor_id, session_id)
);

-- Enable RLS
ALTER TABLE public.instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instructor_session_assignments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for instructors
CREATE POLICY "Anyone can view published instructors"
ON public.instructors
FOR SELECT
USING (
  (visible = true AND status = 'published')
  OR EXISTS (
    SELECT 1 FROM organizations o
    WHERE o.id = instructors.organization_id
    AND o.owner_id = auth.uid()
  )
  OR has_role(auth.uid(), 'admin')
);

CREATE POLICY "Organization owners can create instructors"
ON public.instructors
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM organizations o
    WHERE o.id = organization_id
    AND o.owner_id = auth.uid()
  )
);

CREATE POLICY "Organization owners can update instructors"
ON public.instructors
FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM organizations o
    WHERE o.id = instructors.organization_id
    AND o.owner_id = auth.uid()
  )
  OR has_role(auth.uid(), 'admin')
);

CREATE POLICY "Organization owners can delete instructors"
ON public.instructors
FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM organizations o
    WHERE o.id = instructors.organization_id
    AND o.owner_id = auth.uid()
  )
  OR has_role(auth.uid(), 'admin')
);

-- RLS Policies for instructor session assignments
CREATE POLICY "Anyone can view session assignments"
ON public.instructor_session_assignments
FOR SELECT
USING (true);

CREATE POLICY "Organization owners can manage session assignments"
ON public.instructor_session_assignments
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM instructors i
    JOIN organizations o ON o.id = i.organization_id
    WHERE i.id = instructor_session_assignments.instructor_id
    AND o.owner_id = auth.uid()
  )
  OR has_role(auth.uid(), 'admin')
);

-- Create indexes for performance
CREATE INDEX idx_instructors_organization ON public.instructors(organization_id);
CREATE INDEX idx_instructors_role ON public.instructors(role);
CREATE INDEX idx_instructors_visible ON public.instructors(visible, status);
CREATE INDEX idx_instructor_sessions_instructor ON public.instructor_session_assignments(instructor_id);
CREATE INDEX idx_instructor_sessions_session ON public.instructor_session_assignments(session_id);

-- Trigger for updated_at
CREATE TRIGGER update_instructors_updated_at
BEFORE UPDATE ON public.instructors
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();