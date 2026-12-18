import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { Sparkles, ShieldAlert, Plus, LoaderCircle, Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getDishRecommendations } from "@/lib/dish-recommendations.functions";
import { restrictionOptions, type FoodPreferences, type Suggestions } from "@/lib/dish-recommendations";
import { findDish } from "@/lib/menu-data";
import { usePrefs } from "@/lib/preferences";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { ingredientReferences, allergenAdviceUrl } from "@/lib/ingredient-references";

export function DishRecommendations() {
  const { lang } = usePrefs();
  const ar = lang === "ar";
  const [tastes, setTastes] = useState("");
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [restrictions, setRestrictions] = useState<FoodPreferences["restrictions"]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Suggestions | null>(null);
  const [error, setError] = useState("");
  const recommend = useServerFn(getDishRecommendations);
  const { add } = useCart();
  const change = () => { setResult(null); setError(""); };

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (loading) return;
    setLoading(true); setError(""); setResult(null);
    try {
      const response = await recommend({ data: { tastes, dietaryNotes, restrictions, lang } });
      if (response.error) {
        const message = response.error === "payment_required"
          ? (ar ? "رصيد خدمة الاقتراحات غير كافٍ حاليًا. يلزم أن يضيف صاحب الموقع رصيدًا لخدمة Lovable AI." : "Suggestions need more Lovable AI credits from the site owner.")
          : response.error === "rate_limited"
            ? (ar ? "الخدمة مشغولة حاليًا؛ حاول لاحقًا." : "The service is busy; please try later.")
            : (ar ? "تعذّر إكمال الاقتراحات الآن. تفضيلاتك ما زالت موجودة، ويمكنك المحاولة لاحقًا." : "Suggestions could not be completed. Your preferences are still here; try later.");
        setError(message);
      } else setResult(response.data);
    } catch {
      setError(ar ? "تعذّر الاتصال بخدمة الاقتراحات؛ حاول لاحقًا." : "Could not reach the suggestion service; try later.");
    } finally { setLoading(false); }
  }

  return (
    <section aria-labelledby="recommendation-title" className="border-y border-border py-7 sm:py-9 mb-8" dir={ar ? "rtl" : "ltr"}>
      <div className="flex items-center gap-3 mb-5">
        <Sparkles className="h-6 w-6 text-primary shrink-0" />
        <h2 id="recommendation-title" className="font-poster text-xl sm:text-2xl">{ar ? "على ذوقك" : "Picked for your taste"}</h2>
        <span className="text-xs text-muted-foreground">Lovable AI</span>
      </div>
      <form onSubmit={submit} className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label htmlFor="food-tastes" className="block text-sm font-medium mb-2">{ar ? "ما الأكلات والنكهات التي تحبها؟" : "Which foods and flavours do you enjoy?"}</label>
            <Textarea id="food-tastes" value={tastes} maxLength={500} disabled={loading} onChange={(e) => { setTastes(e.target.value); change(); }} placeholder={ar ? "مثلًا: أحب المشويات والليمون، وأفضّل وجبة خفيفة" : "For example: grilled dishes, lemon, and a light meal"} className="min-h-24 bg-muted/40" />
          </div>
          <div>
            <label htmlFor="food-dietary" className="block text-sm font-medium mb-2">{ar ? "حساسية أو مكونات تود تجنّبها" : "Allergies or ingredients to avoid"}</label>
            <Textarea id="food-dietary" value={dietaryNotes} maxLength={500} disabled={loading} onChange={(e) => { setDietaryNotes(e.target.value); change(); }} placeholder={ar ? "مثلًا: أتجنّب السمسم أو لا أحب البصل" : "For example: avoiding sesame or onions"} className="min-h-20 bg-muted/40" />
          </div>
        </div>
        <div className="space-y-5">
          <fieldset disabled={loading}>
            <legend className="text-sm font-medium mb-3">{ar ? "تفضيلات غذائية" : "Dietary preferences"}</legend>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {restrictionOptions.map((option) => (
                <label key={option.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={restrictions.includes(option.id)} onChange={(e) => { setRestrictions((current) => e.target.checked ? [...current, option.id] : current.filter((id) => id !== option.id)); change(); }} className="h-4 w-4 accent-primary shrink-0" />
                  {option[lang]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-1" />
            <p>{ar ? "المكونات مستندة إلى أوصاف القائمة ووصفات عامة، وليست قائمة حساسية معتمدة للمطعم. عند وجود حساسية، تأكد من المكونات واحتمال التلامس أثناء التحضير مع المطعم قبل الطلب." : "Ingredients use menu descriptions and general recipes, not a verified restaurant allergen list. For allergies, confirm ingredients and cross-contact with the restaurant before ordering."}</p>
          </div>
          <Button type="submit" size="lg" disabled={loading || !(tastes.trim() || dietaryNotes.trim() || restrictions.length)} className="w-full sm:w-auto">
            {loading ? <LoaderCircle className="motion-safe:animate-spin" /> : <Sparkles />}
            {loading ? (ar ? "نبحث عن أطباق تناسبك…" : "Finding dishes for you…") : (ar ? "اقترح أطباقًا لي" : "Suggest dishes for me")}
          </Button>
        </div>
      </form>
      <details className="mt-4 text-sm text-muted-foreground">
        <summary className="cursor-pointer">{ar ? "مصادر المكونات وحدود الاقتراحات" : "Ingredient sources and suggestion limits"}</summary>
        <p className="mt-3 leading-relaxed">{ar ? "لم نعثر على قائمة حساسية منشورة ومعتمدة لأنوار المدينة. المصادر التالية تصف وصفات عامة فقط؛ قد تختلف مكونات المطعم وطريقة التحضير." : "No published, verified Anwar Al Madina allergen list was found. These sources describe general recipes only; restaurant ingredients and preparation may differ."}</p>
        <ul className="mt-2 space-y-2">
          {ingredientReferences.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noopener noreferrer" className="underline text-primary">{reference.label[lang]}</a></li>)}
          <li><a href={allergenAdviceUrl} target="_blank" rel="noopener noreferrer" className="underline text-primary">{ar ? "إرشادات السؤال عن المكونات والتلامس أثناء التحضير" : "Guidance on checking ingredients and cross-contact"}</a></li>
        </ul>
      </details>
      <div aria-live="polite" aria-busy={loading}>
        {error && <p role="alert" className="mt-5 text-destructive text-sm leading-relaxed">{error}</p>}
        {result && (
          <div className="mt-7">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
              <h3 className="font-display text-lg">{ar ? "اختيارات لك" : "Your picks"}</h3>
              <Button asChild variant="outline" size="sm"><Link to="/cart"><ShoppingBag />{ar ? "سلة الطلبات" : "Your cart"}</Link></Button>
            </div>
            {!result.suggestions.length && <p className="text-muted-foreground text-sm py-3">{ar ? "لم نجد أطباقًا يمكن اقتراحها وفق هذه القيود. تواصل مع المطعم للتأكد من الخيارات المناسبة." : "No dishes could be suggested for these restrictions. Please check suitable options with the restaurant."}</p>}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {result.suggestions.map((suggestion) => {
                const dish = findDish(suggestion.dishId);
                if (!dish) return null;
                return <article key={dish.id} className="rounded-lg overflow-hidden border border-border bg-card">
                  <img src={dish.img} alt={dish.name} className="w-full aspect-[16/9] object-cover" loading="lazy" decoding="async" />
                  <div className="p-4">
                    <h4 className="font-display text-lg mb-2">{dish.name}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{suggestion.reason}</p>
                    <div className="flex items-center justify-between gap-3 flex-wrap border-t border-border pt-3">
                      <span className="font-bold text-primary">{dish.price} <span className="text-xs">{ar ? "ج.م" : "EGP"}</span></span>
                      <Button size="sm" aria-label={`${ar ? "أضف" : "Add"} ${dish.name}`} onClick={() => { add(dish.id); toast.success(ar ? `أُضيف ${dish.name} للسلة` : `${dish.name} added to cart`); }}><Plus />{ar ? "أضف للسلة" : "Add to cart"}</Button>
                    </div>
                  </div>
                </article>;
              })}
            </div>
            {result.note && <p className="mt-4 flex gap-2 text-sm text-muted-foreground leading-relaxed"><Check className="shrink-0 h-4 w-4 mt-1" />{result.note}</p>}
          </div>
        )}
      </div>
    </section>
  );
}