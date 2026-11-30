import { ArrowUp } from "lucide-react";
import { cv } from "../data/cv";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-gray-500">
        <span>
          © {new Date().getFullYear()} {cv.name}
        </span>
        <div className="flex gap-4">
          {cv.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="hover:text-black"
            >
              {s.label}
            </a>
          ))}
        </div>
        <a href="#top" className="flex items-center gap-1 hover:text-black">
          <ArrowUp size={14} />
          Top
        </a>
      </div>
    </footer>
  );
}
