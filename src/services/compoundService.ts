import { supabase } from "@/integrations/supabase/client";

export interface Unit {
  id: string;
  compound_id: string;
  type: string;
  area: number;
  price: number;
  seller_type: string;
  created_at: string;
}

export interface Compound {
  id: string;
  name: string;
  location: string;
  description: string;
  starting_price: number;
  developer_name?: string;
  delivery_date?: string;
  max_installment_years?: number;
  amenities?: string[];
  images: string[];
  video_urls?: string[];
  faqs: { q: string; a: string }[];
  units: Unit[];
  created_at: string;
}

/**
 * Fetches a single compound with all its associated units in a single request.
 * @param compoundId The unique ID of the compound
 */
export const getCompoundDetails = async (compoundId: string): Promise<Compound | null> => {
  const { data, error } = await supabase
    .from("compounds")
    .select(`
      *,
      units (*)
    `)
    .eq("id", compoundId)
    .single();

  if (error) {
    console.error("Error fetching compound details:", error);
    return null;
  }

  return data as unknown as Compound;
};
