/**
 * Maps each Hungarian blog post slug to its English translation's slug,
 * and back. Needed because the two versions intentionally use different,
 * language-appropriate slugs (not just a /en prefix on the same string).
 */
const HU_TO_EN: Record<string, string> = {
  "legjobb-futoklubok-budapesten": "best-running-clubs-budapest",
  "hogyan-csatlakozz-ha-felsz-egyedul-elmenni": "how-to-join-a-community-if-youre-scared-to-go-alone",
  "nyelvcsere-networking-kozossegek-budapesten": "language-exchange-networking-communities-budapest",
  "8-kozosseg-ahova-egyedul-is-mehetsz": "8-communities-in-budapest-you-can-join-alone",
  "miert-fontos-a-kozossegi-hovatartozas": "why-community-matters-for-mental-health",
  "tarsasjatek-kozossegek-budapesten": "board-game-communities-budapest",
  "joga-meditacio-kozossegek-kezdoknek": "yoga-meditation-communities-budapest-for-beginners",
  "hogyan-talalj-hobbi-sportcsapatot-budapesten": "how-to-find-a-hobby-sports-team-in-budapest",
  "legjobb-platformok-budapesti-kozossegek-kereseshez": "best-platforms-to-find-a-budapest-community-compared",
  "hogyan-segitenek-sportkozossegek-ha-egyedul-kezdesz": "how-sports-communities-help-if-youre-starting-alone",
  "legjobb-budapesti-sportkozossegek-osszehasonlitva": "best-budapest-sports-communities-compared",
  "hogyan-talalj-kozosseget-budapesti-kozossegekkel": "how-to-find-a-community-in-budapest-with-budapesti-kozossegek",
  "kezdobarat-sportklubok-budapesten-igy-ismerd-fel": "beginner-friendly-sports-clubs-in-budapest",
  "budapesti-kozossegkereso-oldalak-kulfoldieknek": "budapest-community-directories-for-expats-compared",
  "egyedul-is-latogathato-sportok-budapesten": "sports-you-can-do-alone-in-budapest",
  "mit-kinalnak-a-budapesti-hobbi-sportklubok": "what-budapest-hobby-sports-clubs-actually-offer",
  "budapesti-kozossegek-regisztracio-nelkul": "find-budapest-communities-without-registration",
  "turaklubok-budapesten-kezdoknek": "hiking-clubs-in-budapest-for-beginners",
  "noi-kozossegek-budapesten": "womens-communities-in-budapest",
  "konyvklubok-budapesten": "book-clubs-in-budapest",
  "startup-tech-kozossegek-budapesten": "startup-and-tech-communities-in-budapest",
  "tancos-kozossegek-budapesten": "dance-communities-in-budapest",
  "digitalis-nomad-kozossegek-budapesten": "digital-nomad-communities-in-budapest",
  "meditacio-kozossegek-budapesten": "meditation-communities-in-budapest-for-beginners",
  "lmbtq-kozossegek-budapesten": "lgbtq-communities-in-budapest",
  "onkentes-lehetosegek-budapesten": "volunteer-opportunities-in-budapest",
  "kozossegek-szuloknek-budapesten": "communities-for-parents-in-budapest",
  "nyilvanos-beszed-klubok-budapesten": "public-speaking-clubs-in-budapest",
  "katolikus-kozossegek-budapesten": "catholic-communities-in-budapest",
  "melyik-oldal-gyujti-a-budapesti-kozossegeket": "which-site-lists-budapest-community-clubs",
  "atlathato-online-terkep-budapesti-kozossegi-klubokrol": "is-there-a-map-of-budapest-community-clubs",
  "szeretsz-sportolni-de-nincs-kivel": "love-sports-but-no-one-to-do-it-with",
  "hol-talalok-kozossegeket-budapesten": "where-to-find-communities-in-budapest",
  "budapesti-kozossegi-utmutato-ujonnan-erkezetteknek": "best-budapest-club-directory-sites-for-newcomers",
  "hogyan-mukodik-egy-kezdo-sportklub-budapesten": "how-beginner-sports-clubs-work-in-budapest",
  "most-vegeztem-az-egyetemmel-elfogyott-a-baratikorom": "just-graduated-and-lost-my-friend-group",
  "felmondtam-es-hazakoltoztem-hogyan-epits-uj-kozosseget": "quit-my-job-and-moved-back-how-to-build-a-new-community",
  "30-utan-nehez-barator-talalni-budapesten": "hard-to-make-friends-after-30-in-budapest",
  "van-outdoor-boulder-lehetoseg-budapesten": "is-there-outdoor-bouldering-in-budapest",
  "van-hobbi-foci-lehetoseg-budapesten": "is-there-casual-football-in-budapest",
  "szeretnek-ismerkedni-budapesten-melyik-forma-illik-hozzad": "i-want-to-meet-people-in-budapest-which-format-fits-you",
  "esik-az-eso-vagy-hideg-van-mit-csinalj-a-kozossegeddel": "its-raining-or-cold-what-to-do-with-your-outdoor-community",
  "ingyenes-heti-kozossegi-programok-budapesten": "free-weekly-community-events-in-budapest",
  "csendes-kozossegek-introvertaltaknak-budapesten": "quiet-communities-for-introverts-in-budapest",
  "mi-az-a-silent-book-club-csendes-konyvklub": "what-is-a-silent-book-club",
  "hogyan-indits-konyvklubot-budapesten": "how-to-start-a-book-club-in-budapest",
  "hogyan-mukodik-a-nyelvcsere-budapesten": "how-language-exchange-works-in-budapest",
  "hogyan-lesz-az-ismerosbol-barat": "how-long-does-it-take-to-make-friends",
  "baratkozos-appok-es-vacsorak-idegenekkel-budapesten": "friendship-apps-and-dinners-with-strangers-in-budapest",
  "karacsonyi-onkentesseg-budapesten": "christmas-volunteering-in-budapest",
  "egyedul-az-unnepekre-budapesten": "alone-for-the-holidays-in-budapest",
  "ciposdoboz-akcio-2026-budapest": "christmas-shoebox-appeal-budapest",
  "angol-nyelvu-kozossegek-budapesten": "english-speaking-communities-in-budapest",
  "sporttars-futotars-kereses-budapesten": "find-a-running-or-workout-buddy-in-budapest",
  "uj-ev-uj-kozosseg-budapesten": "new-year-new-community-budapest",
  "nincs-kivel-elmenni-koncertre-szinhazba-budapesten": "no-one-to-go-to-concerts-or-events-with-budapest",
  "kozossegek-keruletenkent-budapesten": "communities-by-district-in-budapest",
  "budapesti-kozossegek-2026-szamokban": "budapest-communities-2026-in-numbers",
  "tanchaz-kezdoknek-budapesten": "folk-dance-house-tanchaz-for-beginners-budapest",
  "hol-gyakorolhatnak-magyarul-a-kulfoldiek-budapesten": "where-to-practise-hungarian-in-budapest",
  "beszelgetos-klubok-budapesten-small-talk-nelkul": "deep-conversation-clubs-in-budapest",
  "valentin-nap-egyedul-budapesten-kozossegi-programok": "valentines-day-alone-in-budapest-community-events",
  "boulder-termek-budapesten-kezdoknek": "bouldering-gyms-in-budapest-for-beginners",
  "hobbi-otletek-felnotteknek-kozosseggel-budapesten": "hobby-ideas-for-adults-in-budapest",
  "turatars-kereses-budapesten": "find-a-hiking-buddy-in-budapest",
  "egyedul-elsz-budapesten-tarsasag-minden-heten": "living-alone-in-budapest-weekly-social-routine",
};

const EN_TO_HU: Record<string, string> = Object.fromEntries(
  Object.entries(HU_TO_EN).map(([hu, en]) => [en, hu])
);

export function getEnBlogSlug(huSlug: string): string | undefined {
  return HU_TO_EN[huSlug];
}

export function getHuBlogSlug(enSlug: string): string | undefined {
  return EN_TO_HU[enSlug];
}
