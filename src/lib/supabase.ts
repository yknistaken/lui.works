import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type Database = {
  public: {
    Tables: {
      brands: {
        Row: {
          id: string;
          name: string;
          slug: string;
          industry: string | null;
          client_company_name: string | null;
          client_contact_email: string | null;
          client_manager_name: string | null;
          client_manager_phone: string | null;
          agency_manager: string | null;
          assigned_team_members: string[] | null;
          active_social_platforms: string[] | null;
          status: "active" | "inactive" | null;
          logo_url: string | null;
          accent: string | null;
          summary: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          industry?: string | null;
          client_company_name?: string | null;
          client_contact_email?: string | null;
          client_manager_name?: string | null;
          client_manager_phone?: string | null;
          agency_manager?: string | null;
          assigned_team_members?: string[] | null;
          active_social_platforms?: string[] | null;
          status?: "active" | "inactive" | null;
          logo_url?: string | null;
          accent?: string | null;
          summary?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["brands"]["Insert"]>;
      };
      projects: {
        Row: {
          id: string;
          brand_id: string;
          name: string;
          code: string | null;
          status: "active" | "completed";
          summary: string | null;
        };
        Insert: {
          id?: string;
          brand_id: string;
          name: string;
          code?: string | null;
          status: "active" | "completed";
          summary?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["projects"]["Insert"]>;
      };
      tasks: {
        Row: {
          id: string;
          project_id: string;
          brand_id: string;
          title: string;
          content_type: string | null;
          status:
            | "draft"
            | "internal_review"
            | "client_review"
            | "revision_requested"
            | "updated"
            | "approved"
            | "ready_to_publish"
            | "completed";
          due_date: string | null;
          scheduled_date: string | null;
          scheduled_time: string | null;
          updated_at: string | null;
          assignee: string | null;
          brief: string | null;
          caption: string | null;
          optional_file_name: string | null;
          thumbnail_url: string | null;
          preview_url: string | null;
          original_file_url: string | null;
          media_type: "image" | "video" | "document" | "other" | null;
          platform: "Instagram" | "Facebook" | "TikTok" | "LinkedIn" | "YouTube" | null;
          preview_label: string | null;
          preview_type: string | null;
          current_version_id: string | null;
        };
        Insert: {
          id?: string;
          project_id: string;
          brand_id: string;
          title: string;
          content_type?: string | null;
          status: Database["public"]["Tables"]["tasks"]["Row"]["status"];
          due_date?: string | null;
          scheduled_date?: string | null;
          scheduled_time?: string | null;
          updated_at?: string | null;
          assignee?: string | null;
          brief?: string | null;
          caption?: string | null;
          optional_file_name?: string | null;
          thumbnail_url?: string | null;
          preview_url?: string | null;
          original_file_url?: string | null;
          media_type?: "image" | "video" | "document" | "other" | null;
          platform?: Database["public"]["Tables"]["tasks"]["Row"]["platform"];
          preview_label?: string | null;
          preview_type?: string | null;
          current_version_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["tasks"]["Insert"]>;
      };
      task_versions: {
        Row: {
          id: string;
          task_id: string;
          version_number: number;
          label: string | null;
          title: string;
          created_at: string | null;
          created_by: string | null;
          change_summary: string | null;
          preview_summary: string | null;
          thumbnail_url: string | null;
          preview_url: string | null;
          original_file_url: string | null;
          media_type: "image" | "video" | "document" | "other" | null;
        };
        Insert: {
          id?: string;
          task_id: string;
          version_number: number;
          label?: string | null;
          title: string;
          created_at?: string | null;
          created_by?: string | null;
          change_summary?: string | null;
          preview_summary?: string | null;
          thumbnail_url?: string | null;
          preview_url?: string | null;
          original_file_url?: string | null;
          media_type?: "image" | "video" | "document" | "other" | null;
        };
        Update: Partial<Database["public"]["Tables"]["task_versions"]["Insert"]>;
      };
      comments: {
        Row: {
          id: string;
          task_id: string;
          task_version_id: string;
          author_name: string | null;
          author_role: "admin" | "team" | "client" | null;
          body: string;
          created_at: string | null;
          is_internal: boolean | null;
        };
        Insert: {
          id?: string;
          task_id: string;
          task_version_id: string;
          author_name?: string | null;
          author_role?: "admin" | "team" | "client" | null;
          body: string;
          created_at?: string | null;
          is_internal?: boolean | null;
        };
        Update: Partial<Database["public"]["Tables"]["comments"]["Insert"]>;
      };
      approvals: {
        Row: {
          id: string;
          task_id: string;
          task_version_id: string;
          actor_name: string | null;
          actor_role: "team" | "client" | null;
          decision: "approved" | "revision_requested";
          note: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          task_id: string;
          task_version_id: string;
          actor_name?: string | null;
          actor_role?: "team" | "client" | null;
          decision: "approved" | "revision_requested";
          note?: string | null;
          created_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["approvals"]["Insert"]>;
      };
      requests: {
        Row: {
          id: string;
          brand_id: string;
          client_user_id: string | null;
          client_name: string | null;
          title: string;
          description: string | null;
          platform: "Instagram" | "Facebook" | "TikTok" | "LinkedIn" | "YouTube" | null;
          content_type: string | null;
          requested_publish_date: string | null;
          deadline: string | null;
          priority: "dusuk" | "orta" | "yuksek" | "acil" | null;
          attachment_name: string | null;
          attachment_url: string | null;
          media_type: "image" | "video" | "document" | "other" | null;
          notes: string | null;
          status:
            | "new_request"
            | "in_review"
            | "accepted"
            | "planned"
            | "rejected"
            | "completed"
            | null;
          requester_name: string | null;
          requester_email: string | null;
          assigned_to: string | null;
          converted_task_id: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          brand_id: string;
          client_user_id?: string | null;
          client_name?: string | null;
          title: string;
          description?: string | null;
          platform?: Database["public"]["Tables"]["tasks"]["Row"]["platform"];
          content_type?: string | null;
          requested_publish_date?: string | null;
          deadline?: string | null;
          priority?: "dusuk" | "orta" | "yuksek" | "acil" | null;
          attachment_name?: string | null;
          attachment_url?: string | null;
          media_type?: "image" | "video" | "document" | "other" | null;
          notes?: string | null;
          status?:
            | "new_request"
            | "in_review"
            | "accepted"
            | "planned"
            | "rejected"
            | "completed"
            | null;
          requester_name?: string | null;
          requester_email?: string | null;
          assigned_to?: string | null;
          converted_task_id?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["requests"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

let browserClient: SupabaseClient<Database> | null = null;

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient<Database>(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return browserClient;
}
