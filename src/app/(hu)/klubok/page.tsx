import type { Metadata } from "next";
import Link from "next/link";
import HomeContent from "@/components/HomeContent";
import { clubs, getCategories } from "@/data/clubs";
import { categoryHref } from "@/lib/slug";

const TITLE = `Klubok Budapesten: ${clubs.length} budapesti klub és közösség listája`;
const DESCRIPTION =
  "Budapesti klubok egy listán: futóklub, társasjáték klub, könyvklub, táncház, nyelvcsere, túra, meditáció és ismerkedős estek. Kategóriák szerint, időpontokkal, regisztráció nélkül.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/klubok", languages: { hu: "/klubok", en: "/en/clubs" } },
  openGraph: {
    images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/klubok" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default async function KlubokPage({
  searchParams,
}: {
  searchParams: Promise<{ kategoria?: string; q?: string }>;
}) {
  const { kategoria, q } = await searchParams;
  const categories = getCategories();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Budapesti közösségi klubok",
    itemListElement: clubs.map((club, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Organization",
        name: club.name,
        description: club.description,
        url: club.website_url ?? club.instagram_url ?? undefined,
        sameAs: [club.instagram_url, club.website_url].filter(Boolean),
      },
    })),
  };

  const faq = [
    {
      q: "Hogyan szűrhetek kategória szerint?",
      a: "Válassz egy kategóriát a legördülő listából, vagy kattints egy kategória-címkére bármelyik klubkártyán, és a lista azonnal leszűkül.",
    },
    {
      q: "Ingyenes csatlakozni egy klubhoz?",
      a: "Igen, minden itt listázott klubhoz ingyenesen csatlakozhatsz a saját Instagram- vagy weboldal-linkjükön keresztül, regisztráció nélkül.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1 style={{ fontFamily: "var(--font-display)" }} className="mb-6 text-3xl tracking-tight text-ink">
        Klubok Budapesten
      </h1>
      <p className="-mt-3 mb-6 max-w-2xl text-ink/75">
        {clubs.length} budapesti klub és közösség egy helyen, kategóriák szerint: sportklubok és futóklubok, társasjáték
        klubok, könyvklubok, táncházak, nyelvcsere-estek, túracsoportok és social club jellegű ismerkedős estek. Mindegyik
        nyitott új tagoknak, a csatlakozáshoz a klub saját oldalán találod a részleteket.
      </p>
      <HomeContent clubs={clubs} categories={categories} initialCategory={kategoria} initialSearch={q} />

      <div className="mt-16 border-t-2 border-ink/10 pt-8">
        <h2
          style={{ fontFamily: "var(--font-display)" }}
          className="mb-1 text-xl tracking-tight text-ink"
        >
          Böngészés kategória szerint
        </h2>
        <p className="mb-5 text-sm text-ink/70">
          Minden kategóriának saját oldala van, a hozzá tartozó összes budapesti
          közösséggel.
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              href={categoryHref(c)}
              className="rounded-full bg-paper px-3 py-1.5 text-sm text-ink/70 shadow-sm transition-colors hover:text-pin-blue"
            >
              {c}
              <span className="ml-1.5 text-ink/45">{clubs.filter((x) => x.category === c).length}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-16 max-w-2xl border-t-2 border-ink/10 pt-8">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="mb-4 text-xl tracking-tight text-ink">
          Gyakran ismételt kérdések
        </h2>
        <div className="space-y-4">
          {faq.map((item) => (
            <div key={item.q}>
              <h3 className="font-semibold text-ink">{item.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
