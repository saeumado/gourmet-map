import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type CreatorRow = Database["public"]["Tables"]["creators"]["Row"];
type CreatorInsert = Database["public"]["Tables"]["creators"]["Insert"];
type CreatorUpdate = Database["public"]["Tables"]["creators"]["Update"];

export function listCreators(countryCode?: string) {
  const query = supabase.client.from("creators").select("*").order("display_name");
  return (countryCode ? query.eq("country_code", countryCode) : query).returns<CreatorRow[]>();
}

export function createCreator(creator: CreatorInsert) {
  return supabase.client.from("creators").insert(creator).select("*").returns<CreatorRow[]>().single();
}

export function updateCreator(id: string, updates: CreatorUpdate) {
  return supabase.client.from("creators").update(updates).eq("id", id).select("*").returns<CreatorRow[]>().single();
}
