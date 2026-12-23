
-- Create bucket if not exists
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-videos', 'property-videos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Allow public SELECT on property-videos
CREATE POLICY "Public read property-videos"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-videos');

-- Allow authenticated INSERT on property-videos
CREATE POLICY "Auth insert property-videos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'property-videos');

-- Allow authenticated UPDATE on property-videos
CREATE POLICY "Auth update property-videos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'property-videos');

-- Allow authenticated DELETE on property-videos
CREATE POLICY "Auth delete property-videos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'property-videos');
