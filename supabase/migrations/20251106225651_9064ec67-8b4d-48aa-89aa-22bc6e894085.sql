-- Create app_role enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'provider', 'patient');

-- Create user_roles table (separate from profiles for security)
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL DEFAULT 'patient',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles (prevents RLS recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = _user_id AND role = _role
    )
$$;

-- Profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Organizations (retreat providers)
CREATE TABLE public.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    website TEXT,
    email TEXT,
    phone TEXT,
    logo_url TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'suspended')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

-- Amenities
CREATE TABLE public.amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    icon TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.amenities ENABLE ROW LEVEL SECURITY;

-- Retreats
CREATE TABLE public.retreats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('yoga', 'meditation', 'detox', 'ayurveda', 'wellness', 'spa', 'mindfulness', 'luxury', 'medical', 'womens_health', 'corporate', 'nature', 'mountain', 'thermal')),
    location_country TEXT NOT NULL,
    location_city TEXT NOT NULL,
    location_address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    price_min DECIMAL(10, 2) NOT NULL,
    price_max DECIMAL(10, 2) NOT NULL,
    currency TEXT NOT NULL DEFAULT 'USD',
    duration_days INTEGER NOT NULL,
    max_participants INTEGER NOT NULL,
    featured BOOLEAN NOT NULL DEFAULT false,
    rating DECIMAL(3, 2) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    images TEXT[] DEFAULT '{}',
    video_url TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.retreats ENABLE ROW LEVEL SECURITY;

-- Retreat amenities junction table
CREATE TABLE public.retreat_amenities (
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    amenity_id UUID REFERENCES public.amenities(id) ON DELETE CASCADE NOT NULL,
    PRIMARY KEY (retreat_id, amenity_id)
);

ALTER TABLE public.retreat_amenities ENABLE ROW LEVEL SECURITY;

-- Retreat sessions (dates)
CREATE TABLE public.retreat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    available_spots INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'sold_out', 'cancelled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.retreat_sessions ENABLE ROW LEVEL SECURITY;

-- Bookings
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    session_id UUID REFERENCES public.retreat_sessions(id) ON DELETE CASCADE NOT NULL,
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    num_guests INTEGER NOT NULL DEFAULT 1,
    total_amount DECIMAL(10, 2) NOT NULL,
    currency TEXT NOT NULL DEFAULT 'USD',
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    special_requests TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Booking payments
CREATE TABLE public.booking_payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency TEXT NOT NULL DEFAULT 'USD',
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
    transaction_id TEXT,
    payment_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.booking_payments ENABLE ROW LEVEL SECURITY;

-- Reviews
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title TEXT,
    comment TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(user_id, retreat_id)
);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Wishlists
CREATE TABLE public.wishlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(user_id, retreat_id)
);

ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;

-- Indexes for performance
CREATE INDEX idx_retreats_category ON public.retreats(category);
CREATE INDEX idx_retreats_location ON public.retreats(location_country, location_city);
CREATE INDEX idx_retreats_status ON public.retreats(status);
CREATE INDEX idx_retreats_featured ON public.retreats(featured);
CREATE INDEX idx_retreat_sessions_dates ON public.retreat_sessions(start_date, end_date);
CREATE INDEX idx_bookings_user ON public.bookings(user_id);
CREATE INDEX idx_bookings_session ON public.bookings(session_id);
CREATE INDEX idx_reviews_retreat ON public.reviews(retreat_id);
CREATE INDEX idx_wishlists_user ON public.wishlists(user_id);

-- RLS Policies

-- user_roles policies
CREATE POLICY "Users can view their own roles" ON public.user_roles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles" ON public.user_roles
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- profiles policies
CREATE POLICY "Users can view all profiles" ON public.profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- organizations policies
CREATE POLICY "Anyone can view approved organizations" ON public.organizations
    FOR SELECT USING (status = 'approved' OR owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Providers can create organizations" ON public.organizations
    FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'provider') AND auth.uid() = owner_id);

