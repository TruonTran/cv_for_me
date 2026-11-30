import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

export function Education() {
  const { tr, t } = useLang();
  return (
    <Section id="education" title={t.nav.education}>
      <div className="space-y-4">
        {cv.education.map((e, i) => (
          <div key={i} className="rounded-2xl border p-6 shadow-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="font-semibold">{tr(e.school)}</h3>
              <span className="text-sm text-gray-500">{e.period}</span>
            </div>
            <p className="text-gray-600">
              {tr(e.degree)} · {tr(e.major)}
              {e.gpa && ` · GPA ${e.gpa}`}
            </p>
            <p className="mt-2 text-sm text-gray-500">{tr(e.note)}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
