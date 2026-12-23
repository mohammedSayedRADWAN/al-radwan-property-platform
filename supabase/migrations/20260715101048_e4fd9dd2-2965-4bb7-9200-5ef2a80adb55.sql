
-- 1. Restrict owner_name/owner_phone column access
REVOKE SELECT (owner_name, owner_phone) ON public.properties FROM anon, authenticated;

-- Admins-only view for full property data including owner contact (optional utility)
-- Application code that needs owner info must be run as admin.

-- 2. Fix has_role: switch to SECURITY INVOKER (users can read their own user_roles rows via RLS)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated, service_role;

-- 3. Fix handle_new_user search_path and lock down EXECUTE
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- 4. Storage: remove broad SELECT/list policies (public buckets still serve files via direct URLs)
DROP POLICY IF EXISTS "Property images are publicly accessible" ON storage.objects;
DROP POLICY IF EXISTS "Public read property-videos" ON storage.objects;

-- 5. Storage: restrict writes to admins only for property-images
DROP POLICY IF EXISTS "Authenticated users can upload property images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update property images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete property images" ON storage.objects;

CREATE POLICY "Admins can upload property images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'property-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update property images"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'property-images' AND public.has_role(auth.uid(), 'admin'))
WITH CHECK (bucket_id = 'property-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete property images"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'property-images' AND public.has_role(auth.uid(), 'admin'));

-- 6. Storage: restrict writes to admins only for property-videos
DROP POLICY IF EXISTS "Auth insert property-videos" ON storage.objects;
DROP POLICY IF EXISTS "Auth update property-videos" ON storage.objects;
DROP POLICY IF EXISTS "Auth delete property-videos" ON storage.objects;

CREATE POLICY "Admins can upload property videos"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'property-videos' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update property videos"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'property-videos' AND public.has_role(auth.uid(), 'admin'))
WITH CHECK (bucket_id = 'property-videos' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete property videos"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'property-videos' AND public.has_role(auth.uid(), 'admin'));
