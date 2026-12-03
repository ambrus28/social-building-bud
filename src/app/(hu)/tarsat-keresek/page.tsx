import type { Metadata } from "next";
import BuddyPrivacy from "@/components/BuddyPrivacy";
import BuddySignupForm from "@/components/BuddySignupForm";

const TITLE = "Társat keresek: sportolnál vagy ismerkednél, de nincs kivel?";
const DESCRIPTION =
  "Iratkozz fel, és 4-6 fős kis csoportba osztunk olyanokkal, akik ugyanazt szeretnék csinálni Budapesten: futás, túra, társasjáték, nyelvcsere és más közösségi programok.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tarsat-keresek", languages: { hu: "/tarsat-keresek", en: "/en/find-a-buddy" } },
  openGraph: { images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/tarsat-keresek" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  "Kitöltöd az űrlapot: mit csinálnál szívesen, mikor érsz rá, milyen nyelven.",
  "Hetente egyszer kis, 4-6 fős csoportokat állítunk össze a hasonló érdeklődésű jelentkezőkből.",
  "Emailben küldünk egy közös időpontot egy meglévő klub nyilvános alkalmára, például egy keddi futóedzésre vagy egy társasjáték-estre.",
  "Ott találkoztok, és már nem egyedül mész be. A többi rajtatok múlik.",
];

export default function BuddyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 style={{ fontFamily: "var(--font-display)" }} className="text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        Társat keresek
      </h1>
      <p className="mt-3 text-lg text-ink/70">
        Sportolnál, túráznál vagy új embereket ismernél meg, de egyedül nem szívesen mész el? Iratkozz fel, és kis
        csoportba osztunk olyanokkal, akik ugyanezt keresik.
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
        Ez egy kísérleti program, ingyenes. A csoport tagjai csak a keresztnevedet és a közös időpontot kapják meg, a részleteket lent, az
        adatkezelési tájékoztatóban találod.
      </p>

      <div className="mt-8">
        <BuddySignupForm locale="hu" />
      </div>

      <BuddyPrivacy locale="hu" />
    </div>
  );
}
