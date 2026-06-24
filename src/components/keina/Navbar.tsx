import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Globe, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { useSettings } from "./settings-context";

export function Navbar() {
  const { t, theme, toggleTheme, lang, setLang } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const nav = [
    { label: t("nav.home"), href: "#hero" },
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.portfolio"), href: "#portfolio" },
    { label: t("nav.testimonials"), href: "#testimonials" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-white border-b border-black/10 shadow-sm ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-gray-700 hover:text-primary transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold uppercase hover:text-primary hover:bg-gray-200 transition-colors"
            aria-label="Change language"
          >
            <Globe size={14} /> {lang}
          </button>
          <button
            onClick={toggleTheme}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:text-primary hover:bg-gray-200 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-primary text-white text-sm font-medium shadow-glow-lg hover:scale-105 transition-transform"
          >
            {t("nav.quote")}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="lg:hidden relative h-10 w-10 inline-flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:text-primary hover:bg-gray-200 transition-colors active:scale-95"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 right-0 h-0.5 bg-current rounded-full transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-current rounded-full transition-all duration-200 ${
                  open ? "opacity-0 scale-x-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-0.5 bg-current rounded-full transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`lg:hidden fixed inset-0 top-16 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-menu"
          className={`relative bg-white border-b border-black/10 shadow-card transition-all duration-300 ease-out ${
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <div className="px-6 py-6 flex flex-col gap-1">
            {nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                className={`py-3 px-3 rounded-lg text-base font-medium text-gray-800 hover:text-primary hover:bg-primary/5 transition-all duration-300 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                }`}
              >
                {item.label}
              </a>
            ))}

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold uppercase"
              >
                <Globe size={14} /> {lang === "fr" ? "EN" : "FR"}
              </button>
              <button
                onClick={toggleTheme}
                className="h-11 w-11 inline-flex items-center justify-center rounded-full bg-gray-100 text-gray-700"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-primary text-white text-sm font-semibold shadow-glow-lg active:scale-[0.98] transition-transform"
            >
              {t("nav.quote")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
