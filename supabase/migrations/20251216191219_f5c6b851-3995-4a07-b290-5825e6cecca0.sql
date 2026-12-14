-- AI Suite Database Schema

-- User AI Profiles (The Brain - unified user profile graph)
CREATE TABLE public.ai_user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    session_id TEXT, -- for anonymous users
    wellness_goals TEXT[] DEFAULT '{}',
    preferred_categories TEXT[] DEFAULT '{}',
    preferred_locations TEXT[] DEFAULT '{}',
    budget_range JSONB DEFAULT '{"min": 0, "max": 10000}',
    travel_preferences JSONB DEFAULT '{}',
    health_conditions TEXT[] DEFAULT '{}',
    fitness_level TEXT,
    dietary_preferences TEXT[] DEFAULT '{}',
    language_preferences TEXT[] DEFAULT '{}',
    past_retreat_types TEXT[] DEFAULT '{}',
    engagement_score DECIMAL(3,2) DEFAULT 0,
    wellness_readiness_score INTEGER DEFAULT 0,
    stress_level INTEGER,
    sleep_quality INTEGER,
    energy_level INTEGER,
    travel_readiness INTEGER,
    safety_flags JSONB DEFAULT '{}',
    last_interaction TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id),
    UNIQUE(session_id)
);

-- AI Quiz Sessions (Retreat Finder Quiz)
CREATE TABLE public.ai_quiz_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    session_id TEXT,
    current_step INTEGER DEFAULT 1,
    answers JSONB DEFAULT '{}',
    matched_retreats JSONB DEFAULT '[]',
    match_scores JSONB DEFAULT '{}',
    recommended_categories TEXT[] DEFAULT '{}',
    personalized_plan JSONB DEFAULT '{}',
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Chat Conversations (Concierge Chat)
CREATE TABLE public.ai_chat_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    session_id TEXT,
    conversation_type TEXT DEFAULT 'concierge', -- concierge, support, booking
    language TEXT DEFAULT 'en',
    messages JSONB DEFAULT '[]',
    context JSONB DEFAULT '{}',
    sentiment_score DECIMAL(3,2),
    resolved BOOLEAN DEFAULT FALSE,
    priority TEXT DEFAULT 'normal', -- low, normal, high, urgent
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Search Queries (Natural Language Search)
CREATE TABLE public.ai_search_queries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    session_id TEXT,
    original_query TEXT NOT NULL,
    parsed_intent JSONB DEFAULT '{}',
    extracted_filters JSONB DEFAULT '{}',
    results_count INTEGER DEFAULT 0,
    clicked_results UUID[] DEFAULT '{}',
    conversion_retreat_id UUID REFERENCES public.retreats(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Retreat Comparisons
CREATE TABLE public.ai_retreat_comparisons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    session_id TEXT,
    retreat_ids UUID[] NOT NULL,
    comparison_data JSONB DEFAULT '{}',
    ai_recommendation UUID REFERENCES public.retreats(id) ON DELETE SET NULL,
    recommendation_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Review Summaries (cached)
CREATE TABLE public.ai_review_summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE UNIQUE,
    summary_text TEXT,
    key_themes TEXT[] DEFAULT '{}',
    pros TEXT[] DEFAULT '{}',
    cons TEXT[] DEFAULT '{}',
    sentiment_score DECIMAL(3,2),
    review_count INTEGER DEFAULT 0,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Lead Captures
CREATE TABLE public.ai_lead_captures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    email TEXT NOT NULL,
    name TEXT,
    phone TEXT,
    source TEXT DEFAULT 'quiz', -- quiz, chat, search, comparison
    matched_retreats JSONB DEFAULT '[]',
    email_sent BOOLEAN DEFAULT FALSE,
    email_sent_at TIMESTAMP WITH TIME ZONE,
    opened_at TIMESTAMP WITH TIME ZONE,
    clicked_at TIMESTAMP WITH TIME ZONE,
    converted_booking_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Content Generation (Host/Teacher AI)
CREATE TABLE public.ai_generated_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type TEXT NOT NULL, -- retreat, instructor, room, schedule
    entity_id UUID NOT NULL,
    content_type TEXT NOT NULL, -- description, highlights, faq, bio, schedule
    original_input JSONB DEFAULT '{}',
    generated_content TEXT,
    alternatives JSONB DEFAULT '[]',
    approved BOOLEAN DEFAULT FALSE,
    approved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Listing Quality Scores
CREATE TABLE public.ai_listing_quality (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE UNIQUE,
    completeness_score INTEGER DEFAULT 0,
    trust_score INTEGER DEFAULT 0,
    content_quality_score INTEGER DEFAULT 0,
    image_quality_score INTEGER DEFAULT 0,
    pricing_competitiveness_score INTEGER DEFAULT 0,
    overall_score INTEGER DEFAULT 0,
    improvement_suggestions JSONB DEFAULT '[]',
    last_calculated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Image Analysis
CREATE TABLE public.ai_image_analysis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_url TEXT NOT NULL,
    entity_type TEXT NOT NULL, -- retreat, room, food, instructor
    entity_id UUID NOT NULL,
    quality_score INTEGER DEFAULT 0,
    is_blurry BOOLEAN DEFAULT FALSE,
    is_low_light BOOLEAN DEFAULT FALSE,
    auto_tags TEXT[] DEFAULT '{}',
    detected_categories TEXT[] DEFAULT '{}',
    recommended_order INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Fraud Detection
CREATE TABLE public.ai_fraud_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alert_type TEXT NOT NULL, -- fake_booking, payment_anomaly, fake_review, unsafe_claim
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    risk_score INTEGER DEFAULT 0,
    indicators JSONB DEFAULT '{}',
    status TEXT DEFAULT 'pending', -- pending, reviewed, confirmed, dismissed
    reviewed_by UUID,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Analytics & Predictions
CREATE TABLE public.ai_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_type TEXT NOT NULL, -- demand_forecast, pricing_suggestion, churn_prediction, conversion_prediction
    entity_type TEXT, -- retreat, category, location
    entity_id UUID,
    time_period TEXT, -- daily, weekly, monthly, quarterly
    predictions JSONB DEFAULT '{}',
    confidence_score DECIMAL(3,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI A/B Test Results
CREATE TABLE public.ai_ab_tests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_name TEXT NOT NULL,
    variant_a JSONB NOT NULL,
    variant_b JSONB NOT NULL,
    metric TEXT NOT NULL,
    winner TEXT,
    confidence DECIMAL(3,2),
    sample_size INTEGER DEFAULT 0,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE,
    insights TEXT
);

-- Enable RLS
ALTER TABLE public.ai_user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_search_queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_retreat_comparisons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_review_summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_lead_captures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generated_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_listing_quality ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_image_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_fraud_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_ab_tests ENABLE ROW LEVEL SECURITY;

-- RLS Policies for ai_user_profiles
CREATE POLICY "Users can view own AI profile" ON public.ai_user_profiles FOR SELECT USING (auth.uid() = user_id OR session_id IS NOT NULL);
CREATE POLICY "Users can update own AI profile" ON public.ai_user_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Anyone can insert AI profile" ON public.ai_user_profiles FOR INSERT WITH CHECK (true);

-- RLS Policies for ai_quiz_sessions
CREATE POLICY "Users can view own quiz sessions" ON public.ai_quiz_sessions FOR SELECT USING (auth.uid() = user_id OR session_id IS NOT NULL);
CREATE POLICY "Anyone can insert quiz sessions" ON public.ai_quiz_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own quiz sessions" ON public.ai_quiz_sessions FOR UPDATE USING (auth.uid() = user_id OR session_id IS NOT NULL);

-- RLS Policies for ai_chat_conversations
CREATE POLICY "Users can view own conversations" ON public.ai_chat_conversations FOR SELECT USING (auth.uid() = user_id OR session_id IS NOT NULL);
CREATE POLICY "Anyone can insert conversations" ON public.ai_chat_conversations FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own conversations" ON public.ai_chat_conversations FOR UPDATE USING (auth.uid() = user_id OR session_id IS NOT NULL);

-- RLS Policies for ai_search_queries
CREATE POLICY "Users can view own searches" ON public.ai_search_queries FOR SELECT USING (auth.uid() = user_id OR session_id IS NOT NULL);
CREATE POLICY "Anyone can insert searches" ON public.ai_search_queries FOR INSERT WITH CHECK (true);

-- RLS Policies for ai_retreat_comparisons
CREATE POLICY "Users can view own comparisons" ON public.ai_retreat_comparisons FOR SELECT USING (auth.uid() = user_id OR session_id IS NOT NULL);
CREATE POLICY "Anyone can insert comparisons" ON public.ai_retreat_comparisons FOR INSERT WITH CHECK (true);

-- RLS Policies for ai_review_summaries (public read)
CREATE POLICY "Anyone can view review summaries" ON public.ai_review_summaries FOR SELECT USING (true);

-- RLS Policies for ai_lead_captures
CREATE POLICY "Users can view own leads" ON public.ai_lead_captures FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Anyone can insert leads" ON public.ai_lead_captures FOR INSERT WITH CHECK (true);

-- RLS Policies for ai_generated_content (organization-based)
CREATE POLICY "Anyone can view approved content" ON public.ai_generated_content FOR SELECT USING (approved = true);
CREATE POLICY "Anyone can insert content" ON public.ai_generated_content FOR INSERT WITH CHECK (true);

-- RLS Policies for ai_listing_quality (public read)
CREATE POLICY "Anyone can view listing quality" ON public.ai_listing_quality FOR SELECT USING (true);

-- RLS Policies for ai_image_analysis
CREATE POLICY "Anyone can view image analysis" ON public.ai_image_analysis FOR SELECT USING (true);
CREATE POLICY "Anyone can insert image analysis" ON public.ai_image_analysis FOR INSERT WITH CHECK (true);

-- RLS Policies for ai_fraud_alerts (admin only via service role)
CREATE POLICY "Service role manages fraud alerts" ON public.ai_fraud_alerts FOR ALL USING (false);

-- RLS Policies for ai_analytics (admin only via service role)
CREATE POLICY "Service role manages analytics" ON public.ai_analytics FOR ALL USING (false);

-- RLS Policies for ai_ab_tests (admin only)
CREATE POLICY "Service role manages ab tests" ON public.ai_ab_tests FOR ALL USING (false);

-- Create indexes for performance
CREATE INDEX idx_ai_user_profiles_user_id ON public.ai_user_profiles(user_id);
CREATE INDEX idx_ai_user_profiles_session_id ON public.ai_user_profiles(session_id);
CREATE INDEX idx_ai_quiz_sessions_user_id ON public.ai_quiz_sessions(user_id);
CREATE INDEX idx_ai_chat_conversations_user_id ON public.ai_chat_conversations(user_id);
CREATE INDEX idx_ai_search_queries_user_id ON public.ai_search_queries(user_id);
CREATE INDEX idx_ai_review_summaries_retreat_id ON public.ai_review_summaries(retreat_id);
CREATE INDEX idx_ai_listing_quality_retreat_id ON public.ai_listing_quality(retreat_id);
CREATE INDEX idx_ai_fraud_alerts_status ON public.ai_fraud_alerts(status);
CREATE INDEX idx_ai_analytics_metric_type ON public.ai_analytics(metric_type);

-- Updated_at triggers
CREATE TRIGGER update_ai_user_profiles_updated_at BEFORE UPDATE ON public.ai_user_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_ai_quiz_sessions_updated_at BEFORE UPDATE ON public.ai_quiz_sessions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_ai_chat_conversations_updated_at BEFORE UPDATE ON public.ai_chat_conversations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();