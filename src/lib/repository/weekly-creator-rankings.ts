import { supabase } from "@/lib/supabase";
import type { Database } from "@/lib/db.types";

type WeeklyCreatorRankingRow = Database["public"]["Tables"]["weekly_creator_rankings"]["Row"];
type WeeklyCreatorRankingInsert = Database["public"]["Tables"]["weekly_creator_rankings"]["Insert"];
type WeeklyCreatorRankingUpdate = Database["public"]["Tables"]["weekly_creator_rankings"]["Update"];

export function listWeeklyCreatorRankings(countryCode: string, isoYear: number, isoWeek: number) {
  return supabase.client
    .from("weekly_creator_rankings")
    .select("*")
    .eq("country_code", countryCode)
    .eq("iso_year", isoYear)
    .eq("iso_week", isoWeek)
    .order("rank_position")
    .returns<WeeklyCreatorRankingRow[]>();
}

export function createWeeklyCreatorRanking(ranking: WeeklyCreatorRankingInsert) {
  return supabase.client.from("weekly_creator_rankings").insert(ranking).select("*").returns<WeeklyCreatorRankingRow[]>().single();
}

export function updateWeeklyCreatorRanking(id: string, updates: WeeklyCreatorRankingUpdate) {
  return supabase.client.from("weekly_creator_rankings").update(updates).eq("id", id).select("*").returns<WeeklyCreatorRankingRow[]>().single();
}
