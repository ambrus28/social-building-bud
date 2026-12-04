import Link from "next/link";
import { getClubById } from "@/data/clubs";
import { datedEvents, weeklyEvents } from "@/data/events";

const DAY_HU = ["", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];
const DAY_EN = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const minutes = (t?: string) => {
  if (!t) return -1;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** A kategória klubjainak heti alkalmai és a következő 30 nap dátumos eseményei. */
export default function CategorySchedule({ category, locale }: { category: string; locale: "hu" | "en" }) {
  const hu = locale === "hu";
  const clubHref = (id: string) => (hu ? `/klub/${id}` : `/en/club/${id}`);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date());
  const in30 = new Date(`${today}T12:00:00Z`);
  in30.setUTCDate(in30.getUTCDate() + 30);
  const until = in30.toISOString().slice(0, 10);

  const weekly = weeklyEvents
    .filter((e) => getClubById(e.clubId)?.category === category && (!e.from || e.from <= until))
    .sort((a, b) => a.weekday - b.weekday || minutes(a.time) - minutes(b.time));
  const dated = datedEvents
    .filter((e) => e.clubId && getClubById(e.clubId)?.category === category && e.date >= today && e.date <= until)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (weekly.length === 0 && dated.length === 0) return null;

  const fmt = (d: string) =>
    new Intl.DateTimeFormat(hu ? "hu-HU" : "en-GB", { timeZone: "UTC", month: "long", day: "numeric" }).format(
      new Date(`${d}T12:00:00Z`),
    );

  return (
    <section className="mt-10">
      <h2 style={{ fontFamily: "var(--font-display)" }} className="text-xl tracking-tight text-ink">
        {hu ? "Heti időpontok" : "Weekly schedule"}
      </h2>
      {weekly.length > 0 && (
        <div className="mt-4 overflow-x-auto rounded-xl ring-1 ring-inset ring-pin-blue/10">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="bg-accent-soft/80 text-left text-xs text-ink">
                <th className="px-4 py-3">{hu ? "Nap" : "Day"}</th>
                <th className="px-4 py-3">{hu ? "Időpont" : "Time"}</th>
                <th className="px-4 py-3">{hu ? "Közösség" : "Community"}</th>
                <th className="px-4 py-3">{hu ? "Mi történik" : "What happens"}</th>
              </tr>
            </thead>
            <tbody>
              {weekly.map((e, i) => {
                const club = getClubById(e.clubId)!;
                return (
                  <tr key={i} className={i % 2 === 0 ? "bg-paper" : "bg-accent-soft/30"}>
                    <td className="px-4 py-3 font-medium text-ink">{(hu ? DAY_HU : DAY_EN)[e.weekday]}</td>
                    <td className="px-4 py-3 text-ink/80">{e.time}</td>
                    <td className="px-4 py-3">
                      <Link href={clubHref(club.id)} className="font-semibold text-pin-blue hover:underline">
                        {club.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-ink/75">
                      {hu ? e.what : e.whatEn}
                      {e.from && e.from > today ? (hu ? ` (${fmt(e.from)}-tól)` : ` (from ${fmt(e.from)})`) : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {dated.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm">
          {dated.map((e, i) => {
            const club = getClubById(e.clubId!)!;
            return (
              <li key={i} className="rounded-xl bg-cta/10 px-4 py-3 text-ink/80 ring-1 ring-inset ring-cta/20">
                <span className="font-semibold text-ink">
                  {fmt(e.date)}
                  {e.time ? `, ${e.time}` : ""}
                </span>
                {": "}
                <Link href={clubHref(club.id)} className="font-semibold text-pin-blue hover:underline">
                  {club.name}
                </Link>
                {", "}
                {hu ? e.title : e.titleEn}
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-3 text-xs text-ink/70">
        {hu
          ? "Az időpontok a klubok saját oldalai alapján szerepelnek. Indulás előtt érdemes ott ellenőrizni, nincs-e változás."
          : "Times are taken from each club's own pages. Check there before you go in case anything has changed."}
      </p>
    </section>
  );
}
