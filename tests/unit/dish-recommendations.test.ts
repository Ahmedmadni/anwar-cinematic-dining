import { describe, expect, test } from "bun:test";
import { eligibleDishes, validateSuggestions, type FoodPreferences } from "../../src/lib/dish-recommendations";
const prefs = (restrictions: FoodPreferences["restrictions"]): FoodPreferences => ({ tastes: "وجبة مصرية", dietaryNotes: "", lang: "ar", restrictions });
describe("Menu recommendation constraints", () => {
  test("vegetarian excludes meat and chicken including chicken broth", () => {
    const ids = eligibleDishes(prefs(["vegetarian"])).map((dish) => dish.id);
    expect(ids).not.toContain("g4"); expect(ids).not.toContain("t2"); expect(ids).not.toContain("k2"); expect(ids).toContain("k1");
  });
  test("gluten avoidance excludes koshari pasta and freekeh", () => {
    const ids = eligibleDishes(prefs(["gluten"])).map((dish) => dish.id);
    expect(ids).not.toContain("k1"); expect(ids).not.toContain("t3");
  });
  test("dairy avoidance excludes rice pudding", () => {
    expect(eligibleDishes(prefs(["dairy"])).map((dish) => dish.id)).not.toContain("d2");
  });
  test("nuts avoidance excludes Om Ali", () => {
    expect(eligibleDishes(prefs(["nuts"])).map((dish) => dish.id)).not.toContain("d1");
  });
  test("vegan excludes milk sweets and meat", () => {
    const ids = eligibleDishes(prefs(["vegan"])).map((dish) => dish.id);
    expect(ids).not.toContain("d2"); expect(ids).not.toContain("g1"); expect(ids).toContain("k4");
  });
  test("not spicy excludes explicitly hot liver koshari", () => {
    expect(eligibleDishes(prefs(["spicy"])).map((dish) => dish.id)).not.toContain("k2");
  });
  test("model results cannot introduce dishes, duplicates or excluded dishes", () => {
    const output = validateSuggestions({ note: "", suggestions: [{ dishId: "invented", reason: "x" }, { dishId: "g1", reason: "x" }, { dishId: "k1", reason: "a" }, { dishId: "k1", reason: "b" }] }, prefs(["vegetarian"]));
    expect(output.suggestions).toEqual([{ dishId: "k1", reason: "a" }]);
  });
});