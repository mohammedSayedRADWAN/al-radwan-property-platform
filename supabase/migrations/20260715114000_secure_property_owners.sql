-- Create property_owners table
CREATE TABLE IF NOT EXISTS public.property_owners (
  property_id uuid PRIMARY KEY REFERENCES public.properties(id) ON DELETE CASCADE,
  owner_name text,
  owner_phone text,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE public.property_owners ENABLE ROW LEVEL SECURITY;

-- Create policies for property_owners
-- Only admins can select, insert, update, delete
CREATE POLICY "Admins can view property owners" 
  ON public.property_owners FOR SELECT 
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert property owners" 
  ON public.property_owners FOR INSERT 
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update property owners" 
  ON public.property_owners FOR UPDATE 
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete property owners" 
  ON public.property_owners FOR DELETE 
  USING (public.has_role(auth.uid(), 'admin'));

-- Migrate existing data
INSERT INTO public.property_owners (property_id, owner_name, owner_phone)
SELECT id, owner_name, owner_phone
FROM public.properties
WHERE owner_name IS NOT NULL OR owner_phone IS NOT NULL
ON CONFLICT (property_id) DO UPDATE 
SET owner_name = EXCLUDED.owner_name, owner_phone = EXCLUDED.owner_phone;

-- Create a view for admin usage if needed (optional)
CREATE OR REPLACE VIEW public.properties_with_owners AS
SELECT p.*, po.owner_name, po.owner_phone
FROM public.properties p
LEFT JOIN public.property_owners po ON p.id = po.property_id;

-- Revoke select on the previous view to avoid anon access
REVOKE ALL ON public.properties_with_owners FROM anon, authenticated;
GRANT SELECT ON public.properties_with_owners TO authenticated, service_role;

-- We can't actually drop the columns safely if the client types expect them,
-- but since we are updating types.ts, we can drop them.
-- However, we must drop the column-level privilege first if we created it.
ALTER TABLE public.properties DROP COLUMN IF EXISTS owner_name;
ALTER TABLE public.properties DROP COLUMN IF EXISTS owner_phone;
