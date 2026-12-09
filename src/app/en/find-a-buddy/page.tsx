import type { Metadata } from "next";
import BuddyPrivacy from "@/components/BuddyPrivacy";
import PageFaq from "@/components/PageFaq";
import BuddySignupForm from "@/components/BuddySignupForm";

const TITLE = "Find a buddy in Budapest: an activity partner or a new friend";
const DESCRIPTION =
  "Not looking for a club, but for one person to run, hike or play board games with, or simply a new friend? Sign up and we'll connect you with someone in Budapest who wants the same.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/en/find-a-buddy", languages: { hu: "/tarsat-keresek", en: "/en/find-a-buddy" } },
  openGraph: { images: ["/og.png"], title: TITLE, description: DESCRIPTION, url: "/en/find-a-buddy" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  "You fill in the form: whether you want an activity partner or a friend, what you'd like to do, when you're free and in which language.",
  "We go through sign-ups by hand and look for someone with similar interests, times and area.",
  "When we find a match, we send you both a short intro email and only share contact details once you've both said yes.",
  "From there you decide where to go. We recommend meeting in a public place the first time.",
];

export default function BuddyPageEn() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
        <div>
      <h1 style={{ fontFamily: "var(--font-display)" }} className="text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        Find a buddy
      </h1>
      <p className="mt-3 text-lg text-ink/70">
        Not looking for a club, but for someone to go running, hiking or to an exhibition with, or simply a friend who
        likes the same things? Sign up and we&apos;ll connect you with someone looking for the same.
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
        This is a free pilot, not a dating service. We only share your contact details once you agree to a suggested match. See the privacy notice below for details.
      </p>

        </div>

        <div className="lg:sticky lg:top-6">
          <BuddySignupForm locale="en" />
        </div>
      </div>

      <div className="mt-12 max-w-3xl">
        <PageFaq
          title="Frequently asked questions"
          items={[
            {
              q: "How can I find an activity partner or a friend in Budapest?",
              a: "Sign up on our Find a buddy page: tell us what you'd like to do and when you're free, and we go through sign-ups by hand and connect you with someone looking for something similar.",
            },
            {
              q: "Is Find a buddy free?",
              a: "Yes, the pilot is free.",
            },
            {
              q: "Is this a dating service?",
              a: "No. The aim is to find an activity partner or a friend, for example for running, hiking, exhibitions or board games.",
            },
            {
              q: "When does the other person get my contact details?",
              a: "Only once you've both said yes to a suggested match. Before that we only share your first name and interests.",
            },
          ]}
        />
      </div>

      <div className="max-w-3xl">
        <BuddyPrivacy locale="en" />
      </div>
    </div>
  );
}
