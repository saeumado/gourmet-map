import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type SourcePostRow = Database["public"]["Tables"]["source_posts"]["Row"];
type SourcePostInsert = Database["public"]["Tables"]["source_posts"]["Insert"];
type SourcePostUpdate = Database["public"]["Tables"]["source_posts"]["Update"];

export function listSourcePostsForUser(userId: string) {
  return supabase.client.from("source_posts").select("*").eq("user_id", userId).order("created_at", { ascending: false }).returns<SourcePostRow[]>();
}

export function createSourcePost(sourcePost: SourcePostInsert) {
  return supabase.client.from("source_posts").insert(sourcePost).select("*").returns<SourcePostRow[]>().single();
}

export function updateSourcePost(userId: string, id: string, updates: SourcePostUpdate) {
  return supabase.client.from("source_posts").update(updates).eq("user_id", userId).eq("id", id).select("*").returns<SourcePostRow[]>().single();
}
