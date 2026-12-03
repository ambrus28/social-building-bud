import Link from "next/link";

/** Ajánlódoboz a "Társat keresek" oldalra a releváns blogposztok és kategóriák alján. */
export default function BuddyCta({ locale, className = "" }: { locale: "hu" | "en"; className?: string }) {
  const hu = locale === "hu";
  return (
    <aside className={`rounded-2xl bg-accent-soft/70 p-5 ring-1 ring-inset ring-pin-blue/15 sm:p-6 ${className}`}>
      <p style={{ fontFamily: "var(--font-display)" }} className="text-lg tracking-tight text-ink">
        {hu ? "Nincs kivel elmenned?" : "No one to go with?"}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink/75">
        {hu
          ? "Iratkozz fel, és 4-6 fős kis csoportba osztunk olyanokkal, akik ugyanazt szeretnék csinálni. Az első alkalom egy meglévő klub programján lesz, nyilvános helyen."
          : "Sign up and we'll put you in a small group of 4-6 people who want to do the same thing. The first meetup is at an existing club's event, in a public place."}
      </p>
      <Link
        href={hu ? "/tarsat-keresek" : "/en/find-a-buddy"}
        className="mt-3 inline-flex min-h-11 items-center rounded-full border-2 border-cta bg-cta px-5 py-2 text-sm font-bold text-paper transition-colors hover:border-cta-hover hover:bg-cta-hover"
      >
        {hu ? "Társat keresek" : "Find a buddy"} →
      </Link>
    </aside>
  );
}
