-- Migration for retreat booking system

-- Add additional user fields
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(50);
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(512);
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE users ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Add additional organization fields
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS website VARCHAR(512);
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS email VARCHAR(255);
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS phone VARCHAR(50);
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS logo_url VARCHAR(512);
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

-- Create retreats table
CREATE TABLE IF NOT EXISTS retreats (
    id SERIAL PRIMARY KEY,
    org_id INTEGER REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    category VARCHAR(100),
    location_country VARCHAR(100),
    location_city VARCHAR(100),
    location_address TEXT,
    latitude FLOAT,
    longitude FLOAT,
    price_min FLOAT DEFAULT 0,
    price_max FLOAT DEFAULT 0,
    currency CHAR(3) DEFAULT 'USD',
    duration_days INTEGER,
    capacity INTEGER,
    rating FLOAT DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT FALSE,
    published BOOLEAN DEFAULT TRUE,
    images JSONB DEFAULT '[]'::jsonb,
    amenities JSONB DEFAULT '[]'::jsonb,
    meta JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_retreats_slug ON retreats(slug);
CREATE INDEX IF NOT EXISTS idx_retreats_category ON retreats(category);
CREATE INDEX IF NOT EXISTS idx_retreats_location_country ON retreats(location_country);
CREATE INDEX IF NOT EXISTS idx_retreats_featured ON retreats(featured);
CREATE INDEX IF NOT EXISTS idx_retreats_published ON retreats(published);

-- Create retreat sessions table
CREATE TABLE IF NOT EXISTS retreat_sessions (
    id SERIAL PRIMARY KEY,
    retreat_id INTEGER REFERENCES retreats(id) ON DELETE CASCADE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    price FLOAT NOT NULL,
    currency CHAR(3) DEFAULT 'USD',
    capacity INTEGER,
    available_spots INTEGER,
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_retreat_sessions_retreat_id ON retreat_sessions(retreat_id);
CREATE INDEX IF NOT EXISTS idx_retreat_sessions_dates ON retreat_sessions(start_date, end_date);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    retreat_id INTEGER REFERENCES retreats(id) ON DELETE CASCADE NOT NULL,
    session_id INTEGER REFERENCES retreat_sessions(id),
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    guest_count INTEGER DEFAULT 1,
    total_amount FLOAT NOT NULL,
    currency CHAR(3) DEFAULT 'USD',
    status VARCHAR(50) DEFAULT 'pending',
    payment_status VARCHAR(50) DEFAULT 'unpaid',
    payment_method VARCHAR(50),
    special_requests TEXT,
    guest_info JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_retreat_id ON bookings(retreat_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);

-- Create booking payments table
CREATE TABLE IF NOT EXISTS booking_payments (
    id SERIAL PRIMARY KEY,
    booking_id INTEGER REFERENCES bookings(id) ON DELETE CASCADE NOT NULL,
    amount FLOAT NOT NULL,
    currency CHAR(3) DEFAULT 'USD',
    payment_method VARCHAR(50),
    payment_provider VARCHAR(50),
    transaction_id VARCHAR(255),
    status VARCHAR(50) DEFAULT 'pending',
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_booking_payments_booking_id ON booking_payments(booking_id);
CREATE INDEX IF NOT EXISTS idx_booking_payments_status ON booking_payments(status);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    retreat_id INTEGER REFERENCES retreats(id) ON DELETE CASCADE NOT NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    booking_id INTEGER REFERENCES bookings(id),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    pros JSONB DEFAULT '[]'::jsonb,
    cons JSONB DEFAULT '[]'::jsonb,
    images JSONB DEFAULT '[]'::jsonb,
    verified_booking BOOLEAN DEFAULT FALSE,
    helpful_count INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_retreat_id ON reviews(retreat_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status);

-- Create wishlists table
CREATE TABLE IF NOT EXISTS wishlists (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    retreat_id INTEGER REFERENCES retreats(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, retreat_id)
);

CREATE INDEX IF NOT EXISTS idx_wishlists_user_id ON wishlists(user_id);

-- Create amenities table
CREATE TABLE IF NOT EXISTS amenities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50),
    icon VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create retreat_amenities junction table
CREATE TABLE IF NOT EXISTS retreat_amenities (
    id SERIAL PRIMARY KEY,
    retreat_id INTEGER REFERENCES retreats(id) ON DELETE CASCADE NOT NULL,
    amenity_id INTEGER REFERENCES amenities(id) ON DELETE CASCADE NOT NULL,
    UNIQUE(retreat_id, amenity_id)
);

CREATE INDEX IF NOT EXISTS idx_retreat_amenities_retreat_id ON retreat_amenities(retreat_id);
CREATE INDEX IF NOT EXISTS idx_retreat_amenities_amenity_id ON retreat_amenities(amenity_id);

-- Insert default amenities
INSERT INTO amenities (name, category, icon) VALUES
    ('Wi-Fi', 'accommodation', 'wifi'),
    ('Pool', 'accommodation', 'pool'),
    ('Spa', 'wellness', 'spa'),
    ('Yoga Studio', 'wellness', 'yoga'),
    ('Meditation Room', 'wellness', 'meditation'),
    ('Gym', 'wellness', 'gym'),
    ('Organic Meals', 'food', 'organic'),
    ('Vegetarian', 'food', 'vegetarian'),
    ('Vegan', 'food', 'vegan'),
    ('Airport Pickup', 'transport', 'transport'),
    ('Private Beach', 'activities', 'beach'),
    ('Hiking Trails', 'activities', 'hiking'),
    ('Mountain Views', 'location', 'mountain'),
    ('Ocean Views', 'location', 'ocean'),
    ('Massage Therapy', 'wellness', 'massage')
ON CONFLICT (name) DO NOTHING;

-- Create function to update retreat rating
CREATE OR REPLACE FUNCTION update_retreat_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE retreats
    SET rating = (
        SELECT AVG(rating)::FLOAT
        FROM reviews
        WHERE retreat_id = NEW.retreat_id AND status = 'approved'
    ),
    review_count = (
        SELECT COUNT(*)
        FROM reviews
        WHERE retreat_id = NEW.retreat_id AND status = 'approved'
    )
    WHERE id = NEW.retreat_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for review updates
DROP TRIGGER IF EXISTS trigger_update_retreat_rating ON reviews;
CREATE TRIGGER trigger_update_retreat_rating
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_retreat_rating();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_retreats_updated_at ON retreats;
CREATE TRIGGER update_retreats_updated_at
BEFORE UPDATE ON retreats
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_bookings_updated_at ON bookings;
CREATE TRIGGER update_bookings_updated_at
BEFORE UPDATE ON bookings
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_reviews_updated_at ON reviews;
CREATE TRIGGER update_reviews_updated_at
BEFORE UPDATE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
