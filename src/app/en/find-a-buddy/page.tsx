import type { Metadata } from "next";
import BuddyPrivacy from "@/components/BuddyPrivacy";
import BuddySignupForm from "@/components/BuddySignupForm";

const TITLE = "Find a buddy in Budapest: want to do sport or meet people but have no one to go with?";
const DESCRIPTION =
  "Sign up and we'll put you in a small group of 4-6 people who want to do the same thing in Budapest: running, hiking, board games, language exchange and other community events.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/en/find-a-buddy", languages: { hu: "/tarsat-keresek", en: "/en/find-a-buddy" } },
  openGraph: { images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/en/find-a-buddy" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  "You fill in the form: what you'd like to do, when you're free and in which language.",
  "Once a week we put together small groups of 4-6 people with similar interests.",
  "We email you a shared time at an existing club's public event, such as a Tuesday group run or a board game night.",
  "You meet there, so you don't walk in alone. The rest is up to you.",
];

export default function BuddyPageEn() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 style={{ fontFamily: "var(--font-display)" }} className="text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        Find a buddy
      </h1>
      <p className="mt-3 text-lg text-ink/70">
        Want to run, hike or meet new people, but don&apos;t like going alone? Sign up and we&apos;ll put you in a small
        group with people looking for the same thing.
      </p>

      <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-10 text-xl tracking-tight text-ink">
        How it works
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink/80 marker:font-semibold marker:text-cta">
        {STEPS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-ink/70">
        This is a free pilot. Group members only get your first name and the meetup time; see the privacy notice below for details.
      </p>

      <div className="mt-8">
        <BuddySignupForm locale="en" />
      </div>

      <BuddyPrivacy locale="en" />
    </div>
  );
}
