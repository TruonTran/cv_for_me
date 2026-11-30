import { useState } from "react";
import { cv } from "../data/cv";
import { useLang } from "../i18n/useLang";
import { Section } from "../components/Section";

export function Contact() {
  const { t } = useLang();
  const [error, setError] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const email = String(f.get("email")).trim();
    const message = String(f.get("message")).trim();
    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email))
      return setError(true);
    setError(false);
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${cv.email}?subject=${encodeURIComponent("Portfolio contact: " + name)}&body=${encodeURIComponent(body)}`;
  }

  const input =
    "w-full rounded-lg border px-3 py-2 outline-none focus:border-black";

  return (
    <Section id="contact" title={t.nav.contact}>
      <form onSubmit={onSubmit} className="max-w-xl space-y-4">
        <input name="name" placeholder={t.contact.name} className={input} />
        <input
          name="email"
          type="email"
          placeholder={t.contact.email}
          className={input}
        />
        <textarea
          name="message"
          rows={5}
          placeholder={t.contact.message}
          className={input}
        />
        {error && <p className="text-sm text-red-600">{t.contact.required}</p>}
        <button className="rounded-xl bg-black px-6 py-2.5 text-white transition hover:bg-gray-800">
          {t.contact.send}
        </button>
      </form>
    </Section>
  );
}
