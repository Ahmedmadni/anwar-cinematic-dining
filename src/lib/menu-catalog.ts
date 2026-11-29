export type MenuDish = { id: string; name: string; desc: string; price: number; tag?: string };
export type MenuCategory = { id: string; label: string; tagline: string; dishes: MenuDish[] };

export const MENU_CATALOG: MenuCategory[] = [
  {
    id: "grills",
    label: "المشويات على الفحم",
    tagline: "نار هادئة · توابل بلدي · لحوم طازجة",
    dishes: [
      { id: "g1", name: "مشاوي مشكلة فاخرة", desc: "كباب لحم بلدي · كفتة · ريش · فراخ مشوية", price: 480, tag: "الأكثر طلباً" },
      { id: "g2", name: "كباب حلة بلدي", desc: "لحم بقري مفروم بالتوابل المصرية الأصلية", price: 285 },
      { id: "g3", name: "ريش ضأن مشوية", desc: "ريش ضأن صغير متبلة بزيت الزيتون والروزماري", price: 395, tag: "موصى به" },
      { id: "g4", name: "فراخ مشوية بالليمون", desc: "نصف فرخة بلدي متبلة بالليمون والثوم", price: 175 },
    ],
  },
  {
    id: "tagines",
    label: "الطواجن البلدي",
    tagline: "تطبخ على نار هادئة في الفخار",
    dishes: [
      { id: "t1", name: "طاجن بامية باللحمة", desc: "بامية بلدي مع لحم ضأن في صلصة الطماطم", price: 185, tag: "بيتي" },
      { id: "t2", name: "طاجن لسان عصفور", desc: "لسان عصفور بشوربة فراخ غنية", price: 145 },
      { id: "t3", name: "طاجن فراخ بالفريك", desc: "فراخ بلدي مع فريك على البخار", price: 195 },
      { id: "t4", name: "طاجن خضار بالموزة", desc: "موزة ضأن مع خضار موسم في الفخار", price: 220 },
    ],
  },
  {
    id: "koshary",
    label: "الكشري والمأكولات الشعبية",
    tagline: "وصفات الجدّات بنكهة المدينة",
    dishes: [
      { id: "k1", name: "كشري المدينة", desc: "أرز · مكرونة · عدس · حمص · بصل مقرمش", price: 65, tag: "تقليدي" },
      { id: "k2", name: "كشري بالكبدة", desc: "كشري المدينة مع كبدة إسكندراني حارة", price: 110 },
      { id: "k3", name: "ملوخية بالأرانب", desc: "ملوخية ناعمة مع أرانب مشوية وأرز معمر", price: 230 },
      { id: "k4", name: "فول وطعمية صعيدي", desc: "فول مدمس بزيت الكتان · طعمية بلدي", price: 55 },
    ],
  },
  {
    id: "desserts",
    label: "الحلويات والمشروبات",
    tagline: "لمسة شرقية تختم التجربة",
    dishes: [
      { id: "d1", name: "أم علي بالمكسرات", desc: "ساخنة بفستق ولوز وقشطة طازجة", price: 95, tag: "حلو" },
      { id: "d2", name: "أرز بلبن صعيدي", desc: "أرز بلبن بقرفة وقشطة بلدي", price: 65 },
      { id: "d3", name: "كنافة بالمانجو", desc: "كنافة ناعمة بقشطة ومانجو صعيدي", price: 110 },
      { id: "d4", name: "كرك المدينة", desc: "شاي كرك بالهيل والزعفران", price: 35 },
    ],
  },
];

export const MENU_DISHES = MENU_CATALOG.flatMap((category) => category.dishes);
