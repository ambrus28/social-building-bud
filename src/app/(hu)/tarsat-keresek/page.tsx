import type { Metadata } from "next";
import BuddyPrivacy from "@/components/BuddyPrivacy";
import BuddySignupForm from "@/components/BuddySignupForm";

const TITLE = "Társat keresek: programtárs és barát Budapesten";
const DESCRIPTION =
  "Nem klubba mennél, hanem egy társat keresel futáshoz, túrához, társasjátékhoz vagy egyszerűen barátnak? Iratkozz fel, és összekötünk valakivel, aki ugyanezt keresi Budapesten.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tarsat-keresek", languages: { hu: "/tarsat-keresek", en: "/en/find-a-buddy" } },
  openGraph: { images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/tarsat-keresek" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  "Kitöltöd az űrlapot: programtársat vagy barátot keresel, mit csinálnál szívesen, mikor érsz rá, milyen nyelven.",
  "Kézzel átnézzük a jelentkezéseket, és megkeressük, ki keres hasonlót, hasonló időpontban és környéken.",
  "Ha találunk valakit, mindkettőtöknek írunk egy rövid bemutatkozó emailt, és csak akkor adjuk meg egymás elérhetőségét, ha mindketten igent mondtatok.",
  "Onnan ti beszélitek meg, hova mentek. Az első találkozót javasoljuk nyilvános helyen tartani.",
];

export default function BuddyPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
        <div>
      <h1 style={{ fontFamily: "var(--font-display)" }} className="text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        Társat keresek
      </h1>
      <p className="mt-3 text-lg text-ink/70">
        Nem egy klubba mennél, hanem egy társat keresel? Valakit, akivel elmész futni, túrázni, kiállításra, vagy
        egyszerűen barátot, akivel hasonló dolgokat szerettek? Iratkozz fel, és összekötünk valakivel, aki ugyanezt keresi.
      </p>

      <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-10 text-xl tracking-tight text-ink">
        Hogyan működik?
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink/80 marker:font-semibold marker:text-cta">
        {STEPS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-ink/70">
        Ez egy ingyenes kísérleti program, nem társkereső. Az elérhetőségedet csak akkor adjuk tovább, ha egy javasolt
        párosításra igent mondasz. A részleteket lent, az adatkezelési tájékoztatóban találod.
      </p>

        </div>

        <div className="lg:sticky lg:top-6">
          <BuddySignupForm locale="hu" />
        </div>
      </div>

      <div className="max-w-3xl">
        <BuddyPrivacy locale="hu" />
      </div>
    </div>
  );
}
