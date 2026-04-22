import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProfileInsert = Database["public"]["Tables"]["profiles"]["Insert"];
type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];

export function getProfileById(id: string) {
  return supabase.client.from("profiles").select("*").eq("id", id).returns<ProfileRow[]>().maybeSingle();
}

export function upsertProfile(profile: ProfileInsert) {
  return supabase.client.from("profiles").upsert(profile).select("*").returns<ProfileRow[]>().single();
}

export function updateProfile(id: string, updates: ProfileUpdate) {
  return supabase.client.from("profiles").update(updates).eq("id", id).select("*").returns<ProfileRow[]>().single();
}
