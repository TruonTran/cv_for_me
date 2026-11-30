import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

export function About() {
  const { tr, t } = useLang();
  return (
    <Section id="about" title={t.nav.about}>
      <p className="max-w-3xl text-gray-600">{tr(cv.about.text)}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border p-6 shadow-sm">
          <h3 className="mb-2 font-semibold">{t.about.objectives}</h3>
          <p className="text-gray-600">{tr(cv.about.objectives)}</p>
        </div>
        <div className="rounded-2xl border p-6 shadow-sm">
          <h3 className="mb-2 font-semibold">{t.about.strengths}</h3>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            {cv.about.strengths.map((s, i) => <li key={i}>{tr(s)}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}