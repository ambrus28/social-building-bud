export type CategorySeoEn = {
  h1: string;
  title: string;
  description: string;
  intro: string[];
  /** Category-specific FAQ, shown before the generic questions. */
  faq?: { q: string; a: string }[];
};

const SEO_EN: Record<string, CategorySeoEn> = {
  Sport: {
    h1: "Sports communities and clubs in Budapest",
    title: "Sports clubs in Budapest: running clubs and casual teams",
    description:
      "A list of Budapest sports clubs: running clubs, casual football, cycling, pickleball and tennis. Beginner-friendly groups with times and links, no sign-up needed.",
    intro: [
      "Most sports communities in Budapest aren't formal clubs, they're groups of friends who meet at the same spot once a week. That's exactly why they're hard to find: no website, just an Instagram account, and they rarely advertise anywhere.",
      "Every group listed here is real and active, and most are open to you showing up alone. If you've never done this before, running clubs and outdoor basketball are the easiest way in, because nobody expects you to sign up ahead of time. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Nyelvcsere / Networking": {
    h1: "Language exchange in Budapest: weekly events and meetups",
    title: "Language exchange Budapest: every weekly night, with times",
    description:
      "Wednesday 19:00 at Beer People, Saturday 20:00 at Kovász, plus a Hungarian conversation club: all weekly language exchange nights in Budapest, hand-checked, with venues and links.",
    intro: [
      "Language exchange events work well as a first community because everyone shows up with the same intention: talking to strangers. You don't need to break into an existing group, the format itself does that work for you.",
      "There are two reliable weekly evenings: Wednesdays from 19:00 at Beer People in District VI, and Saturdays from 20:00 at Kovász Kultúrbár in District VIII, both English-language social nights. If you're learning Hungarian, Kerek Perec Hungarian Club runs practice sessions led by language teachers. This list is hand-curated and kept up to date by Budapesti Közösségek.",
      "A typical Budapest language exchange night is informal: you get a drink, join a table or a group standing at the bar, and switch between languages as the conversation goes. Locals come to practise English, expats and students come to meet people and pick up some Hungarian. For focused one-to-one practice, look for a tandem partner, which we explain in our guide on how language exchange works in Budapest.",
    ],
    faq: [
      {
        q: "Where is there a language exchange in Budapest this week?",
        a: "On Wednesday from 19:00, Budapest Ex-Pat & English Language Meetup at Beer People (District VI, Lázár utca 7); on Saturday from 20:00, International Socializing in Budapest at Kovász Kultúrbár (District VIII, Krúdy utca 8). RSVP for both on Meetup.",
      },
      {
        q: "How does a language exchange night work?",
        a: "You arrive, get a drink and join a group. Most Budapest evenings are informal English-language socials without separate language tables. For focused practice, find a tandem partner; we explain how in our post on how language exchange works in Budapest.",
      },
      {
        q: "What is a language exchange?",
        a: "A meetup or a pair of people where each person helps the other practise a language they speak well. In Budapest it usually means a social evening in a bar or café where locals, expats and students mix and talk in English, Hungarian and other languages.",
      },
      {
        q: "Do I need to sign up for a language exchange in Budapest?",
        a: "For the weekly Meetup evenings it's worth RSVPing so organisers know how many are coming, but you can usually just turn up. Check the group's page on the day in case the venue or time changes.",
      },
      {
        q: "Can I practise Hungarian at a language exchange in Budapest?",
        a: "Yes. Kerek Perec Hungarian Club is built around practising Hungarian with games and outings, and at the English-language evenings you'll also meet Hungarians happy to switch languages.",
      },
    ],
  },
  "Túra / Természetjárás": {
    h1: "Hiking clubs and outdoor communities in Budapest",
    title: "Hiking clubs in Budapest",
    description:
      "Group hikes in the hills around Budapest, guided trips for every level. A free list of real hiking communities.",
    intro: [
      "Hiking is one of the easiest ways to join a group alone. It lasts for hours, there's always something to walk toward and talk about, and nobody notices if you're quiet for the first thirty minutes.",
      "The communities here set out from Budapest, usually to spots reachable by public transport, and most clearly mark which hikes are beginner-friendly. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Női közösség": {
    h1: "Women's communities and clubs in Budapest",
    title: "Women's communities in Budapest",
    description:
      "Communities for women in Budapest: group walks, conversation-focused meetups and events. A free list where you can make real friends.",
    intro: [
      "Making friends as an adult is harder than anyone admits, and women's communities exist precisely to fill that gap: they're built around connection first, not necessarily around a specific activity.",
      "The groups listed here run in different formats, from group walks to organized conversation evenings. If you're unsure where to start, walks are the easiest entry point: there's no icebreaker round, you just start moving together. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  Társasjáték: {
    h1: "Board game clubs and game nights in Budapest",
    title: "Board game nights in Budapest: weekly clubs and meetups",
    description:
      "Where to play board games in Budapest: weekly game nights from Tuesday to Friday, in English and Hungarian, beginners welcome. Times, venues and links.",
    intro: [
      "Board game nights are an unusually good entry point because the game itself gives you the structure, so you don't have to start a conversation, you just have to sit at a table. One round in, you've met three or four people without trying.",
      "Most communities here are free or just expect you to buy something at the venue, and there's almost always someone happy to explain the rules. You don't need to bring your own game. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  Könyvklub: {
    h1: "Book clubs in Budapest",
    title: "Book clubs in Budapest",
    description:
      "Reading circles and book clubs in Budapest, fiction and non-fiction, meeting monthly. A free list.",
    intro: [
      "A book club differs from most communities in one key way: you know exactly what you'll be talking about in advance. For a lot of people, that's the safety net that makes showing up for the first time possible at all.",
      "The clubs listed here typically meet once a month and announce the next book ahead of time. If you fell behind on the reading, you can still come, and most clubs say so explicitly. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Jóga / Wellness": {
    h1: "Yoga and wellness communities in Budapest",
    title: "Yoga and wellness communities in Budapest",
    description:
      "Outdoor yoga classes, breathwork and wellness communities in Budapest, open to beginners. A free list of real communities.",
    intro: [
      "A studio yoga class and a yoga community aren't the same thing. In the first, you pay for the pass and go home; in the second, people stick around to talk afterward. This list focuses on the latter.",
      "No prior experience is needed for the communities here, and outdoor sessions usually require nothing but your own mat. Several are paired with alcohol-free social events. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Meditáció / Spiritualitás": {
    h1: "Meditation in Budapest: group meditation for beginners",
    title: "Meditation in Budapest: beginner-friendly groups with weekly times",
    description:
      "Where to meditate in Budapest as a beginner: guided meditation in English on Thursdays, zen practice in Zugló, a Sunday silent sit in a teahouse and monthly group meditation, with times.",
    intro: [
      "Many people avoid trying a meditation group because they assume it means joining some kind of organization. The open sessions listed here don't expect that: you can come once and see if it suits you.",
      "Formats vary widely, from short group sits to full-day programs held outdoors. No prior practice is required anywhere. This list is hand-curated and kept up to date by Budapesti Közösségek.",
      "Weekly overview: Diamond Way runs a guided meditation in English every Thursday at 19:00 on Rózsák tere. Kwan Um Zen practises on Monday and Thursday evenings in District XIV, with a monthly open day for newcomers. On Sunday evenings Okūma teahouse holds a tea ceremony followed by 30 minutes of silent sitting, mostly in English.",
    ],
    faq: [
      {
        q: "Where can I meditate in English in Budapest?",
        a: "At the Diamond Way Buddhist Centre's guided meditation every Thursday at 19:00 on Rózsák tere, or at Okūma teahouse's Sunday evening silent sit. Neither needs prior experience.",
      },
      {
        q: "Do I need to be religious to join a meditation group?",
        a: "No. Some groups follow a Buddhist tradition, but at open sessions nobody expects you to join anything. Okūma's Sunday sit is explicitly not a teaching, just shared silence and conversation.",
      },
      {
        q: "Is group meditation free in Budapest?",
        a: "Most open sessions are free or donation-based; Okūma, for example, suggests a 1,500 HUF donation. Check each group's own page for details.",
      },
    ],
  },
  "Startup / Tech": {
    h1: "Startup and tech communities in Budapest",
    title: "Startup and tech communities in Budapest",
    description:
      "Startup meetups, founder communities and AI meetups in Budapest. A free list of regularly running professional communities.",
    intro: [
      "Budapest's startup and tech scene is small enough that a handful of recurring events will introduce you to most of it. The hard part is knowing which ones those are.",
      "The communities listed here meet monthly or more often, and most welcome curious newcomers, not just founders or engineers. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  Tánc: {
    h1: "Social dance communities in Budapest",
    title: "Social dance in Budapest: folk dance house, swing, tango, salsa",
    description:
      "Where to dance in Budapest, even without a partner: a weekly folk dance house at Fonó, Monday swing nights, Tuesday tango milongas and salsa parties via Latinfo.",
    intro: [
      "The whole point of social dance is that you're not supposed to arrive as a couple: you rotate partners on the floor, and that's exactly what makes it a community rather than a date night. Showing up alone isn't awkward, it's the norm.",
      "Most events start with a beginner lesson covering the basic steps, so you can walk in with zero prior experience. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Networking / Digitális Nomád": {
    h1: "Digital nomad and networking communities in Budapest",
    title: "Digital nomad communities in Budapest",
    description:
      "Communities for digital nomads and remote workers in Budapest: events, housing tips, networking. A free list.",
    intro: [
      "If you've come to Budapest for just a few months, you don't have time to slowly integrate somewhere. These communities are built for exactly that situation: fast entry, frequent events.",
      "They cover the practical side too, from housing to job leads, so they're not just about company, they make the first weeks of moving in easier as well. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "LMBTQ+ Közösség": {
    h1: "LGBTQ+ communities and events in Budapest",
    title: "LGBTQ+ communities in Budapest",
    description:
      "LGBTQ+ communities and shared activities in Budapest, in a safe, welcoming atmosphere. A free list.",
    intro: [
      "The communities listed here aim to be a space where you don't have to explain yourself, and where the shared activity is the point, not introductions.",
      "Formats range from group hikes to casual meetups, and every one listed here is open to new people. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Önkéntesség / Közösségi akció": {
    h1: "Volunteer communities and initiatives in Budapest",
    title: "Volunteering in Budapest: communities and one-off actions",
    description:
      "Volunteer initiatives and charity actions in Budapest that you can join for a single occasion. A free list.",
    intro: [
      "Volunteering has a double payoff: you do something worthwhile, and you meet people while doing it. That's a much easier setup than an event where talking is the entire point.",
      "The initiatives listed here typically let you join for a single occasion, with no ongoing commitment and no prior experience required. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Szülők / Családok": {
    h1: "Communities for parents and families in Budapest",
    title: "Parent and family communities in Budapest",
    description:
      "Communities for new parents and families in Budapest, for both Hungarian and international parents. A free list.",
    intro: [
      "Most of your old social life disappears with a small child, and rebuilding it is hard because everything now runs on the kid's schedule. These communities are designed around exactly that constraint.",
      "Meetups usually happen during the day, kids are welcome, and several groups specifically target international parents who've moved to Budapest. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Nyilvános beszéd": {
    h1: "Public speaking clubs in Budapest",
    title: "Public speaking clubs in Budapest",
    description:
      "Clubs where you can practice public speaking and presentation skills in Budapest, in a structured, supportive environment. A free list.",
    intro: [
      "These clubs work because they're structured: every session follows a fixed format, you know in advance when your turn comes, and everyone else in the room is in the same boat.",
      "Almost everywhere lets you sit in as a guest without speaking, and decide afterward whether to join. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
  "Katolikus Közösségek": {
    h1: "Catholic communities in Budapest",
    title: "Catholic communities in Budapest",
    description:
      "Prayer groups, choirs and faith-focused communities in Budapest and across Hungary. A free list.",
    intro: [
      "Most parish communities don't advertise online at all, so they're nearly invisible from the outside, even though many genuinely welcome newcomers.",
      "The directories listed here cover the different formats, from prayer groups to choirs to discussion-based communities. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  },
};

export function getCategorySeoEn(huCategory: string, clubCount: number, enName: string): CategorySeoEn {
  const known = SEO_EN[huCategory];
  if (known) return known;

  const plural = clubCount === 1 ? "community" : "communities";
  return {
    h1: `${enName} communities in Budapest`,
    title: `${enName} communities in Budapest`,
    description: `A list of Budapest communities focused on ${enName.toLowerCase()}. Free to browse, no sign-up required.`,
    intro: [
      `This category currently lists ${clubCount} ${plural}. Each one is an active Budapest community with its own Instagram or website.`,
      "There's no need to register with us to join: click through to the community's own link and get in touch with them directly. This list is hand-curated and kept up to date by Budapesti Közösségek.",
    ],
  };
}