CREATE POLICY "Owners and admins can update organizations" ON public.organizations
    FOR UPDATE USING (owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- amenities policies (public read, admin write)
CREATE POLICY "Anyone can view amenities" ON public.amenities
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage amenities" ON public.amenities
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- retreats policies
CREATE POLICY "Anyone can view published retreats" ON public.retreats
    FOR SELECT USING (status = 'published' OR EXISTS (
        SELECT 1 FROM public.organizations WHERE id = organization_id AND owner_id = auth.uid()
    ) OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Organization owners can create retreats" ON public.retreats
    FOR INSERT WITH CHECK (EXISTS (
        SELECT 1 FROM public.organizations WHERE id = organization_id AND owner_id = auth.uid()
    ));

CREATE POLICY "Organization owners can update their retreats" ON public.retreats
    FOR UPDATE USING (EXISTS (
        SELECT 1 FROM public.organizations WHERE id = organization_id AND owner_id = auth.uid()
    ) OR public.has_role(auth.uid(), 'admin'));

-- retreat_amenities policies
CREATE POLICY "Anyone can view retreat amenities" ON public.retreat_amenities
    FOR SELECT USING (true);

CREATE POLICY "Retreat owners can manage amenities" ON public.retreat_amenities
    FOR ALL USING (EXISTS (
        SELECT 1 FROM public.retreats r
        JOIN public.organizations o ON r.organization_id = o.id
        WHERE r.id = retreat_id AND o.owner_id = auth.uid()
    ));

-- retreat_sessions policies
CREATE POLICY "Anyone can view available sessions" ON public.retreat_sessions
    FOR SELECT USING (true);

CREATE POLICY "Retreat owners can manage sessions" ON public.retreat_sessions
    FOR ALL USING (EXISTS (
        SELECT 1 FROM public.retreats r
        JOIN public.organizations o ON r.organization_id = o.id
        WHERE r.id = retreat_id AND o.owner_id = auth.uid()
    ) OR public.has_role(auth.uid(), 'admin'));

-- bookings policies
CREATE POLICY "Users can view own bookings" ON public.bookings
    FOR SELECT USING (user_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.retreats r
        JOIN public.organizations o ON r.organization_id = o.id
        WHERE r.id = retreat_id AND o.owner_id = auth.uid()
    ) OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Authenticated users can create bookings" ON public.bookings
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings" ON public.bookings
    FOR UPDATE USING (user_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.retreats r
        JOIN public.organizations o ON r.organization_id = o.id
        WHERE r.id = retreat_id AND o.owner_id = auth.uid()
    ));

-- booking_payments policies
CREATE POLICY "Users can view own payments" ON public.booking_payments
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.bookings WHERE id = booking_id AND user_id = auth.uid()
    ) OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "System can create payments" ON public.booking_payments
    FOR INSERT WITH CHECK (true);

-- reviews policies
CREATE POLICY "Anyone can view reviews" ON public.reviews
    FOR SELECT USING (true);

CREATE POLICY "Users can create reviews for their bookings" ON public.reviews
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews" ON public.reviews
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews" ON public.reviews
    FOR DELETE USING (auth.uid() = user_id);

-- wishlists policies
CREATE POLICY "Users can view own wishlist" ON public.wishlists
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own wishlist" ON public.wishlists
    FOR ALL USING (auth.uid() = user_id);

-- Function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name')
    );
    
    -- Assign default 'patient' role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'patient');
    
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON public.organizations
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_retreats_updated_at BEFORE UPDATE ON public.retreats
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_retreat_sessions_updated_at BEFORE UPDATE ON public.retreat_sessions
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to update retreat rating when reviews change
CREATE OR REPLACE FUNCTION public.update_retreat_rating()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE public.retreats
    SET 
        rating = (SELECT COALESCE(AVG(rating), 0) FROM public.reviews WHERE retreat_id = COALESCE(NEW.retreat_id, OLD.retreat_id)),
        review_count = (SELECT COUNT(*) FROM public.reviews WHERE retreat_id = COALESCE(NEW.retreat_id, OLD.retreat_id))
    WHERE id = COALESCE(NEW.retreat_id, OLD.retreat_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$$;

CREATE TRIGGER update_retreat_rating_on_review
    AFTER INSERT OR UPDATE OR DELETE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_retreat_rating();

-- Insert default amenities
INSERT INTO public.amenities (name, icon) VALUES
    ('WiFi', 'wifi'),
    ('Pool', 'waves'),
    ('Spa', 'sparkles'),
    ('Yoga Studio', 'activity'),
    ('Meditation Room', 'brain'),
    ('Organic Meals', 'utensils'),
    ('Private Room', 'bed'),
    ('Shared Room', 'users'),
    ('Air Conditioning', 'wind'),
    ('Hot Tub', 'droplet'),
    ('Sauna', 'flame'),
    ('Gym', 'dumbbell'),
    ('Beach Access', 'umbrella'),
    ('Mountain View', 'mountain'),
    ('Garden', 'tree'),
    ('Parking', 'car'),
    ('Airport Transfer', 'plane'),
    ('Massage', 'hand'),
    ('Detox Program', 'leaf'),
    ('Ayurveda Treatments', 'flower');