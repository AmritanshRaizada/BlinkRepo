-- Create ENUMs for structured data
CREATE TYPE user_role_enum AS ENUM ('client', 'artist', 'admin');
CREATE TYPE event_type_enum AS ENUM ('social', 'corporate', 'ticketing');
CREATE TYPE date_type_enum AS ENUM ('normal', 'special', 'new_year');

-- Users table with comprehensive fields
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(15),
    password_hash VARCHAR(255) NOT NULL,
    role user_role_enum NOT NULL DEFAULT 'client',
    points_balance INTEGER DEFAULT 1000,
    profile_image TEXT,
    location VARCHAR(100),
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    email_verified_at TIMESTAMP,
    phone_verified_at TIMESTAMP,
    last_login_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Special dates table for holidays and premium pricing
CREATE TABLE public.special_dates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    date_start DATE NOT NULL,
    date_end DATE NOT NULL,
    multiplier DECIMAL(3,2) DEFAULT 1.5,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Artist profiles with enhanced metadata
CREATE TABLE public.artist_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    stage_name VARCHAR(100),
    bio TEXT,
    categories TEXT[] DEFAULT '{}',
    experience_years INTEGER DEFAULT 0,
    portfolio_images TEXT[] DEFAULT '{}',
    portfolio_videos TEXT[] DEFAULT '{}',
    average_rating DECIMAL(3,2) DEFAULT 0.0,
    total_bookings INTEGER DEFAULT 0,
    total_earnings DECIMAL(12,2) DEFAULT 0.0,
    is_verified BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    verification_documents TEXT[] DEFAULT '{}',
    social_media_links JSONB DEFAULT '{}',
    performance_requirements TEXT,
    travel_radius INTEGER DEFAULT 50,
    languages_spoken TEXT[] DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Flexible pricing system for different packages and date types
CREATE TABLE public.pricing_tiers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    artist_id UUID REFERENCES public.artist_profiles(id) ON DELETE CASCADE,
    event_type event_type_enum NOT NULL,
    date_type date_type_enum NOT NULL,
    special_date_id UUID REFERENCES public.special_dates(id),
    base_price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    duration_hours INTEGER DEFAULT 2,
    includes TEXT[],
    excludes TEXT[],
    is_negotiable BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Bookings table to track all reservations
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    artist_id UUID REFERENCES public.artist_profiles(id) ON DELETE CASCADE,
    pricing_tier_id UUID REFERENCES public.pricing_tiers(id),
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    duration_hours INTEGER NOT NULL,
    venue_address TEXT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    booking_status VARCHAR(20) DEFAULT 'pending',
    payment_status VARCHAR(20) DEFAULT 'pending',
    special_requirements TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artist_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.special_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Users can view their own data" ON public.users
FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own data" ON public.users
FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for artist profiles
CREATE POLICY "Anyone can view artist profiles" ON public.artist_profiles
FOR SELECT USING (true);

CREATE POLICY "Artists can update their own profiles" ON public.artist_profiles
FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Artists can create their own profiles" ON public.artist_profiles
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for pricing tiers
CREATE POLICY "Anyone can view active pricing tiers" ON public.pricing_tiers
FOR SELECT USING (is_active = true);

CREATE POLICY "Artists can manage their own pricing" ON public.pricing_tiers
FOR ALL USING (
    artist_id IN (
        SELECT id FROM public.artist_profiles WHERE user_id = auth.uid()
    )
);

-- RLS Policies for special dates
CREATE POLICY "Anyone can view active special dates" ON public.special_dates
FOR SELECT USING (is_active = true);

-- RLS Policies for bookings
CREATE POLICY "Users can view their own bookings" ON public.bookings
FOR SELECT USING (
    auth.uid() = client_id OR 
    auth.uid() IN (
        SELECT user_id FROM public.artist_profiles WHERE id = artist_id
    )
);

CREATE POLICY "Clients can create bookings" ON public.bookings
FOR INSERT WITH CHECK (auth.uid() = client_id);

CREATE POLICY "Users can update their own bookings" ON public.bookings
FOR UPDATE USING (
    auth.uid() = client_id OR 
    auth.uid() IN (
        SELECT user_id FROM public.artist_profiles WHERE id = artist_id
    )
);

-- Insert some default special dates
INSERT INTO public.special_dates (name, date_start, date_end, multiplier, description) VALUES
('New Year 2024', '2024-12-31', '2025-01-01', 2.0, 'New Year celebration premium pricing'),
('Diwali 2024', '2024-11-01', '2024-11-01', 1.8, 'Diwali festival premium pricing'),
('Christmas 2024', '2024-12-24', '2024-12-25', 1.7, 'Christmas celebration premium pricing'),
('Valentine Day 2024', '2024-02-14', '2024-02-14', 1.5, 'Valentine Day premium pricing');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_artist_profiles_updated_at BEFORE UPDATE ON public.artist_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_pricing_tiers_updated_at BEFORE UPDATE ON public.pricing_tiers FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();