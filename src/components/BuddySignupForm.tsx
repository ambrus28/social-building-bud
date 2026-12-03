"use client";

import { useState } from "react";

const CONTACT_EMAIL = "sociallybud@gmail.com";

const ACTIVITIES = {
  hu: ["Futás", "Túra", "Társasjáték", "Nyelvcsere", "Könyvklub", "Tánc", "Jóga vagy meditáció", "Csapatsport", "Önkéntesség", "Bármi, csak legyen társaság"],
  en: ["Running", "Hiking", "Board games", "Language exchange", "Book club", "Dance", "Yoga or meditation", "Team sports", "Volunteering", "Anything, I just want company"],
};
const DAYS = {
  hu: ["Hétköznap este", "Hétköznap napközben", "Hétvégén"],
  en: ["Weekday evenings", "Weekday daytime", "Weekends"],
};

const T = {
  hu: {
    name: "Keresztnév",
    namePh: "Például Anna",
    email: "Email-cím",
    emailPh: "ide írunk, ha találtunk valakit",
    activities: "Mit csinálnál szívesen?",
    days: "Mikor érsz rá?",
    lang: "Milyen nyelven?",
    langOpts: ["Magyarul", "Angolul", "Mindegy"],
    district: "Melyik környéken (kerület)?",
    districtPh: "Például XIII. kerület, vagy bárhol",
    note: "Pár szó magadról (nem kötelező)",
    notePh: "Kezdő futó vagyok, nemrég költöztem Budapestre...",
    consent: "Elolvastam az adatkezelési tájékoztatót, és hozzájárulok, hogy a megadott adataimat az összekötéshez kezeljétek, és egy általam elfogadott párosítás esetén a keresztnevemet és email-címemet átadjátok a másik félnek.",
    privacyLink: "Adatkezelési tájékoztató",
    send: "Jelentkezem",
    sending: "Küldés...",
    thanks: "Köszönjük, megkaptuk a jelentkezésed! Ha találunk valakit, aki hasonlót keres, emailben jelentkezünk.",
    error: "Most nem sikerült elküldeni. Kérjük, próbáld újra, vagy jelentkezz emailben:",
    mailFallback: "Jelentkezés emailben",
    subject: "Társat keresek",
  },
  en: {
    name: "First name",
    namePh: "e.g. Anna",
    email: "Email",
    emailPh: "we'll write here when we find a match",
    activities: "What would you like to do?",
    days: "When are you free?",
    lang: "Which language?",
    langOpts: ["Hungarian", "English", "Either"],
    district: "Which area (district)?",
    districtPh: "e.g. District XIII, or anywhere",
    note: "A few words about you (optional)",
    notePh: "Beginner runner, recently moved to Budapest...",
    consent: "I have read the privacy notice and agree that my details are used to find me a match, and that my first name and email are shared with the other person once I accept a match.",
    privacyLink: "Privacy notice",
    send: "Sign me up",
    sending: "Sending...",
    thanks: "Thanks, we've got your sign-up! When we find someone looking for something similar, we'll email you.",
    error: "We couldn't send it right now. Please try again, or sign up by email:",
    mailFallback: "Sign up by email",
    subject: "Find a buddy",
  },
};

type Status = "idle" | "sending" | "done" | "error";

export default function BuddySignupForm({ locale }: { locale: "hu" | "en" }) {
  const t = T[locale];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [acts, setActs] = useState<string[]>([]);
  const [days, setDays] = useState<string[]>([]);
  const [lang, setLang] = useState(t.langOpts[2]);
  const [district, setDistrict] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const ready = name.trim() !== "" && emailOk && acts.length > 0 && consent && status !== "sending";

  const mailBody = [
    `${t.name}: ${name}`,
    `${t.email}: ${email}`,
    `${t.activities} ${acts.join(", ")}`,
    `${t.days} ${days.join(", ") || "-"}`,
    `${t.lang} ${lang}`,
    `${t.district} ${district || "-"}`,
    "",
    note,
  ].join("\n");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${t.subject}: ${name}`)}&body=${encodeURIComponent(mailBody)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/buddy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, activities: acts, days, lang, district, note, locale, consent, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      window.gtag?.("event", "buddy_signup_submit", { activities: acts.join(","), locale });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl bg-paper p-6 text-ink shadow-sm">
        <p className="font-semibold">{t.thanks}</p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-ink/15 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/35 focus:border-pin-blue";
  const chip = (on: boolean) =>
    `min-h-11 rounded-full border px-3 py-2 text-sm transition-colors ${
      on ? "border-pin-blue bg-pin-blue text-paper" : "border-ink/15 bg-paper text-ink/80 hover:border-pin-blue"
    }`;

  return (
    <form onSubmit={submit} className="rounded-2xl bg-paper p-5 shadow-sm sm:p-6" noValidate>
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="buddy-name" className="mb-1 block text-sm font-medium text-ink">
              {t.name} <span className="text-cta">*</span>
            </label>
            <input id="buddy-name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} className={inputClass} />
          </div>
          <div>
            <label htmlFor="buddy-email" className="mb-1 block text-sm font-medium text-ink">
              {t.email} <span className="text-cta">*</span>
            </label>
            <input id="buddy-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPh} className={inputClass} />
          </div>
        </div>

        {/* Botcsapda: látogatók nem látják, a botok kitöltik. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="buddy-website">Website</label>
          <input id="buddy-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">
            {t.activities} <span className="text-cta">*</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {ACTIVITIES[locale].map((a) => (
              <button key={a} type="button" aria-pressed={acts.includes(a)} onClick={() => toggle(acts, setActs, a)} className={chip(acts.includes(a))}>
                {a}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">{t.days}</legend>
          <div className="flex flex-wrap gap-2">
            {DAYS[locale].map((d) => (
              <button key={d} type="button" aria-pressed={days.includes(d)} onClick={() => toggle(days, setDays, d)} className={chip(days.includes(d))}>
                {d}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="buddy-lang" className="mb-1 block text-sm font-medium text-ink">
              {t.lang}
            </label>
            <select id="buddy-lang" value={lang} onChange={(e) => setLang(e.target.value)} className={inputClass}>
              {t.langOpts.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="buddy-district" className="mb-1 block text-sm font-medium text-ink">
              {t.district}
            </label>
            <input id="buddy-district" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder={t.districtPh} className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="buddy-note" className="mb-1 block text-sm font-medium text-ink">
            {t.note}
          </label>
          <textarea id="buddy-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.notePh} className={inputClass} />
        </div>

        <label className="flex items-start gap-3 text-sm text-ink/80">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0" />
          <span>
            {t.consent}{" "}
            <a href="#adatkezeles" className="font-medium text-pin-blue underline">
              {t.privacyLink}
            </a>{" "}
            <span className="text-cta">*</span>
          </span>
        </label>
      </div>

      <div className="mt-5">
        <button
          type="submit"
          disabled={!ready}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-cta bg-cta px-5 py-2.5 text-sm font-bold text-paper transition-colors hover:border-cta-hover hover:bg-cta-hover disabled:border-ink/15 disabled:bg-ink/5 disabled:text-ink/35"
        >
          {status === "sending" ? t.sending : t.send}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-ink/80">
          {t.error}{" "}
          <a href={mailto} className="font-medium text-pin-blue underline">
            {t.mailFallback}
          </a>
        </p>
      )}
    </form>
  );
}
