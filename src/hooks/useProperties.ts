import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";
import { useEffect } from "react";

type Property = Tables<"properties">;

// Public-safe columns (excludes owner_name/owner_phone which are restricted to admins)
export const PUBLIC_PROPERTY_COLUMNS =
  "id,title,title_ar,title_en,location,location_ar,location_en," +
  "full_description,description_ar,description_en," +
  "price,down_payment,area_sqm,bedrooms,bathrooms,installments_years," +
  "property_type,property_type_ar,property_type_en," +
  "sale_type,status,payment_method,ref_number," +
  "developer_name,developer_name_ar,developer_name_en," +
  "compound_id,amenities,images,video_urls," +
  "created_at,updated_at,is_deleted," +
  "property_owners(owner_name, owner_phone)";

export const useProperties = () => {
  const queryClient = useQueryClient();

  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel("properties-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "properties" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["properties"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const query = useQuery({
    queryKey: ["properties"],
    queryFn: async () => {
      console.log("Fetching properties from Supabase...");
      
      const { data, error } = await supabase
        .from("properties")
        .select(PUBLIC_PROPERTY_COLUMNS)
        .order("created_at", { ascending: false })
        .returns<Property[]>();

      if (error) {
        console.error("Supabase error fetching properties:", error);
        throw error;
      }
      
      const mappedData = data?.map((p: any) => ({
        ...p,
        owner_name: p.property_owners?.owner_name || null,
        owner_phone: p.property_owners?.owner_phone || null,
      }));
      
      console.log("Successfully fetched properties:", mappedData?.length || 0, "items");
      return mappedData as Property[];
    },
    retry: 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const addProperty = useMutation({
    mutationFn: async (propertyData: TablesInsert<"properties"> & { owner_name?: string | null, owner_phone?: string | null }) => {
      const { owner_name, owner_phone, ...property } = propertyData;
      const { data, error } = await supabase.from("properties").insert(property).select().single();
      if (error) throw error;
      
      if (owner_name || owner_phone) {
        const { error: ownerError } = await supabase.from("property_owners").insert({
          property_id: data.id,
          owner_name,
          owner_phone
        });
        if (ownerError) console.error("Error saving owner details:", ownerError);
      }
      
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });

  const updateProperty = useMutation({
    mutationFn: async ({ id, owner_name, owner_phone, ...updates }: TablesUpdate<"properties"> & { id: string, owner_name?: string | null, owner_phone?: string | null }) => {
      const { data, error } = await supabase.from("properties").update(updates).eq("id", id).select().single();
      if (error) throw error;

      if (owner_name !== undefined || owner_phone !== undefined) {
        const { error: ownerError } = await supabase.from("property_owners").upsert({
          property_id: id,
          owner_name,
          owner_phone
        });
        if (ownerError) console.error("Error updating owner details:", ownerError);
      }

      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });

  const deleteProperty = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("properties").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });

  return { ...query, addProperty, updateProperty, deleteProperty };
};
