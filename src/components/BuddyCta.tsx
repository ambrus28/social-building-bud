import Link from "next/link";

/** Ajánlódoboz a "Társat keresek" oldalra a releváns blogposztok és kategóriák alján. */
export default function BuddyCta({ locale, className = "" }: { locale: "hu" | "en"; className?: string }) {
  const hu = locale === "hu";
  return (
    <aside className={`rounded-2xl bg-accent-soft/70 p-5 ring-1 ring-inset ring-pin-blue/15 sm:p-6 ${className}`}>
      <p style={{ fontFamily: "var(--font-display)" }} className="text-lg tracking-tight text-ink">
        {hu ? "Társat keresel egy programhoz?" : "Looking for someone to go with?"}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink/75">
        {hu
          ? "Ha nem klubba mennél, hanem egy futótársat, túratársat vagy barátot keresel, iratkozz fel, és összekötünk valakivel, aki ugyanezt keresi."
          : "If you'd rather not join a club but want a running partner, hiking buddy or a new friend, sign up and we'll connect you with someone looking for the same."}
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
