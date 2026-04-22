import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type ConversionRow = Database["public"]["Tables"]["conversions"]["Row"];
type ConversionInsert = Database["public"]["Tables"]["conversions"]["Insert"];
type ConversionUpdate = Database["public"]["Tables"]["conversions"]["Update"];

export function listConversionsForUser(userId: string) {
  return supabase.client.from("conversions").select("*").eq("user_id", userId).order("created_at", { ascending: false }).returns<ConversionRow[]>();
}

export function createConversion(conversion: ConversionInsert) {
  return supabase.client.from("conversions").insert(conversion).select("*").returns<ConversionRow[]>().single();
}

export function updateConversion(userId: string, id: string, updates: ConversionUpdate) {
  return supabase.client.from("conversions").update(updates).eq("user_id", userId).eq("id", id).select("*").returns<ConversionRow[]>().single();
}
