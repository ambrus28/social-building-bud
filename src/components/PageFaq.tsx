/** Egyszerű GYIK-blokk FAQPage strukturált adattal, olyan oldalakra, amelyeknek nincs saját GYIK-je. */
export default function PageFaq({
  title,
  items,
  className = "",
}: {
  title: string;
  items: { q: string; a: string }[];
  className?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section className={`border-t-2 border-ink/10 pt-8 ${className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 style={{ fontFamily: "var(--font-display)" }} className="mb-4 text-xl tracking-tight text-ink">
        {title}
      </h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.q}>
            <h3 className="font-semibold text-ink">{item.q}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
