export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      cities: {
        Row: {
          country_code: string;
          created_at: string;
          id: string;
          name: string;
          region_name: string | null;
          updated_at: string;
        };
        Insert: {
          country_code: string;
          created_at?: string;
          id?: string;
          name: string;
          region_name?: string | null;
          updated_at?: string;
        };
        Update: {
          country_code?: string;
          created_at?: string;
          id?: string;
          name?: string;
          region_name?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cities_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          }
        ];
      };
      conversions: {
        Row: {
          confidence_score: number;
          confirmed_at: string | null;
          country_code: string;
          created_at: string;
          id: string;
          rejected_at: string | null;
          review_notes: string | null;
          source_post_id: string;
          status: Database["public"]["Enums"]["conversion_status"];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          confidence_score?: number;
          confirmed_at?: string | null;
          country_code: string;
          created_at?: string;
          id?: string;
          rejected_at?: string | null;
          review_notes?: string | null;
          source_post_id: string;
          status?: Database["public"]["Enums"]["conversion_status"];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          confidence_score?: number;
          confirmed_at?: string | null;
          country_code?: string;
          created_at?: string;
          id?: string;
          rejected_at?: string | null;
          review_notes?: string | null;
          source_post_id?: string;
          status?: Database["public"]["Enums"]["conversion_status"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "conversions_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          },
          {
            foreignKeyName: "conversions_source_post_id_fkey";
            columns: ["source_post_id"];
            isOneToOne: false;
            referencedRelation: "source_posts";
            referencedColumns: ["id"];
          }
        ];
      };
      countries: {
        Row: {
          code: string;
          created_at: string;
          currency_code: string;
          name: string;
          updated_at: string;
        };
        Insert: {
          code: string;
          created_at?: string;
          currency_code: string;
          name: string;
          updated_at?: string;
        };
        Update: {
          code?: string;
          created_at?: string;
          currency_code?: string;
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      creators: {
        Row: {
          country_code: string | null;
          created_at: string;
          display_name: string;
          id: string;
          instagram_handle: string;
          platform: Database["public"]["Enums"]["source_platform"];
          updated_at: string;
        };
        Insert: {
          country_code?: string | null;
          created_at?: string;
          display_name: string;
          id?: string;
          instagram_handle: string;
          platform?: Database["public"]["Enums"]["source_platform"];
          updated_at?: string;
        };
        Update: {
          country_code?: string | null;
          created_at?: string;
          display_name?: string;
          id?: string;
          instagram_handle?: string;
          platform?: Database["public"]["Enums"]["source_platform"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "creators_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          }
        ];
      };
      place_mentions: {
        Row: {
          city_id: string | null;
          confidence_score: number;
          conversion_id: string;
          country_code: string;
          created_at: string;
          creator_id: string | null;
          id: string;
          mention_order: number;
          mentioned_name: string;
          place_id: string;
          updated_at: string;
        };
        Insert: {
          city_id?: string | null;
          confidence_score?: number;
          conversion_id: string;
          country_code: string;
          created_at?: string;
          creator_id?: string | null;
          id?: string;
          mention_order: number;
          mentioned_name: string;
          place_id: string;
          updated_at?: string;
        };
        Update: {
          city_id?: string | null;
          confidence_score?: number;
          conversion_id?: string;
          country_code?: string;
          created_at?: string;
          creator_id?: string | null;
          id?: string;
          mention_order?: number;
          mentioned_name?: string;
          place_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "place_mentions_city_id_fkey";
            columns: ["city_id"];
            isOneToOne: false;
            referencedRelation: "cities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "place_mentions_conversion_id_fkey";
            columns: ["conversion_id"];
            isOneToOne: false;
            referencedRelation: "conversions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "place_mentions_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          },
          {
            foreignKeyName: "place_mentions_creator_id_fkey";
            columns: ["creator_id"];
            isOneToOne: false;
            referencedRelation: "creators";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "place_mentions_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          }
        ];
      };
      places: {
        Row: {
          address_text: string | null;
          category: Database["public"]["Enums"]["place_category"];
          city_id: string | null;
          country_code: string;
          created_at: string;
          id: string;
          instagram_handle: string | null;
          name: string;
          slug: string;
          updated_at: string;
        };
        Insert: {
          address_text?: string | null;
          category: Database["public"]["Enums"]["place_category"];
          city_id?: string | null;
          country_code: string;
          created_at?: string;
          id?: string;
          instagram_handle?: string | null;
          name: string;
          slug: string;
          updated_at?: string;
        };
        Update: {
          address_text?: string | null;
          category?: Database["public"]["Enums"]["place_category"];
          city_id?: string | null;
          country_code?: string;
          created_at?: string;
          id?: string;
          instagram_handle?: string | null;
          name?: string;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "places_city_id_fkey";
            columns: ["city_id"];
            isOneToOne: false;
            referencedRelation: "cities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "places_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          }
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          default_country_code: string;
          display_name: string;
          id: string;
          role: Database["public"]["Enums"]["profile_role"];
          updated_at: string;
          username: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          default_country_code: string;
          display_name: string;
          id: string;
          role?: Database["public"]["Enums"]["profile_role"];
          updated_at?: string;
          username: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          default_country_code?: string;
          display_name?: string;
          id?: string;
          role?: Database["public"]["Enums"]["profile_role"];
          updated_at?: string;
          username?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_default_country_code_fkey";
            columns: ["default_country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          }
        ];
      };
      source_posts: {
        Row: {
          caption_text: string | null;
          created_at: string;
          creator_id: string | null;
          id: string;
          platform: Database["public"]["Enums"]["source_platform"];
          posted_at: string | null;
          source_url: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          caption_text?: string | null;
          created_at?: string;
          creator_id?: string | null;
          id?: string;
          platform?: Database["public"]["Enums"]["source_platform"];
          posted_at?: string | null;
          source_url: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          caption_text?: string | null;
          created_at?: string;
          creator_id?: string | null;
          id?: string;
          platform?: Database["public"]["Enums"]["source_platform"];
          posted_at?: string | null;
          source_url?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "source_posts_creator_id_fkey";
            columns: ["creator_id"];
            isOneToOne: false;
            referencedRelation: "creators";
            referencedColumns: ["id"];
          }
        ];
      };
      weekly_creator_rankings: {
        Row: {
          confirmed_conversion_count: number;
          country_code: string;
          created_at: string;
          creator_id: string;
          id: string;
          iso_week: number;
          iso_year: number;
          rank_position: number;
          updated_at: string;
        };
        Insert: {
          confirmed_conversion_count?: number;
          country_code: string;
          created_at?: string;
          creator_id: string;
          id?: string;
          iso_week: number;
          iso_year: number;
          rank_position: number;
          updated_at?: string;
        };
        Update: {
          confirmed_conversion_count?: number;
          country_code?: string;
          created_at?: string;
          creator_id?: string;
          id?: string;
          iso_week?: number;
          iso_year?: number;
          rank_position?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "weekly_creator_rankings_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          },
          {
            foreignKeyName: "weekly_creator_rankings_creator_id_fkey";
            columns: ["creator_id"];
            isOneToOne: false;
            referencedRelation: "creators";
            referencedColumns: ["id"];
          }
        ];
      };
      weekly_place_rankings: {
        Row: {
          confirmed_conversion_count: number;
          country_code: string;
          created_at: string;
          id: string;
          iso_week: number;
          iso_year: number;
          place_id: string;
          rank_position: number;
          updated_at: string;
        };
        Insert: {
          confirmed_conversion_count?: number;
          country_code: string;
          created_at?: string;
          id?: string;
          iso_week: number;
          iso_year: number;
          place_id: string;
          rank_position: number;
          updated_at?: string;
        };
        Update: {
          confirmed_conversion_count?: number;
          country_code?: string;
          created_at?: string;
          id?: string;
          iso_week?: number;
          iso_year?: number;
          place_id?: string;
          rank_position?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "weekly_place_rankings_country_code_fkey";
            columns: ["country_code"];
            isOneToOne: false;
            referencedRelation: "countries";
            referencedColumns: ["code"];
          },
          {
            foreignKeyName: "weekly_place_rankings_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      conversion_status: "pending" | "processing" | "needs_review" | "confirmed" | "rejected" | "failed";
      place_category: "restaurant" | "bar" | "cafe";
      profile_role: "user" | "admin";
      source_platform: "instagram";
    };
    CompositeTypes: Record<string, never>;
  };
};

export type City = Database["public"]["Tables"]["cities"]["Row"];
export type Conversion = Database["public"]["Tables"]["conversions"]["Row"];
export type Country = Database["public"]["Tables"]["countries"]["Row"];
export type Creator = Database["public"]["Tables"]["creators"]["Row"];
export type PlaceMention = Database["public"]["Tables"]["place_mentions"]["Row"];
export type Place = Database["public"]["Tables"]["places"]["Row"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type SourcePost = Database["public"]["Tables"]["source_posts"]["Row"];
export type WeeklyCreatorRanking = Database["public"]["Tables"]["weekly_creator_rankings"]["Row"];
export type WeeklyPlaceRanking = Database["public"]["Tables"]["weekly_place_rankings"]["Row"];
