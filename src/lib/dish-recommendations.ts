import { z } from "zod";
import { MENU_DISHES, type MenuDish } from "./menu-catalog";

export const restrictionOptions = [
  { id: "vegetarian", ar: "نباتي", en: "Vegetarian" },
  { id: "vegan", ar: "نباتي بالكامل", en: "Vegan" },
  { id: "gluten", ar: "تجنّب الجلوتين", en: "Avoid gluten" },
  { id: "dairy", ar: "تجنّب الألبان", en: "Avoid dairy" },
  { id: "nuts", ar: "تجنّب المكسرات", en: "Avoid nuts" },
  { id: "spicy", ar: "غير حار", en: "Not spicy" },
] as const;
export const preferencesSchema = z.object({
  tastes: z.string().trim().max(500),
  dietaryNotes: z.string().trim().max(500),
  restrictions: z.array(z.enum(["vegetarian", "vegan", "gluten", "dairy", "nuts", "spicy"])).max(6),
  lang: z.enum(["ar", "en"]),
}).refine((value) => Boolean(value.tastes || value.dietaryNotes || value.restrictions.length), "أدخل تفضيلًا واحدًا على الأقل");
export type FoodPreferences = z.infer<typeof preferencesSchema>;
export const suggestionSchema = z.object({
  suggestions: z.array(z.object({ dishId: z.string(), reason: z.string() })),
  note: z.string(),
});
export type Suggestions = z.infer<typeof suggestionSchema>;

// These exclusions reflect only ingredients explicitly mentioned in the menu,
// not a verified allergen database or a guarantee against cross-contamination.
export function eligibleDishes(preferences: FoodPreferences): MenuDish[] {
  const restrictions = new Set(preferences.restrictions);
  return MENU_DISHES.filter((dish) => {
    const description = `${dish.name} ${dish.desc}`;
    if ((restrictions.has("vegetarian") || restrictions.has("vegan")) && /لحم|لحمة|ضأن|فراخ|فرخة|كبدة|أرانب|كباب|كفتة|ريش|موزة/.test(description)) return false;
    if ((restrictions.has("dairy") || restrictions.has("vegan")) && /لبن|قشطة|أم علي|كرك/.test(description)) return false;
    if (restrictions.has("gluten") && /مكرونة|كشري|لسان عصفور|فريك|كنافة|أم علي/.test(description)) return false;
    if (restrictions.has("nuts") && /مكسرات|فستق|لوز/.test(description)) return false;
    if (restrictions.has("spicy") && /حارة|حار/.test(description)) return false;
    return true;
  });
}

export function validateSuggestions(output: Suggestions, preferences: FoodPreferences): Suggestions {
  const allowed = new Set(eligibleDishes(preferences).map((dish) => dish.id));
  const seen = new Set<string>();
  const suggestions = output.suggestions.filter(({ dishId, reason }) => {
    if (!allowed.has(dishId) || seen.has(dishId) || !reason.trim()) return false;
    seen.add(dishId);
    return true;
  }).slice(0, 3).map((item) => ({ ...item, reason: item.reason.slice(0, 350) }));
  return { suggestions, note: output.note.slice(0, 500) };
}