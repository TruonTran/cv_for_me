import { Download, Mail, MapPin } from "lucide-react";
import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";

export function Hero() {
  const { tr, t } = useLang();
  return (
    <section id="top" className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-24 md:flex-row">
      <img src={cv.avatar} alt={cv.name} className="size-40 rounded-full bg-gray-100 object-cover shadow-md" />
      <div className="space-y-4 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight">{cv.name}</h1>
        <p className="text-lg text-gray-600">{tr(cv.title)}</p>
        <p className="max-w-xl text-gray-500">{tr(cv.intro)}</p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 md:justify-start">
          <span className="flex items-center gap-1"><MapPin size={14} />{tr(cv.location)}</span>
          <span className="flex items-center gap-1"><Mail size={14} />{cv.email}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2 md:justify-start">
          <a href="#about" className="rounded-xl bg-black px-5 py-2.5 text-white transition hover:bg-gray-800">{t.hero.viewCv}</a>
          <a href={cv.cvFile} download className="flex items-center gap-2 rounded-xl border px-5 py-2.5 transition hover:bg-gray-50">
            <Download size={16} />{t.hero.download}
          </a>
          <a href="#contact" className="rounded-xl border px-5 py-2.5 transition hover:bg-gray-50">{t.hero.contact}</a>
        </div>
        <div className="flex justify-center gap-4 text-sm md:justify-start">
          {cv.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="text-gray-500 underline-offset-4 hover:underline">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}