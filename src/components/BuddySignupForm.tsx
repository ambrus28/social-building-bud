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
    activities: "Mit csinálnál szívesen?",
    days: "Mikor érsz rá?",
    lang: "Milyen nyelven?",
    langOpts: ["Magyarul", "Angolul", "Mindegy"],
    district: "Melyik környéken (kerület)?",
    districtPh: "Például XIII. kerület, vagy bárhol",
    note: "Pár szó magadról (nem kötelező)",
    notePh: "Kezdő futó vagyok, nemrég költöztem Budapestre...",
    consent:
      "Hozzájárulok, hogy a Budapesti Közösségek a megadott adataimat kizárólag arra használja, hogy csoportos programra hívjon. Bármikor kérhetem a törlésüket egy válaszlevéllel.",
    send: "Jelentkezés emailben",
    copy: "Inkább kimásolom",
    copied: "Kimásolva",
    subject: "Társat keresek",
    footer:
      "A gomb a levelezőprogramodat nyitja meg előre kitöltött üzenettel, így látod, mit küldesz. Az oldal semmit nem tárol, a jelentkezésed csak a levélben jut el hozzánk. Ha nincs levelezőprogramod, másold ki a szöveget, és küldd el ide:",
  },
  en: {
    name: "First name",
    namePh: "e.g. Anna",
    activities: "What would you like to do?",
    days: "When are you free?",
    lang: "Which language?",
    langOpts: ["Hungarian", "English", "Either"],
    district: "Which area (district)?",
    districtPh: "e.g. District XIII, or anywhere",
    note: "A few words about you (optional)",
    notePh: "Beginner runner, recently moved to Budapest...",
    consent:
      "I agree that Budapesti Közösségek may use the details I give only to invite me to a group meetup. I can ask for them to be deleted at any time by replying to the email.",
    send: "Sign up by email",
    copy: "Copy the text instead",
    copied: "Copied",
    subject: "Find a buddy",
    footer:
      "The button opens your email app with a pre-filled message, so you see what you send. The site stores nothing; your sign-up only reaches us in the email. If you don't have an email app, copy the text and send it to:",
  },
};

export default function BuddySignupForm({ locale }: { locale: "hu" | "en" }) {
  const t = T[locale];
  const [name, setName] = useState("");
  const [acts, setActs] = useState<string[]>([]);
  const [days, setDays] = useState<string[]>([]);
  const [lang, setLang] = useState(t.langOpts[2]);
  const [district, setDistrict] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const ready = name.trim() !== "" && acts.length > 0 && consent;
  const body = [
    `${t.name}: ${name}`,
    `${t.activities} ${acts.join(", ")}`,
    `${t.days} ${days.join(", ") || "-"}`,
    `${t.lang} ${lang}`,
    `${t.district} ${district || "-"}`,
    "",
    note || "",
    "",
    t.consent,
  ].join("\n");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${t.subject}: ${name}`)}&body=${encodeURIComponent(body)}`;

  function track() {
    window.gtag?.("event", "buddy_signup_submit", { activities: acts.join(","), locale });
  }

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(`${t.subject}: ${name}\n\n${body}`);
      setCopied(true);
      track();
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-ink/15 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/35 focus:border-pin-blue";
  const chip = (on: boolean) =>
    `min-h-11 rounded-full border px-3 py-2 text-sm transition-colors ${
      on ? "border-pin-blue bg-pin-blue text-paper" : "border-ink/15 bg-paper text-ink/80 hover:border-pin-blue"
    }`;

  return (
    <div className="rounded-2xl bg-paper p-5 shadow-sm sm:p-6">
      <div className="space-y-5">
        <div>
          <label htmlFor="buddy-name" className="mb-1 block text-sm font-medium text-ink">
            {t.name} <span className="text-cta">*</span>
          </label>
          <input id="buddy-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} className={inputClass} />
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
            {t.consent} <span className="text-cta">*</span>
          </span>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={ready ? mailto : undefined}
          aria-disabled={!ready}
          onClick={ready ? track : undefined}
          className={
            ready
              ? "inline-flex min-h-11 items-center rounded-full border-2 border-cta bg-cta px-5 py-2.5 text-sm font-bold text-paper transition-colors hover:border-cta-hover hover:bg-cta-hover"
              : "pointer-events-none inline-flex min-h-11 items-center rounded-full border-2 border-ink/15 bg-ink/5 px-5 py-2.5 text-sm font-bold text-ink/35"
          }
        >
          {t.send}
        </a>
        <button type="button" onClick={copyAll} disabled={!ready} className="min-h-11 text-sm font-medium text-pin-blue underline disabled:text-ink/30 disabled:no-underline">
          {copied ? t.copied : t.copy}
        </button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink/70">
        {t.footer}{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-pin-blue underline">
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
