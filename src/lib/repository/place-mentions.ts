import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type PlaceMentionRow = Database["public"]["Tables"]["place_mentions"]["Row"];
type PlaceMentionInsert = Database["public"]["Tables"]["place_mentions"]["Insert"];
type PlaceMentionUpdate = Database["public"]["Tables"]["place_mentions"]["Update"];

export function listPlaceMentionsForConversion(conversionId: string) {
  return supabase.client.from("place_mentions").select("*").eq("conversion_id", conversionId).order("mention_order").returns<PlaceMentionRow[]>();
}

export function createPlaceMention(placeMention: PlaceMentionInsert) {
  return supabase.client.from("place_mentions").insert(placeMention).select("*").returns<PlaceMentionRow[]>().single();
}

export function updatePlaceMention(id: string, updates: PlaceMentionUpdate) {
  return supabase.client.from("place_mentions").update(updates).eq("id", id).select("*").returns<PlaceMentionRow[]>().single();
}
