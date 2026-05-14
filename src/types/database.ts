export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      contacts: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          email: string;
          company: string | null;
          budget: string | null;
          message: string;
          status: "new" | "read" | "replied" | "archived";
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          email: string;
          company?: string | null;
          budget?: string | null;
          message: string;
          status?: "new" | "read" | "replied" | "archived";
        };
        Update: Partial<Database["public"]["Tables"]["contacts"]["Insert"]>;
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          created_at: string;
          title: string;
          slug: string;
          description: string;
          long_description: string | null;
          tech_stack: string[];
          image_url: string | null;
          live_url: string | null;
          github_url: string | null;
          featured: boolean;
          sort_order: number;
        };
        Insert: {
          id?: string;
          created_at?: string;
          title: string;
          slug: string;
          description: string;
          long_description?: string | null;
          tech_stack: string[];
          image_url?: string | null;
          live_url?: string | null;
          github_url?: string | null;
          featured?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["projects"]["Insert"]>;
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          created_at: string;
          author_name: string;
          author_role: string;
          author_company: string;
          author_avatar_url: string | null;
          content: string;
          rating: number;
          featured: boolean;
          sort_order: number;
        };
        Insert: {
          id?: string;
          created_at?: string;
          author_name: string;
          author_role: string;
          author_company: string;
          author_avatar_url?: string | null;
          content: string;
          rating?: number;
          featured?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["testimonials"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      contact_status: "new" | "read" | "replied" | "archived";
    };
  };
}

// Convenience row types
export type ContactRow = Database["public"]["Tables"]["contacts"]["Row"];
export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
export type TestimonialRow = Database["public"]["Tables"]["testimonials"]["Row"];
