import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type CountryRow = Database["public"]["Tables"]["countries"]["Row"];
type CountryInsert = Database["public"]["Tables"]["countries"]["Insert"];
type CountryUpdate = Database["public"]["Tables"]["countries"]["Update"];

export function listCountries() {
  return supabase.client.from("countries").select("*").order("name").returns<CountryRow[]>();
}

export function createCountry(country: CountryInsert) {
  return supabase.client.from("countries").insert(country).select("*").returns<CountryRow[]>().single();
}

export function updateCountry(code: string, updates: CountryUpdate) {
  return supabase.client.from("countries").update(updates).eq("code", code).select("*").returns<CountryRow[]>().single();
}
