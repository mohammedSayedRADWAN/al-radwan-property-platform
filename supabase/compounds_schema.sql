
-- Compounds Table
CREATE TABLE IF NOT EXISTS public.compounds (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  location text NOT NULL,
  description text,
  starting_price numeric,
  images text[] DEFAULT '{}',
  faqs jsonb DEFAULT '[]', -- [{ "q": "...", "a": "..." }]
  created_at timestamp with time zone DEFAULT now()
);

-- Units Table
CREATE TABLE IF NOT EXISTS public.units (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  compound_id uuid REFERENCES public.compounds(id) ON DELETE CASCADE,
  type text NOT NULL, -- e.g., 'Studio', 'Apartment', 'Villa'
  area numeric NOT NULL, -- in m2
  price numeric NOT NULL,
  seller_type text NOT NULL, -- e.g., 'Developer', 'Resale'
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.compounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.units ENABLE ROW LEVEL SECURITY;

-- Policies
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public compounds are viewable by everyone') THEN
        CREATE POLICY "Public compounds are viewable by everyone" ON compounds FOR SELECT USING (true);
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can manage compounds') THEN
        CREATE POLICY "Authenticated users can manage compounds" ON compounds FOR ALL TO authenticated USING (true);
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public units are viewable by everyone') THEN
        CREATE POLICY "Public units are viewable by everyone" ON units FOR SELECT USING (true);
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can manage units') THEN
        CREATE POLICY "Authenticated users can manage units" ON units FOR ALL TO authenticated USING (true);
    END IF;
END $$;
