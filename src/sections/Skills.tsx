import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

export function Skills() {
  const { tr, t } = useLang();
  return (
    <Section id="skills" title={t.nav.skills}>
      <div className="grid gap-6 md:grid-cols-2">
        {cv.skills.map((g, i) => (
          <div key={i} className="rounded-2xl border p-6 shadow-sm">
            <h3 className="mb-3 font-semibold">{tr(g.category)}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-gray-100 px-3 py-1 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
