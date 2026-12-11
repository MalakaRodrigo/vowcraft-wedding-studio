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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      guests: {
        Row: {
          created_at: string
          dietary: string | null
          email: string | null
          full_name: string
          household: string | null
          id: string
          phone: string | null
          plus_ones: number
          side: Database["public"]["Enums"]["guest_side"]
          wedding_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dietary?: string | null
          email?: string | null
          full_name: string
          household?: string | null
          id?: string
          phone?: string | null
          plus_ones?: number
          side?: Database["public"]["Enums"]["guest_side"]
          wedding_id: string
        }
        Update: {
          created_at?: string
          dietary?: string | null
          email?: string | null
          full_name?: string
          household?: string | null
          id?: string
          phone?: string | null
          plus_ones?: number
          side?: Database["public"]["Enums"]["guest_side"]
          wedding_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guests_wedding_id_fkey"
            columns: ["wedding_id"]
            isOneToOne: false
            referencedRelation: "weddings"
            referencedColumns: ["id"]
          },
        ]
      }
      invitation_guests: {
        Row: {
          guest_id: string
          id: string
          invitation_id: string
          opened_at: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          guest_id: string
          id?: string
          invitation_id: string
          opened_at?: string | null
          token?: string
        }
        Update: {
          guest_id?: string
          id?: string
          invitation_id?: string
          opened_at?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitation_guests_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_guests_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "invitations"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          published: boolean
          slug: string
          template_key: string
          wedding_id: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          published?: boolean
          slug: string
          template_key?: string
          wedding_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          published?: boolean
          slug?: string
          template_key?: string
          wedding_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitations_wedding_id_fkey"
            columns: ["wedding_id"]
            isOneToOne: false
            referencedRelation: "weddings"
            referencedColumns: ["id"]
          },
        ]
      }
      rsvps: {
        Row: {
          attending: boolean | null
          guest_id: string
          id: string
          meal_choice: string | null
          message: string | null
          party_size: number | null
          responded_at: string
        }
        ComputedFields: never
        Insert: {
          attending?: boolean | null
          guest_id: string
          id?: string
          meal_choice?: string | null
          message?: string | null
          party_size?: number | null
          responded_at?: string
        }
        Update: {
          attending?: boolean | null
          guest_id?: string
          id?: string
          meal_choice?: string | null
          message?: string | null
          party_size?: number | null
          responded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rsvps_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: true
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      weddings: {
        Row: {
          created_at: string
          id: string
          partner_one: string
          partner_two: string
          planner_id: string
          status: Database["public"]["Enums"]["wedding_status"]
          venue_address: string | null
          venue_map_url: string | null
          venue_name: string | null
          wedding_date: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          partner_one: string
          partner_two: string
          planner_id?: string
          status?: Database["public"]["Enums"]["wedding_status"]
          venue_address?: string | null
          venue_map_url?: string | null
          venue_name?: string | null
          wedding_date?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          partner_one?: string
          partner_two?: string
          planner_id?: string
          status?: Database["public"]["Enums"]["wedding_status"]
          venue_address?: string | null
          venue_map_url?: string | null
          venue_name?: string | null
          wedding_date?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_public_invitation: {
        Args: { p_slug: string; p_token?: string }
        Returns: Json
      }
      submit_rsvp: {
        Args: {
          p_attending: boolean
          p_meal: string
          p_message: string
          p_party_size: number
          p_slug: string
          p_token: string
        }
        Returns: Json
      }
    }
    Enums: {
      guest_side: "partner_one" | "partner_two" | "both"
      wedding_status: "planning" | "confirmed" | "completed" | "cancelled"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      guest_side: ["partner_one", "partner_two", "both"],
      wedding_status: ["planning", "confirmed", "completed", "cancelled"],
    },
  },
} as const
