import { ExternalLink } from "lucide-react";
import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

export function Certificates() {
  const { tr, t } = useLang();
  return (
    <Section id="certificates" title={t.nav.certificates}>
      <div className="grid gap-6 md:grid-cols-2">
        {cv.certificates.map((c, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border shadow-sm">
            {c.image && (
              <a href={c.file || c.image} target="_blank" rel="noreferrer" className="block bg-gray-50">
                <img src={c.image} alt={tr(c.name)} loading="lazy" className="aspect-[4/3] w-full object-contain" />
              </a>
            )}
            <div className="space-y-1 p-5">
              <h3 className="font-semibold">{tr(c.name)}</h3>
              <p className="text-sm text-gray-500">{c.issuer} · {c.date}</p>
              {c.file && (
                <a
                  href={c.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 pt-2 text-sm underline underline-offset-4"
                >
                  <ExternalLink size={14} />
                  {t.certs.view}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}