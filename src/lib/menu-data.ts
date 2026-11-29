import mixedGrill from "@/assets/dishes/mixed-grill.jpg?w=800&quality=75&format=webp";
import kebabHala from "@/assets/dishes/kebab-hala.jpg?w=800&quality=75&format=webp";
import lambRibs from "@/assets/dishes/lamb-ribs.jpg?w=800&quality=75&format=webp";
import grilledChicken from "@/assets/dishes/grilled-chicken.jpg?w=800&quality=75&format=webp";
import okraTagine from "@/assets/dishes/okra-tagine.jpg?w=800&quality=75&format=webp";
import lesanAsfour from "@/assets/dishes/lesan-asfour.jpg?w=800&quality=75&format=webp";
import chickenFreekeh from "@/assets/dishes/chicken-freekeh.jpg?w=800&quality=75&format=webp";
import lambVegetable from "@/assets/dishes/lamb-vegetable.jpg?w=800&quality=75&format=webp";
import koshary from "@/assets/dishes/koshary.jpg?w=800&quality=75&format=webp";
import kosharyLiver from "@/assets/dishes/koshary-liver.jpg?w=800&quality=75&format=webp";
import molokhiaRabbit from "@/assets/dishes/molokhia-rabbit.jpg?w=800&quality=75&format=webp";
import foulTaameya from "@/assets/dishes/foul-taameya.jpg?w=800&quality=75&format=webp";
import omAli from "@/assets/dishes/om-ali.jpg?w=800&quality=75&format=webp";
import rozBelaban from "@/assets/dishes/roz-belaban.jpg?w=800&quality=75&format=webp";
import kunafaMango from "@/assets/dishes/kunafa-mango.jpg?w=800&quality=75&format=webp";
import karak from "@/assets/dishes/karak.jpg?w=800&quality=75&format=webp";

import { MENU_CATALOG, type MenuDish } from "./menu-catalog";

export type Dish = MenuDish & { img: string };
export type Category = { id: string; label: string; tagline: string; dishes: Dish[] };
const images: Record<string, string> = {
  g1: mixedGrill,
  g2: kebabHala,
  g3: lambRibs,
  g4: grilledChicken,
  t1: okraTagine,
  t2: lesanAsfour,
  t3: chickenFreekeh,
  t4: lambVegetable,
  k1: koshary,
  k2: kosharyLiver,
  k3: molokhiaRabbit,
  k4: foulTaameya,
  d1: omAli,
  d2: rozBelaban,
  d3: kunafaMango,
  d4: karak,
};
export const CATEGORIES: Category[] = MENU_CATALOG.map((category) => ({
  ...category, dishes: category.dishes.map((dish) => ({ ...dish, img: images[dish.id] })),
}));
export const ALL_DISHES = CATEGORIES.flatMap((c) => c.dishes);
export const findDish = (id: string) => ALL_DISHES.find((d) => d.id === id);
