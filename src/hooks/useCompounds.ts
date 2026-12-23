import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Compound {
  id: string;
  name: string;
  location: string;
  starting_price: number;
  images: string[];
}

export const useCompounds = () => {
  return useQuery({
    queryKey: ["compounds"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("compounds")
        .select("id, name, location, starting_price, images")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Compound[];
    },
  });
};
