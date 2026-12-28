import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { ShoppingBag, Menu as MenuIcon, X, Sun, Moon, Languages } from "lucide-react";
import { useState } from "react";
import { usePrefs } from "@/lib/preferences";
import { ReadingSettings } from "@/components/site/ReadingSettings";
import logo from "@/assets/logo-arch.png";

type NavLink = {
  to: "/" | "/menu" | "/branches" | "/offers" | "/gallery" | "/reviews" | "/reservation" | "/about";
  key: string;
  exact?: boolean;
};
const links: NavLink[] = [
  { to: "/", key: "nav.home", exact: true },
  { to: "/menu", key: "nav.menu" },
  { to: "/offers", key: "nav.offers" },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/reviews", key: "nav.reviews" },
  { to: "/branches", key: "nav.branches" },
  { to: "/reservation", key: "nav.reservation" },
  { to: "/about", key: "nav.about" },
];

export function Nav() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const { t, theme, toggleTheme, lang, toggleLang } = usePrefs();

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 mt-3">
        <div className="glass-strong rounded-2xl px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-h-11 min-w-0 shrink">
            <img src={logo} alt="" width={1024} height={1024} decoding="async" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 object-contain" />
            <div className="leading-tight min-w-0">
              <div className="font-poster text-base sm:text-xl text-gold truncate">أنوار المدينة</div>
              <div className="hidden sm:block text-[10px] tracking-[0.35em] text-muted-foreground">MAGHAGHA · 1998</div>
            </div>
          </Link>

          <nav aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"} className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.exact ?? false }}
                activeProps={{ className: "text-[var(--gold)]" }}
                inactiveProps={{ className: "text-foreground/80 hover:text-[var(--gold)]" }}
                className="relative text-sm font-medium transition-colors"
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ReadingSettings />
            <button
              onClick={toggleLang}
              className="hidden sm:flex h-11 w-11 rounded-xl glass items-center justify-center hover:border-[var(--gold)]/60 transition text-xs font-bold"
              aria-label={lang === "ar" ? "التبديل إلى الإنجليزية" : "Switch to English"}
              title={lang === "ar" ? "English" : "العربية"}
            >
              <Languages className="h-4 w-4 text-[var(--gold)]" />
            </button>
            <button
              onClick={toggleTheme}
              className="hidden sm:flex h-11 w-11 rounded-xl glass items-center justify-center hover:border-[var(--gold)]/60 transition"
              aria-label={lang === "ar" ? (theme === "dark" ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي") : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode")}
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--gold)]" /> : <Moon className="h-4 w-4 text-[var(--gold)]" />}
            </button>
            <Link
              to="/cart"
              className="relative h-11 w-11 rounded-xl glass flex items-center justify-center hover:border-[var(--gold)]/60 transition"
              aria-label={t("nav.cart")}
            >
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 text-[var(--gold)]" />
              {count > 0 && (
                <span className="absolute -top-1 -left-1 h-5 min-w-5 px-1 rounded-full bg-gradient-gold text-[oklch(0.1_0.012_40)] text-[11px] font-bold flex items-center justify-center shadow-gold">
                  {count}
                </span>
              )}
            </Link>
            <Link
              to="/reservation"
              className="hidden md:inline-flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-gold text-[oklch(0.1_0.012_40)] font-bold text-sm shadow-gold hover:scale-[1.03] transition-transform"
            >
              {t("nav.order")}
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden h-11 w-11 rounded-xl glass flex items-center justify-center"
              aria-label="القائمة"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <MenuIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-2 glass-strong rounded-2xl p-3 flex flex-col"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.exact ?? false }}
                activeProps={{ className: "text-[var(--gold)] bg-[oklch(0.84_0.16_84/0.08)]" }}
                className="px-4 py-3 rounded-xl text-sm font-medium hover:bg-[oklch(0.84_0.16_84/0.06)] transition"
              >
                {t(l.key)}
              </Link>
            ))}
            <div className="grid grid-cols-3 gap-2 mt-2 pt-3 border-t border-[var(--gold)]/15 sm:hidden">
              <button onClick={toggleLang} aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"} className="glass rounded-xl min-h-11 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5">
                <Languages className="h-4 w-4 text-[var(--gold)]" /> {lang === "ar" ? "EN" : "ع"}
              </button>
              <button onClick={toggleTheme} aria-label={lang === "ar" ? (theme === "dark" ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي") : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode")} className="glass rounded-xl min-h-11 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5">
                {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--gold)]" /> : <Moon className="h-4 w-4 text-[var(--gold)]" />}
                {theme === "dark" ? "فاتح" : "داكن"}
              </button>
              <Link to="/reservation" onClick={() => setOpen(false)} className="bg-gradient-gold text-[oklch(0.1_0.012_40)] rounded-xl min-h-11 py-2.5 text-xs font-bold flex items-center justify-center">
                {t("nav.order")}
              </Link>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}