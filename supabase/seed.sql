
-- ====================================================================================
-- SUPABASE SEED DATA: LUXURY COMPOUNDS & UNITS
-- This file contains the primary seed data for the Al-Radwan Real Estate platform.
-- Uses ON CONFLICT to ensure updates are applied without duplication.
-- ====================================================================================

-- 1. SEED COMPOUNDS
INSERT INTO public.compounds (id, name, location, description, starting_price, images, faqs)
VALUES 
(
  'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
  'Al-Radwan Royal Estates',
  'Sheikh Zayed, Giza',
  'A flagship luxury development offering the pinnacle of modern living. Featuring state-of-the-art architecture, lush greenery, and exclusive amenities managed by the world leaders in hospitality.',
  8500000,
  ARRAY['https://images.unsplash.com/photo-1613490493576-7fde63acd811'],
  '[{"q": "What is the delivery date?", "a": "The project is currently under construction with delivery starting Q4 2025."}, {"q": "Is there a maintenance fee?", "a": "Yes, a 10% maintenance deposit is required upon delivery."}]'::jsonb
),
(
  'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e',
  'Palm Parks',
  'Sheikh Zayed, October 6 City',
  'Palm Parks is a stunning residential community that offers a modern lifestyle with all the comforts of home. Beautifully landscaped parks and walking tracks ensure a healthy life for your family.',
  5200000,
  ARRAY['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d'],
  '[{"q": "Is there a gym?", "a": "Yes, a state-of-the-art fitness center is available for all residents."}]'::jsonb
),
(
  'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f',
  'Mountain View iCity',
  'New Cairo, Fifth Settlement',
  'iCity New Cairo is a revolutionary project that introduces the concept of the 4D city. With its innovative park-like design and multi-layered infrastructure, it offers a living experience unlike any other.',
  4800000,
  ARRAY['https://images.unsplash.com/photo-1512917774080-9991f1c4c750'],
  '[{"q": "What is the 4D city concept?", "a": "It refers to the separation of traffic, pedestrian paths, parks, and housing levels for maximum safety and quiet."}]'::jsonb
),
(
  'd4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a',
  'Marassi',
  'North Coast, Sidi Abdel Rahman',
  'Marassi is the North Coast’s premier destination, famous for its turquoise waters and world-class luxury living. It offers an vibrant lifestyle with upscale dining, shopping, and nightlife.',
  12000000,
  ARRAY['https://images.unsplash.com/photo-1600585154340-be6161a56a0c'],
  '[{"q": "How many beaches are there?", "a": "Marassi features 5 distinct beaches with crystal clear water."}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  description = EXCLUDED.description,
  starting_price = EXCLUDED.starting_price,
  images = EXCLUDED.images,
  faqs = EXCLUDED.faqs;

-- 2. SEED UNITS
INSERT INTO public.units (compound_id, type, area, price, seller_type)
VALUES 
  -- Units for Al-Radwan Royal Estates
  ('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Apartment', 160, 8500000, 'Developer'),
  ('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Duplex', 250, 12000000, 'Developer'),
  ('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Apartment', 180, 9200000, 'Resale'),
  
  -- Units for Palm Parks
  ('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'Apartment', 145, 6200000, 'Developer'),
  ('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'Penthouse', 220, 8500000, 'Developer'),
  
  -- Units for Mountain View iCity
  ('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'Apartment', 130, 5500000, 'Developer'),
  ('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'Villa', 400, 18000000, 'Developer'),
  
  -- Units for Marassi
  ('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'Chalet', 120, 12000000, 'Developer'),
  ('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'Villa', 350, 25000000, 'Developer')
ON CONFLICT DO NOTHING;
