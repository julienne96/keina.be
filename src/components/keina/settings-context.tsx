import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Lang, type TranslationKey } from "@/data/i18n";

type Theme = "dark" | "light";

type SettingsCtx = {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: TranslationKey) => string;
};

const Ctx = createContext<SettingsCtx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [lang, setLangState] = useState<Lang>("fr");

  // Initialize from localStorage on mount (client only)
  useEffect(() => {
    const t = (localStorage.getItem("kg-theme") as Theme | null) ?? "dark";
    const l = (localStorage.getItem("kg-lang") as Lang | null) ?? "fr";
    setTheme(t);
    setLangState(l);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    localStorage.setItem("kg-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("kg-lang", lang);
  }, [lang]);

  const t = (k: TranslationKey) => translations[lang][k] ?? translations.fr[k] ?? k;

  return (
    <Ctx.Provider
      value={{
        theme,
        toggleTheme: () => setTheme((p) => (p === "dark" ? "light" : "dark")),
        lang,
        setLang: setLangState,
        t,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
