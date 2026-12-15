import type { Metadata } from "next";
import Link from "next/link";
import PageFaq from "@/components/PageFaq";
import { formatDay, getNextSevenDays, overlapsHolidays, weekEventsJsonLd } from "@/lib/thisWeek";

// Az oldal a mai naptól számolja a következő 7 napot, ezért óránként újragenerálódik.
export const revalidate = 3600;

const TITLE = "Ezen a héten Budapesten: közösségi programok 7 napra";
const DESCRIPTION =
  "Napra bontva, mi lesz a következő héten a budapesti közösségekben: társasjáték, futás, táncház, meditáció, könyvklub és ismerkedős estek, időponttal és helyszínnel.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/ezen-a-heten", languages: { hu: "/ezen-a-heten", en: "/en/this-week" } },
  openGraph: {
    images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/ezen-a-heten" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function ThisWeekPage() {
  const days = getNextSevenDays("hu");

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(weekEventsJsonLd(days, "https://www.sociallybudapest.hu")) }}
      />
      <h1
        style={{ fontFamily: "var(--font-display)" }}
        className="text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
      >
        Ezen a héten Budapesten
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-ink/70">
        A listánkon szereplő közösségek alkalmai a következő 7 napban. A rendszeres heti programokat és a külön
        meghirdetett eseményeket a klubok saját oldalai alapján gyűjtjük.
      </p>
      {overlapsHolidays(days) && (
        <p className="mt-4 rounded-xl bg-accent-soft/60 px-4 py-3 text-sm text-ink/75 ring-1 ring-inset ring-pin-blue/10">
          Az ünnepek alatt a heti alkalmak egy része elmaradhat, indulás előtt nézd meg a klub saját oldalát.
        </p>
      )}

      <div className="mt-10 space-y-8">
        {days.map((day) => (
          <section key={day.date}>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="border-b-2 border-ink/10 pb-2 text-xl tracking-tight text-ink"
            >
              {formatDay(day.date, "hu")}
            </h2>
            {day.items.length === 0 ? (
              <p className="mt-3 text-sm text-ink/70">Erre a napra nincs rendszeres alkalom a listánkon.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {day.items.map((item, i) => (
                  <li
                    key={i}
                    className={`flex gap-4 rounded-xl p-3 ${item.special ? "bg-cta/10 ring-1 ring-inset ring-cta/20" : "bg-paper shadow-sm"}`}
                  >
                    <span className="w-12 shrink-0 text-sm font-semibold text-pin-blue">{item.time ?? ""}</span>
                    <div>
                      {item.href ? (
                        <Link href={item.href} className="-my-3 inline-block py-3 font-semibold text-ink hover:text-pin-blue">
                          {item.club?.name ?? item.title}
                        </Link>
                      ) : (
                        <span className="font-semibold text-ink">{item.club?.name ?? item.title}</span>
                      )}
                      <p className="text-sm text-ink/70">
                        {item.club ? item.title : null}
                        {item.club?.district ? ` · ${item.club.district}` : null}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <PageFaq
        className="mt-12"
        title="Gyakori kérdések"
        items={[
          {
            q: "Milyen közösségi programok vannak ezen a héten Budapesten?",
            a: "Szinte minden napra jut rendszeres alkalom: hétfőn swing táncest, kedden társasjáték-est és közösségi futás, szerdán táncház és angol nyelvű ismerkedős est, csütörtökön társasjáték-klub és meditáció, szombaton ismerkedős est, vasárnap önkéntes ételosztás. A pontos időpontokat napokra bontva fent találod.",
          },
          {
            q: "Ingyenesek ezek a programok?",
            a: "Sok közülük ingyenes vagy csak a fogyasztásodat fizeted, néhány alkalomra jegyet kell venni. A részleteket mindig a klub saját oldalán érdemes megnézni.",
          },
          {
            q: "Kell előre jelentkezni?",
            a: "A Meetupon meghirdetett estekre érdemes jelezni, hogy mész, a klubestekre és futásokra általában elég megjelenni. Ha egyedül nem mennél, a Társat keresek oldalon összekötünk valakivel.",
          },
        ]}
      />

      <div className="mt-12 border-t-2 border-ink/10 pt-6 text-sm text-ink/70">
        <p>
          Hiányzik egy alkalom, vagy változott az időpont? Írj a sociallybud@gmail.com címre. A teljes listát a{" "}
          <Link href="/klubok" className="font-medium text-pin-blue hover:underline">
            klubok oldalon
          </Link>{" "}
          böngészheted.
        </p>
      </div>
    </div>
  );
}
