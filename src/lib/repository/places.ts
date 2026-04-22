import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type PlaceRow = Database["public"]["Tables"]["places"]["Row"];
type PlaceInsert = Database["public"]["Tables"]["places"]["Insert"];
type PlaceUpdate = Database["public"]["Tables"]["places"]["Update"];

export function listPlaces(countryCode?: string) {
  const query = supabase.client.from("places").select("*").order("name");
  return (countryCode ? query.eq("country_code", countryCode) : query).returns<PlaceRow[]>();
}

export function createPlace(place: PlaceInsert) {
  return supabase.client.from("places").insert(place).select("*").returns<PlaceRow[]>().single();
}

export function updatePlace(id: string, updates: PlaceUpdate) {
  return supabase.client.from("places").update(updates).eq("id", id).select("*").returns<PlaceRow[]>().single();
}
