import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type CityRow = Database["public"]["Tables"]["cities"]["Row"];
type CityInsert = Database["public"]["Tables"]["cities"]["Insert"];
type CityUpdate = Database["public"]["Tables"]["cities"]["Update"];

export function listCitiesByCountry(countryCode: string) {
  return supabase.client.from("cities").select("*").eq("country_code", countryCode).order("name").returns<CityRow[]>();
}

export function createCity(city: CityInsert) {
  return supabase.client.from("cities").insert(city).select("*").returns<CityRow[]>().single();
}

export function updateCity(id: string, updates: CityUpdate) {
  return supabase.client.from("cities").update(updates).eq("id", id).select("*").returns<CityRow[]>().single();
}
