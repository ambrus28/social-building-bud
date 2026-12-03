/** Adatkezelési tájékoztató a "Társat keresek" kísérleti programhoz. */
const CONTACT_EMAIL = "sociallybud@gmail.com";

const TEXT = {
  hu: {
    title: "Adatkezelési tájékoztató",
    rows: [
      ["Ki kezeli az adataidat?", `A sociallybudapest.hu (Budapesti Közösségek) üzemeltetője. Elérhetőség: ${CONTACT_EMAIL}.`],
      ["Milyen adatokat?", "Keresztnév, email-cím, az érdeklődési köröd, mikor érsz rá, a választott nyelv, a környék és a megjegyzésed, ha írsz ilyet, valamint a jelentkezés időpontja."],
      ["Mire használjuk?", "Kizárólag arra, hogy hasonló érdeklődésű jelentkezővel összekössünk, és emailben bemutassunk egymásnak. Hírlevelet vagy reklámot nem küldünk, és az adataidat nem adjuk el."],
      ["Jogalap", "A hozzájárulásod (GDPR 6. cikk (1) bekezdés a) pont), amelyet bármikor visszavonhatsz."],
      ["Ki látja az adataidat?", "Csak az üzemeltető. Ha javasolunk neked valakit, először csak a keresztnevét és az érdeklődési körét mutatjuk meg, és fordítva. A keresztnevedet és az email-címedet csak akkor adjuk át neki, ha mindketten igent mondtatok. Az adatokat egy privát Google-táblázatban tároljuk (adatfeldolgozó: Google), az oldalt a Vercel szolgáltatja. Ezek a szolgáltatók az EU-n kívül is tárolhatnak adatot, az EU által elfogadott szerződési garanciák mellett."],
      ["Meddig tároljuk?", "A kísérleti program végéig, de legfeljebb 12 hónapig, vagy addig, amíg nem kéred a törlést."],
      ["Jogaid", `Kérheted az adataid megismerését, helyesbítését, törlését, a kezelés korlátozását, és visszavonhatod a hozzájárulásod: írj a ${CONTACT_EMAIL} címre, 30 napon belül teljesítjük. Panasszal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH, naih.hu) fordulhatsz.`],
    ],
  },
  en: {
    title: "Privacy notice",
    rows: [
      ["Who handles your data?", `The operator of sociallybudapest.hu (Budapesti Közösségek). Contact: ${CONTACT_EMAIL}.`],
      ["What data?", "First name, email, your interests, when you're free, preferred language, area and any note you write, plus the time of sign-up."],
      ["What for?", "Only to connect you with someone who has similar interests and introduce you to each other by email. We send no newsletter or ads, and we never sell your data."],
      ["Legal basis", "Your consent (GDPR Article 6(1)(a)), which you can withdraw at any time."],
      ["Who sees it?", "Only the operator. If we suggest a match, we first share only first names and interests with each of you. We pass on your first name and email only once you have both said yes. Data is stored in a private Google Sheet (processor: Google), and the site is hosted by Vercel. These providers may store data outside the EU, under EU-approved contractual safeguards."],
      ["How long?", "Until the end of the pilot, for at most 12 months, or until you ask us to delete it."],
      ["Your rights", `You can ask to access, correct or delete your data, restrict its use, or withdraw consent: email ${CONTACT_EMAIL} and we'll act within 30 days. You can also complain to the Hungarian data protection authority (NAIH, naih.hu).`],
    ],
  },
};

export default function BuddyPrivacy({ locale }: { locale: "hu" | "en" }) {
  const t = TEXT[locale];
  return (
    <section id="adatkezeles" className="mt-12 scroll-mt-24 border-t-2 border-ink/10 pt-8">
      <h2 style={{ fontFamily: "var(--font-display)" }} className="text-xl tracking-tight text-ink">
        {t.title}
      </h2>
      <dl className="mt-4 space-y-3 text-sm leading-relaxed text-ink/75">
        {t.rows.map(([k, v]) => (
          <div key={k}>
            <dt className="font-semibold text-ink">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
