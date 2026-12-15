import type { Metadata } from "next";
import Link from "next/link";
import PageFaq from "@/components/PageFaq";
import { getDistrictEn } from "@/lib/districtEn";
import { formatDay, getNextSevenDays, overlapsHolidays, weekEventsJsonLd } from "@/lib/thisWeek";

// The page counts the next 7 days from today, so it regenerates every hour.
export const revalidate = 3600;

const TITLE = "This week in Budapest: community events for the next 7 days";
const DESCRIPTION =
  "Day by day, what's on in Budapest communities next week: board games, running, folk dance, meditation, book clubs and social nights, with times and venues.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/en/this-week", languages: { hu: "/ezen-a-heten", en: "/en/this-week" } },
  openGraph: {
    images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/en/this-week" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function ThisWeekPageEn() {
  const days = getNextSevenDays("en");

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
        This week in Budapest
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-ink/70">
        Events from the communities on our list over the next 7 days. We collect the regular weekly meetups and the
        separately announced events from each club&apos;s own pages.
      </p>
      {overlapsHolidays(days) && (
        <p className="mt-4 rounded-xl bg-accent-soft/60 px-4 py-3 text-sm text-ink/75 ring-1 ring-inset ring-pin-blue/10">
          Some weekly events may not run over the holidays, so check the club&apos;s own page before you go.
        </p>
      )}

      <div className="mt-10 space-y-8">
        {days.map((day) => (
          <section key={day.date}>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="border-b-2 border-ink/10 pb-2 text-xl tracking-tight text-ink"
            >
              {formatDay(day.date, "en")}
            </h2>
            {day.items.length === 0 ? (
              <p className="mt-3 text-sm text-ink/70">No regular events on our list for this day.</p>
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
                        {item.club?.district ? ` · ${getDistrictEn(item.club.district)}` : null}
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
        title="Frequently asked questions"
        items={[
          {
            q: "What community events are on in Budapest this week?",
            a: "There's something regular almost every day: swing dancing on Monday, board games and group runs on Tuesday, a folk dance house and an English social night on Wednesday, a board game club and meditation on Thursday, a social night on Saturday and volunteering on Sunday. Exact times for each day are listed above.",
          },
          {
            q: "Are these events free?",
            a: "Many are free or you only pay for your drinks; a few are ticketed. Always check the details on the club's own page.",
          },
          {
            q: "Do I need to sign up in advance?",
            a: "For Meetup evenings it's worth RSVPing; for club nights and group runs you can usually just turn up. If you'd rather not go alone, our Find a buddy page can connect you with someone.",
          },
        ]}
      />

      <div className="mt-12 border-t-2 border-ink/10 pt-6 text-sm text-ink/70">
        <p>
          Missing an event, or has a time changed? Email sociallybud@gmail.com. Browse the full list on the{" "}
          <Link href="/en/clubs" className="font-medium text-pin-blue hover:underline">
            clubs page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
