import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Lang } from "./i18n";

export type Mode = "dark" | "light";
export type Accent = "violet" | "blue" | "green" | "pink" | "orange" | "teal";
export const ACCENTS: Accent[] = ["violet", "blue", "green", "pink", "orange", "teal"];
export const FONT_SCALES = [0.9, 1, 1.12, 1.25];

type Settings = {
  lang: Lang; setLang: (l: Lang) => void;
  mode: Mode; setMode: (m: Mode) => void;
  accent: Accent; setAccent: (a: Accent) => void;
  scale: number; setScale: (n: number) => void;
  t: (typeof dict)["pt"];
};

const Ctx = createContext<Settings | null>(null);
const KEY = "remotesync-settings";

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const [mode, setMode] = useState<Mode>("dark");
  const [accent, setAccent] = useState<Accent>("violet");
  const [scale, setScale] = useState(1);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s: { lang?: Lang; mode?: Mode; accent?: Accent; scale?: number } = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (s.lang) setLang(s.lang);
      if (s.mode) setMode(s.mode);
      if (s.accent) setAccent(s.accent);
      if (s.scale) setScale(s.scale);
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    const h = document.documentElement;
    h.classList.toggle("light", mode === "light");
    h.classList.toggle("dark", mode === "dark");
    h.dataset["accent"] = accent;
    h.style.setProperty("--font-scale", String(scale));
    h.lang = lang === "pt" ? "pt-BR" : lang;
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ lang, mode, accent, scale }));
  }, [lang, mode, accent, scale, loaded]);

  return (
    <Ctx.Provider value={{ lang, setLang, mode, setMode, accent, setAccent, scale, setScale, t: dict[lang] }}>
      {children}
    </Ctx.Provider>
  );
}

export function useSettings() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSettings outside provider");
  return c;
}
