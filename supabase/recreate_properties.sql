-- IMPORTANT: This script will irrevocably DELETE all existing rows in your properties table and recreate it from scratch.

DROP TABLE IF EXISTS public.properties CASCADE;

CREATE TABLE public.properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    full_description TEXT,
    price NUMERIC NOT NULL,
    down_payment NUMERIC,
    area_sqm NUMERIC,
    bedrooms INTEGER,
    bathrooms INTEGER,
    installments_years INTEGER,
    property_type TEXT,
    property_type_ar TEXT,
    property_type_en TEXT,
    sale_type TEXT,
    status TEXT,
    payment_method TEXT,
    ref_number TEXT,
    developer_name TEXT,
    developer_name_ar TEXT,
    developer_name_en TEXT,
    owner_name TEXT,
    owner_phone TEXT,
    title_ar TEXT,
    title_en TEXT,
    location_ar TEXT,
    location_en TEXT,
    description_ar TEXT,
    description_en TEXT,
    amenities TEXT[],
    images TEXT[],
    video_urls TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: Ensure Row Level Security (RLS) is mapped appropriately in your Supabase Dashboard
-- Example (if you need it):
-- ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Enable read access for all users" ON public.properties FOR SELECT USING (true);
-- CREATE POLICY "Enable write access for all users" ON public.properties FOR ALL USING (true);
