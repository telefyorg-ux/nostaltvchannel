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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      channels: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          is_featured: boolean
          logo_url: string | null
          name: string
          secondary_source_type: string | null
          secondary_source_url: string | null
          slug: string
          sort_order: number
          source_type: string
          source_url: string
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          logo_url?: string | null
          name: string
          secondary_source_type?: string | null
          secondary_source_url?: string | null
          slug: string
          sort_order?: number
          source_type?: string
          source_url: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          logo_url?: string | null
          name?: string
          secondary_source_type?: string | null
          secondary_source_url?: string | null
          slug?: string
          sort_order?: number
          source_type?: string
          source_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "channels_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          body: string
          channel_id: string | null
          created_at: string
          display_name: string
          id: string
          user_id: string
        }
        Insert: {
          body: string
          channel_id?: string | null
          created_at?: string
          display_name: string
          id?: string
          user_id: string
        }
        Update: {
          body?: string
          channel_id?: string | null
          created_at?: string
          display_name?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
        ]
      }
      contents: {
        Row: {
          category_id: string | null
          channel_id: string | null
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          kind: string
          poster_url: string | null
          release_year: number | null
          slug: string
          source_type: string | null
          source_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          channel_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          kind?: string
          poster_url?: string | null
          release_year?: number | null
          slug: string
          source_type?: string | null
          source_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          channel_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          kind?: string
          poster_url?: string | null
          release_year?: number | null
          slug?: string
          source_type?: string | null
          source_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contents_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contents_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
        ]
      }
      news_articles: {
        Row: {
          ai_processed: boolean
          category_id: string | null
          created_at: string
          fingerprint: string
          id: string
          image_url: string | null
          original_title: string
          original_url: string
          published_at: string | null
          slug: string
          source_id: string | null
          source_name: string | null
          source_published_at: string | null
          status: string
          summary: string | null
          title: string
        }
        Insert: {
          ai_processed?: boolean
          category_id?: string | null
          created_at?: string
          fingerprint: string
          id?: string
          image_url?: string | null
          original_title: string
          original_url: string
          published_at?: string | null
          slug: string
          source_id?: string | null
          source_name?: string | null
          source_published_at?: string | null
          status?: string
          summary?: string | null
          title: string
        }
        Update: {
          ai_processed?: boolean
          category_id?: string | null
          created_at?: string
          fingerprint?: string
          id?: string
          image_url?: string | null
          original_title?: string
          original_url?: string
          published_at?: string | null
          slug?: string
          source_id?: string | null
          source_name?: string | null
          source_published_at?: string | null
          status?: string
          summary?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "news_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_articles_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      news_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      news_sources: {
        Row: {
          api_key_secret: string | null
          created_at: string
          default_category_id: string | null
          id: string
          is_active: boolean
          kind: string
          last_error: string | null
          last_fetched_at: string | null
          name: string
          url: string
        }
        Insert: {
          api_key_secret?: string | null
          created_at?: string
          default_category_id?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          last_error?: string | null
          last_fetched_at?: string | null
          name: string
          url: string
        }
        Update: {
          api_key_secret?: string | null
          created_at?: string
          default_category_id?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          last_error?: string | null
          last_fetched_at?: string | null
          name?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_sources_default_category_id_fkey"
            columns: ["default_category_id"]
            isOneToOne: false
            referencedRelation: "news_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      programs: {
        Row: {
          channel_id: string
          created_at: string
          description: string | null
          ends_at: string
          genre: string | null
          id: string
          starts_at: string
          title: string
        }
        Insert: {
          channel_id: string
          created_at?: string
          description?: string | null
          ends_at: string
          genre?: string | null
          id?: string
          starts_at: string
          title: string
        }
        Update: {
          channel_id?: string
          created_at?: string
          description?: string | null
          ends_at?: string
          genre?: string | null
          id?: string
          starts_at?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "programs_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
        ]
      }
      push_campaigns: {
        Row: {
          article_id: string | null
          body: string
          created_at: string
          created_by: string | null
          failed_count: number
          id: string
          sent_count: number
          status: string
          title: string
          trigger: string
          url: string | null
        }
        Insert: {
          article_id?: string | null
          body: string
          created_at?: string
          created_by?: string | null
          failed_count?: number
          id?: string
          sent_count?: number
          status?: string
          title: string
          trigger?: string
          url?: string | null
        }
        Update: {
          article_id?: string | null
          body?: string
          created_at?: string
          created_by?: string | null
          failed_count?: number
          id?: string
          sent_count?: number
          status?: string
          title?: string
          trigger?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "push_campaigns_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "news_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          last_success_at: string | null
          p256dh: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          last_success_at?: string | null
          p256dh: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          last_success_at?: string | null
          p256dh?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      push_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          name: string
          title: string
          url: string | null
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          name: string
          title: string
          url?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          name?: string
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          ai_enabled: boolean
          ai_instructions: string
          announcement: string | null
          auto_publish_news: boolean
          auto_push_on_publish: boolean
          chat_enabled: boolean
          featured_channel_id: string | null
          id: number
          news_fetch_enabled: boolean
          site_name: string
          tagline: string
          updated_at: string
        }
        Insert: {
          ai_enabled?: boolean
          ai_instructions?: string
          announcement?: string | null
          auto_publish_news?: boolean
          auto_push_on_publish?: boolean
          chat_enabled?: boolean
          featured_channel_id?: string | null
          id?: number
          news_fetch_enabled?: boolean
          site_name?: string
          tagline?: string
          updated_at?: string
        }
        Update: {
          ai_enabled?: boolean
          ai_instructions?: string
          announcement?: string | null
          auto_publish_news?: boolean
          auto_push_on_publish?: boolean
          chat_enabled?: boolean
          featured_channel_id?: string | null
          id?: number
          news_fetch_enabled?: boolean
          site_name?: string
          tagline?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_settings_featured_channel_id_fkey"
            columns: ["featured_channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          admin_notes: string | null
          created_at: string
          email: string
          id: string
          message: string
          name: string
          status: string
          subject: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          admin_notes?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          status?: string
          subject: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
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
      watch_history: {
        Row: {
          channel_id: string | null
          content_id: string | null
          id: string
          user_id: string
          watched_at: string
        }
        Insert: {
          channel_id?: string | null
          content_id?: string | null
          id?: string
          user_id: string
          watched_at?: string
        }
        Update: {
          channel_id?: string | null
          content_id?: string | null
          id?: string
          user_id?: string
          watched_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "watch_history_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_history_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "contents"
            referencedColumns: ["id"]
          },
        ]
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
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "editor" | "user"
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
      app_role: ["admin", "editor", "user"],
    },
  },
} as const
