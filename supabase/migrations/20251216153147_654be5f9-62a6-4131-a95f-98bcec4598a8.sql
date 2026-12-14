-- Guest intake form submissions
CREATE TABLE public.guest_intakes (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    session_id TEXT NOT NULL UNIQUE, -- For anonymous save/resume
    status TEXT DEFAULT 'in_progress', -- in_progress, completed, abandoned
    current_step INTEGER DEFAULT 1,
    
    -- Step 1: Goals & Intent
    primary_reasons TEXT[] DEFAULT '{}',
    stress_level INTEGER, -- 1-5 scale
    free_text_intent TEXT,
    urgency TEXT,
    
    -- Step 2: Health & Comfort
    physical_comfort TEXT[] DEFAULT '{}',
    mental_comfort TEXT[] DEFAULT '{}',
    mobility_level TEXT,
    food_preferences TEXT[] DEFAULT '{}',
    safety_flag BOOLEAN DEFAULT false,
    
    -- Step 3: Preferences
    retreat_styles TEXT[] DEFAULT '{}',
    location_types TEXT[] DEFAULT '{}',
    destination_preferences TEXT[] DEFAULT '{}',
    group_preference TEXT,
    languages TEXT[] DEFAULT '{}',
    
    -- Step 4: Budget & Timing
    budget_range TEXT,
    duration_preference TEXT,
    preferred_dates JSONB, -- { type: 'specific'|'month'|'flexible', dates: [...] }
    payment_preference TEXT,
    
    -- Step 5: Travel Readiness
    travel_willingness TEXT,
    passport_status TEXT,
    travel_support TEXT[] DEFAULT '{}',
    companion_status TEXT,
    
    -- AI Results
    wellness_score INTEGER, -- 0-100
    stress_burnout_level TEXT, -- low, moderate, high
    ai_analysis JSONB, -- Full AI response
    recommended_retreat_types TEXT[] DEFAULT '{}',
    recommended_retreats JSONB, -- Array of matched retreat IDs with match percentage
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Enable RLS
ALTER TABLE public.guest_intakes ENABLE ROW LEVEL SECURITY;

-- Anyone can create an intake (including anonymous users)
CREATE POLICY "Anyone can create guest intake"
ON public.guest_intakes
FOR INSERT
WITH CHECK (true);

-- Users can view/update their own intakes (by session_id or user_id)
CREATE POLICY "Users can view own intakes"
ON public.guest_intakes
FOR SELECT
USING (
    (user_id = auth.uid()) OR 
    (session_id IS NOT NULL) OR 
    has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Users can update own intakes"
ON public.guest_intakes
FOR UPDATE
USING (
    (user_id = auth.uid()) OR 
    (session_id IS NOT NULL)
);

-- Admins can view all
CREATE POLICY "Admins can manage all intakes"
ON public.guest_intakes
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create updated_at trigger
CREATE TRIGGER update_guest_intakes_updated_at
BEFORE UPDATE ON public.guest_intakes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Indexes for common queries
CREATE INDEX idx_guest_intakes_session ON public.guest_intakes(session_id);
CREATE INDEX idx_guest_intakes_user ON public.guest_intakes(user_id);
CREATE INDEX idx_guest_intakes_status ON public.guest_intakes(status);