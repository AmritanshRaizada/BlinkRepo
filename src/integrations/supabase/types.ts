export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      artist_profiles: {
        Row: {
          average_rating: number | null
          bio: string | null
          categories: string[] | null
          created_at: string | null
          experience_years: number | null
          id: string
          is_featured: boolean | null
          is_verified: boolean | null
          languages_spoken: string[] | null
          performance_requirements: string | null
          portfolio_images: string[] | null
          portfolio_videos: string[] | null
          social_media_links: Json | null
          stage_name: string | null
          total_bookings: number | null
          total_earnings: number | null
          travel_radius: number | null
          updated_at: string | null
          user_id: string | null
          verification_documents: string[] | null
        }
        Insert: {
          average_rating?: number | null
          bio?: string | null
          categories?: string[] | null
          created_at?: string | null
          experience_years?: number | null
          id?: string
          is_featured?: boolean | null
          is_verified?: boolean | null
          languages_spoken?: string[] | null
          performance_requirements?: string | null
          portfolio_images?: string[] | null
          portfolio_videos?: string[] | null
          social_media_links?: Json | null
          stage_name?: string | null
          total_bookings?: number | null
          total_earnings?: number | null
          travel_radius?: number | null
          updated_at?: string | null
          user_id?: string | null
          verification_documents?: string[] | null
        }
        Update: {
          average_rating?: number | null
          bio?: string | null
          categories?: string[] | null
          created_at?: string | null
          experience_years?: number | null
          id?: string
          is_featured?: boolean | null
          is_verified?: boolean | null
          languages_spoken?: string[] | null
          performance_requirements?: string | null
          portfolio_images?: string[] | null
          portfolio_videos?: string[] | null
          social_media_links?: Json | null
          stage_name?: string | null
          total_bookings?: number | null
          total_earnings?: number | null
          travel_radius?: number | null
          updated_at?: string | null
          user_id?: string | null
          verification_documents?: string[] | null
        }
        Relationships: []
      }
      bookings: {
        Row: {
          artist_id: string | null
          booking_status: string | null
          client_id: string | null
          created_at: string | null
          duration_hours: number
          event_date: string
          event_time: string
          id: string
          payment_status: string | null
          pricing_tier_id: string | null
          special_requirements: string | null
          total_amount: number
          updated_at: string | null
          venue_address: string
        }
        Insert: {
          artist_id?: string | null
          booking_status?: string | null
          client_id?: string | null
          created_at?: string | null
          duration_hours: number
          event_date: string
          event_time: string
          id?: string
          payment_status?: string | null
          pricing_tier_id?: string | null
          special_requirements?: string | null
          total_amount: number
          updated_at?: string | null
          venue_address: string
        }
        Update: {
          artist_id?: string | null
          booking_status?: string | null
          client_id?: string | null
          created_at?: string | null
          duration_hours?: number
          event_date?: string
          event_time?: string
          id?: string
          payment_status?: string | null
          pricing_tier_id?: string | null
          special_requirements?: string | null
          total_amount?: number
          updated_at?: string | null
          venue_address?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artist_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_pricing_tier_id_fkey"
            columns: ["pricing_tier_id"]
            isOneToOne: false
            referencedRelation: "pricing_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_tiers: {
        Row: {
          artist_id: string | null
          base_price: number
          created_at: string | null
          currency: string | null
          date_type: Database["public"]["Enums"]["date_type_enum"]
          duration_hours: number | null
          event_type: Database["public"]["Enums"]["event_type_enum"]
          excludes: string[] | null
          id: string
          includes: string[] | null
          is_active: boolean | null
          is_negotiable: boolean | null
          special_date_id: string | null
          updated_at: string | null
        }
        Insert: {
          artist_id?: string | null
          base_price: number
          created_at?: string | null
          currency?: string | null
          date_type: Database["public"]["Enums"]["date_type_enum"]
          duration_hours?: number | null
          event_type: Database["public"]["Enums"]["event_type_enum"]
          excludes?: string[] | null
          id?: string
          includes?: string[] | null
          is_active?: boolean | null
          is_negotiable?: boolean | null
          special_date_id?: string | null
          updated_at?: string | null
        }
        Update: {
          artist_id?: string | null
          base_price?: number
          created_at?: string | null
          currency?: string | null
          date_type?: Database["public"]["Enums"]["date_type_enum"]
          duration_hours?: number | null
          event_type?: Database["public"]["Enums"]["event_type_enum"]
          excludes?: string[] | null
          id?: string
          includes?: string[] | null
          is_active?: boolean | null
          is_negotiable?: boolean | null
          special_date_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricing_tiers_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artist_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricing_tiers_special_date_id_fkey"
            columns: ["special_date_id"]
            isOneToOne: false
            referencedRelation: "special_dates"
            referencedColumns: ["id"]
          },
        ]
      }
      special_dates: {
        Row: {
          created_at: string | null
          date_end: string
          date_start: string
          description: string | null
          id: string
          is_active: boolean | null
          multiplier: number | null
          name: string
        }
        Insert: {
          created_at?: string | null
          date_end: string
          date_start: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          multiplier?: number | null
          name: string
        }
        Update: {
          created_at?: string | null
          date_end?: string
          date_start?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          multiplier?: number | null
          name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      date_type_enum: "normal" | "special" | "new_year"
      event_type_enum: "social" | "corporate" | "ticketing"
      user_role_enum: "client" | "artist" | "admin"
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
      date_type_enum: ["normal", "special", "new_year"],
      event_type_enum: ["social", "corporate", "ticketing"],
      user_role_enum: ["client", "artist", "admin"],
    },
  },
} as const
