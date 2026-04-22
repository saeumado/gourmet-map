import { z } from "zod";

const isoTimestampSchema = z.string().datetime({ offset: true });
const uuidSchema = z.string().uuid();
const countryCodeSchema = z.string().length(2).toUpperCase();
const confidenceScoreSchema = z.number().min(0).max(1);

export const profileRoleSchema = z.enum(["user", "admin"]);
export const placeCategorySchema = z.enum(["restaurant", "bar", "cafe"]);
export const sourcePlatformSchema = z.enum(["instagram"]);
export const conversionStatusSchema = z.enum(["pending", "processing", "needs_review", "confirmed", "rejected", "failed"]);

export const profileSchema = z.object({ id: uuidSchema, username: z.string().min(1), display_name: z.string().min(1), avatar_url: z.string().url().nullable(), default_country_code: countryCodeSchema, role: profileRoleSchema, created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const countrySchema = z.object({ code: countryCodeSchema, name: z.string().min(1), currency_code: z.string().length(3).toUpperCase(), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const citySchema = z.object({ id: uuidSchema, country_code: countryCodeSchema, name: z.string().min(1), region_name: z.string().min(1).nullable(), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const creatorSchema = z.object({ id: uuidSchema, instagram_handle: z.string().min(1), display_name: z.string().min(1), platform: sourcePlatformSchema, country_code: countryCodeSchema.nullable(), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const placeSchema = z.object({ id: uuidSchema, name: z.string().min(1), slug: z.string().min(1), category: placeCategorySchema, country_code: countryCodeSchema, city_id: uuidSchema.nullable(), address_text: z.string().min(1).nullable(), instagram_handle: z.string().min(1).nullable(), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const sourcePostSchema = z.object({ id: uuidSchema, user_id: uuidSchema, creator_id: uuidSchema.nullable(), source_url: z.string().url(), platform: sourcePlatformSchema, caption_text: z.string().min(1).nullable(), posted_at: isoTimestampSchema.nullable(), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const conversionSchema = z.object({ id: uuidSchema, user_id: uuidSchema, source_post_id: uuidSchema, country_code: countryCodeSchema, status: conversionStatusSchema, confidence_score: confidenceScoreSchema, review_notes: z.string().min(1).nullable(), confirmed_at: isoTimestampSchema.nullable(), rejected_at: isoTimestampSchema.nullable(), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const placeMentionSchema = z.object({ id: uuidSchema, conversion_id: uuidSchema, place_id: uuidSchema, creator_id: uuidSchema.nullable(), mention_order: z.number().int().positive(), mentioned_name: z.string().min(1), city_id: uuidSchema.nullable(), country_code: countryCodeSchema, confidence_score: confidenceScoreSchema, created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const weeklyPlaceRankingSchema = z.object({ id: uuidSchema, country_code: countryCodeSchema, iso_year: z.number().int().min(2000), iso_week: z.number().int().min(1).max(53), place_id: uuidSchema, rank_position: z.number().int().positive(), confirmed_conversion_count: z.number().int().min(0), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });
export const weeklyCreatorRankingSchema = z.object({ id: uuidSchema, country_code: countryCodeSchema, iso_year: z.number().int().min(2000), iso_week: z.number().int().min(1).max(53), creator_id: uuidSchema, rank_position: z.number().int().positive(), confirmed_conversion_count: z.number().int().min(0), created_at: isoTimestampSchema, updated_at: isoTimestampSchema });

export const profileInsertSchema = profileSchema.omit({ created_at: true, updated_at: true });
export const countryInsertSchema = countrySchema.omit({ created_at: true, updated_at: true });
export const cityInsertSchema = citySchema.omit({ created_at: true, updated_at: true });
export const creatorInsertSchema = creatorSchema.omit({ created_at: true, updated_at: true });
export const placeInsertSchema = placeSchema.omit({ created_at: true, updated_at: true });
export const sourcePostInsertSchema = sourcePostSchema.omit({ created_at: true, updated_at: true });
export const conversionInsertSchema = conversionSchema.omit({ created_at: true, updated_at: true });
export const placeMentionInsertSchema = placeMentionSchema.omit({ created_at: true, updated_at: true });
export const weeklyPlaceRankingInsertSchema = weeklyPlaceRankingSchema.omit({ created_at: true, updated_at: true });
export const weeklyCreatorRankingInsertSchema = weeklyCreatorRankingSchema.omit({ created_at: true, updated_at: true });
