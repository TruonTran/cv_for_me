import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

export function Experience() {
  const { tr, t } = useLang();
  return (
    <Section id="experience" title={t.nav.experience}>
      <div className="space-y-4">
        {cv.experience.map((x, i) => (
          <div key={i} className="rounded-2xl border p-6 shadow-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="font-semibold">
                {tr(x.position)} · {x.company}
              </h3>
              <span className="text-sm text-gray-500">{x.period}</span>
            </div>
            <p className="mt-2 text-gray-600">{tr(x.description)}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {x.tech.map((k) => (
                <span
                  key={k}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
