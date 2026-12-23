export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      compounds: {
        Row: {
          amenities: string[] | null
          amenities_ar: string[] | null
          created_at: string | null
          delivery_date: string | null
          description: string | null
          description_ar: string | null
          developer_name: string | null
          faqs: Json | null
          id: string
          images: string[] | null
          location: string
          location_ar: string | null
          max_installment_years: number | null
          name: string
          name_ar: string | null
          starting_price: number | null
          video_urls: string[] | null
        }
        Insert: {
          amenities?: string[] | null
          amenities_ar?: string[] | null
          created_at?: string | null
          delivery_date?: string | null
          description?: string | null
          description_ar?: string | null
          developer_name?: string | null
          faqs?: Json | null
          id?: string
          images?: string[] | null
          location: string
          location_ar?: string | null
          max_installment_years?: number | null
          name: string
          name_ar?: string | null
          starting_price?: number | null
          video_urls?: string[] | null
        }
        Update: {
          amenities?: string[] | null
          amenities_ar?: string[] | null
          created_at?: string | null
          delivery_date?: string | null
          description?: string | null
          description_ar?: string | null
          developer_name?: string | null
          faqs?: Json | null
          id?: string
          images?: string[] | null
          location?: string
          location_ar?: string | null
          max_installment_years?: number | null
          name?: string
          name_ar?: string | null
          starting_price?: number | null
          video_urls?: string[] | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          full_name: string | null
          id: string
          role: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          role?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          role?: string | null
        }
        Relationships: []
      }
      properties: {
        Row: {
          amenities: string[] | null
          area_sqm: number | null
          bathrooms: number | null
          bedrooms: number | null
          compound_id: string | null
          created_at: string | null
          description_ar: string | null
          description_en: string | null
          developer_name: string | null
          developer_name_ar: string | null
          developer_name_en: string | null
          down_payment: number | null
          full_description: string | null
          id: string
          images: string[] | null
          installments_years: number | null
          is_deleted: boolean | null
          location: string
          location_ar: string | null
          location_en: string | null
          payment_method: string | null
          price: number
          property_type: string | null
          property_type_ar: string | null
          property_type_en: string | null
          ref_number: string | null
          sale_type: string | null
          status: string | null
          title: string
          title_ar: string | null
          title_en: string | null
          updated_at: string | null
          video_urls: string[] | null
        }
        Insert: {
          amenities?: string[] | null
          area_sqm?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          compound_id?: string | null
          created_at?: string | null
          description_ar?: string | null
          description_en?: string | null
          developer_name?: string | null
          developer_name_ar?: string | null
          developer_name_en?: string | null
          down_payment?: number | null
          full_description?: string | null
          id?: string
          images?: string[] | null
          installments_years?: number | null
          is_deleted?: boolean | null
          location: string
          location_ar?: string | null
          location_en?: string | null
          payment_method?: string | null
          price: number
          property_type?: string | null
          property_type_ar?: string | null
          property_type_en?: string | null
          ref_number?: string | null
          sale_type?: string | null
          status?: string | null
          title: string
          title_ar?: string | null
          title_en?: string | null
          updated_at?: string | null
          video_urls?: string[] | null
        }
        Update: {
          amenities?: string[] | null
          area_sqm?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          compound_id?: string | null
          created_at?: string | null
          description_ar?: string | null
          description_en?: string | null
          developer_name?: string | null
          developer_name_ar?: string | null
          developer_name_en?: string | null
          down_payment?: number | null
          full_description?: string | null
          id?: string
          images?: string[] | null
          installments_years?: number | null
          is_deleted?: boolean | null
          location?: string
          location_ar?: string | null
          location_en?: string | null
          payment_method?: string | null
          price?: number
          property_type?: string | null
          property_type_ar?: string | null
          property_type_en?: string | null
          ref_number?: string | null
          sale_type?: string | null
          status?: string | null
          title?: string
          title_ar?: string | null
          title_en?: string | null
          updated_at?: string | null
          video_urls?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "properties_compound_id_fkey"
            columns: ["compound_id"]
            isOneToOne: false
            referencedRelation: "compounds"
            referencedColumns: ["id"]
          },
        ]
      }
      property_owners: {
        Row: {
          created_at: string
          owner_name: string | null
          owner_phone: string | null
          property_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          owner_name?: string | null
          owner_phone?: string | null
          property_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          owner_name?: string | null
          owner_phone?: string | null
          property_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_owners_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: true
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          area: number
          compound_id: string | null
          created_at: string | null
          id: string
          price: number
          seller_type: string
          type: string
        }
        Insert: {
          area: number
          compound_id?: string | null
          created_at?: string | null
          id?: string
          price: number
          seller_type: string
          type: string
        }
        Update: {
          area?: number
          compound_id?: string | null
          created_at?: string | null
          id?: string
          price?: number
          seller_type?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "units_compound_id_fkey"
            columns: ["compound_id"]
            isOneToOne: false
            referencedRelation: "compounds"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
