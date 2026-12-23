
GRANT SELECT (
  id, title, title_ar, title_en, location, location_ar, location_en,
  full_description, description_ar, description_en,
  price, down_payment, area_sqm, bedrooms, bathrooms, installments_years,
  property_type, property_type_ar, property_type_en,
  sale_type, status, payment_method, ref_number,
  developer_name, developer_name_ar, developer_name_en,
  compound_id, amenities, images, video_urls,
  created_at, updated_at, is_deleted
) ON public.properties TO anon, authenticated;
