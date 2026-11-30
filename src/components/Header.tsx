import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "../i18n/useLang";

const ids = [
  "about",
  "education",
  "experience",
  "skills",
  "projects",
  "certificates",
  "contact",
] as const;

export function Header() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-bold">
          Portfolio
        </a>

        <nav className="hidden gap-6 text-sm text-gray-600 md:flex">
          {ids.map((id) => (
            <a key={id} href={`#${id}`} className="hover:text-black">
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border p-0.5 text-xs">
            {(["vi", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 uppercase ${lang === l ? "bg-black text-white" : "text-gray-600"}`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-3 border-t px-6 py-4 text-sm md:hidden">
          {ids.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
