import { getClubById, type Club } from "@/data/clubs";
import { datedEvents, weeklyEvents } from "@/data/events";

export type WeekItem = {
  time: string | null;
  title: string;
  club: Club | null;
  href: string | null;
  special: boolean;
};

export type WeekDay = {
  /** YYYY-MM-DD, budapesti idő szerint. */
  date: string;
  weekday: number;
  items: WeekItem[];
};

const TZ = "Europe/Budapest";

/** A mai nap YYYY-MM-DD formában, budapesti idő szerint. */
function todayInBudapest(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
}

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function weekdayOf(date: string): number {
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  return day === 0 ? 7 : day;
}

function byTime(a: WeekItem, b: WeekItem): number {
  const t = (x: WeekItem) => {
    if (!x.time) return -1;
    const [h, m] = x.time.split(":").map(Number);
    return h * 60 + m;
  };
  return t(a) - t(b);
}

/** A következő 7 nap programjai a mai nappal kezdve. */
export function getNextSevenDays(locale: "hu" | "en", now = new Date()): WeekDay[] {
  const start = todayInBudapest(now);
  const clubHref = (id: string) => (locale === "en" ? `/en/club/${id}` : `/klub/${id}`);

  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i);
    const weekday = weekdayOf(date);

    const dated = datedEvents
      .filter((e) => e.date === date)
      .map<WeekItem>((e) => {
        const club = e.clubId ? getClubById(e.clubId) ?? null : null;
        const href = club ? clubHref(club.id) : (locale === "en" ? e.hrefEn ?? e.href : e.href) ?? null;
        return { time: e.time ?? null, title: locale === "en" ? e.titleEn : e.title, club, href, special: true };
      });
    const clubsWithDated = new Set(dated.map((d) => d.club?.id).filter(Boolean));

    const weekly = weeklyEvents
      .filter((e) => e.weekday === weekday && (!e.from || date >= e.from) && !clubsWithDated.has(e.clubId))
      .map<WeekItem>((e) => {
        const club = getClubById(e.clubId) ?? null;
        return {
          time: e.time,
          title: locale === "en" ? e.whatEn : e.what,
          club,
          href: club ? clubHref(club.id) : null,
          special: false,
        };
      });

    return { date, weekday, items: [...dated, ...weekly].sort(byTime) };
  });
}

/** Igaz, ha a 7 napos ablak az ünnepi időszakba esik, amikor a heti alkalmak elmaradhatnak. */
export function overlapsHolidays(days: WeekDay[]): boolean {
  return days.some((d) => {
    const md = d.date.slice(5);
    return md >= "12-22" || md <= "01-02";
  });
}

export function formatDay(date: string, locale: "hu" | "en"): string {
  const d = new Date(`${date}T12:00:00Z`);
  if (locale === "en") {
    return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(d);
  }
  const weekday = new Intl.DateTimeFormat("hu-HU", { timeZone: "UTC", weekday: "long" }).format(d);
  const monthDay = new Intl.DateTimeFormat("hu-HU", { timeZone: "UTC", month: "long", day: "numeric" }).format(d);
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}, ${monthDay}`;
}

/** "+01:00" vagy "+02:00": a budapesti UTC-eltolás az adott napon. */
function budapestOffset(date: string): string {
  const name = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "shortOffset" })
    .formatToParts(new Date(`${date}T12:00:00Z`))
    .find((p) => p.type === "timeZoneName")?.value;
  const h = Number(name?.replace("GMT", "") || 1);
  return `+0${h}:00`;
}

/** Event strukturált adat a 7 nap klubhoz kötött, időponttal rendelkező alkalmaira. */
export function weekEventsJsonLd(days: WeekDay[], siteUrl: string) {
  return days.flatMap((day) =>
    day.items
      .filter((item) => item.club && item.time)
      .map((item) => {
        const club = item.club!;
        const [h, m] = item.time!.split(":");
        return {
          "@context": "https://schema.org",
          "@type": "Event",
          name: `${item.title} (${club.name})`,
          description: `${item.title}. ${item.href?.startsWith("/en/") ? club.description_en : club.description}`,
          startDate: `${day.date}T${h.padStart(2, "0")}:${m}:00${budapestOffset(day.date)}`,
          // A befejezés pontos idejét nem ismerjük, ezért csak a napot adjuk meg.
          endDate: day.date,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          url: item.href ? `${siteUrl}${item.href}` : undefined,
          image: `${siteUrl}${club.image_url}`,
          location: {
            "@type": "Place",
            name: club.name,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Budapest",
              ...(club.district && { addressRegion: club.district }),
              addressCountry: "HU",
            },
          },
          organizer: { "@type": "Organization", name: club.name, url: club.website_url ?? club.instagram_url ?? undefined },
          // Közösségi alkalmaknál nincs fellépő: maga a klub tartja.
          performer: { "@type": "PerformingGroup", name: club.name },
          // Árat csak ott adunk meg, ahol ellenőriztük, hogy ingyenes.
          ...(club.cost === "free" && {
            offers: {
              "@type": "Offer",
              price: 0,
              priceCurrency: "HUF",
              availability: "https://schema.org/InStock",
              url: item.href ? `${siteUrl}${item.href}` : undefined,
            },
          }),
        };
      })
  );
}
