import { useEffect, useState, type ReactNode } from "react";
import { LangCtx, ui, type Lang } from "./context";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "vi");

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangCtx.Provider value={{ lang, setLang, tr: (v) => v[lang] || v.vi, t: ui[lang] }}>
      {children}
    </LangCtx.Provider>
  );
}