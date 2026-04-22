import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type WeeklyPlaceRankingRow = Database["public"]["Tables"]["weekly_place_rankings"]["Row"];
type WeeklyPlaceRankingInsert = Database["public"]["Tables"]["weekly_place_rankings"]["Insert"];
type WeeklyPlaceRankingUpdate = Database["public"]["Tables"]["weekly_place_rankings"]["Update"];

export function listWeeklyPlaceRankings(countryCode: string, isoYear: number, isoWeek: number) {
  return supabase.client
    .from("weekly_place_rankings")
    .select("*")
    .eq("country_code", countryCode)
    .eq("iso_year", isoYear)
    .eq("iso_week", isoWeek)
    .order("rank_position")
    .returns<WeeklyPlaceRankingRow[]>();
}

export function createWeeklyPlaceRanking(ranking: WeeklyPlaceRankingInsert) {
  return supabase.client.from("weekly_place_rankings").insert(ranking).select("*").returns<WeeklyPlaceRankingRow[]>().single();
}

export function updateWeeklyPlaceRanking(id: string, updates: WeeklyPlaceRankingUpdate) {
  return supabase.client.from("weekly_place_rankings").update(updates).eq("id", id).select("*").returns<WeeklyPlaceRankingRow[]>().single();
}
