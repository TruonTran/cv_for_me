import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export function Projects() {
  const { tr, t } = useLang();
  const [active, setActive] = useState<number | null>(null);
  const p = active !== null ? cv.projects[active] : null;

  return (
    <Section id="projects" title={t.nav.projects}>
      <div className="grid gap-6 md:grid-cols-2">
        {cv.projects.map((x, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="overflow-hidden rounded-2xl border text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="aspect-video bg-gray-100">
              {x.thumbnail && <img src={x.thumbnail} alt={x.name} className="size-full object-cover" />}
            </div>
            <div className="space-y-2 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{x.name}</h3>
                <span className="text-xs text-gray-500">{tr(x.status)}</span>
              </div>
              <p className="line-clamp-2 text-sm text-gray-600">{tr(x.description)}</p>
              <div className="flex flex-wrap gap-2">
                {x.tech.map((k) => (
                  <span key={k} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs">{k}</span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {p && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-gray-600">{tr(p.description)}</p>
            <p className="text-sm">
              <b>{t.projects.role}:</b> {tr(p.role)}
            </p>
            <div>
              <b className="text-sm">{t.projects.features}</b>
              <ul className="list-disc pl-5 text-sm text-gray-600">
                {p.features.map((f, i) => (
                  <li key={i}>{tr(f)}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 rounded-xl border px-4 py-2 text-sm"
                >
                  <GithubIcon />
                  {t.projects.code}
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 rounded-xl bg-black px-4 py-2 text-sm text-white"
                >
                  <ExternalLink size={14} />
                  {t.projects.demo}
                </a>
              )}
              <button onClick={() => setActive(null)} className="ml-auto text-sm text-gray-500">
                {t.projects.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}