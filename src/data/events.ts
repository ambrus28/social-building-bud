/**
 * Az "Ezen a héten" oldal forrása. Két fajta bejegyzés van:
 * - rendszeres heti alkalmak (weekday: 1 = hétfő ... 7 = vasárnap),
 * - konkrét dátumhoz kötött események.
 * Csak olyat írj ide, aminek az időpontját a klub saját oldalán ellenőrizted.
 */

export type WeeklyEvent = {
  clubId: string;
  weekday: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  time: string;
  what: string;
  whatEn: string;
  /** Ettől a naptól (YYYY-MM-DD) jelenik meg, például szünet utáni újraindulásnál. */
  from?: string;
};

export type DatedEvent = {
  date: string;
  time?: string;
  title: string;
  titleEn: string;
  /** Ha egy klubunkhoz tartozik, a klub adatlapjára linkelünk. */
  clubId?: string;
  /** Külső vagy blogos link, ha nincs klub. */
  href?: string;
  hrefEn?: string;
};

export const weeklyEvents: WeeklyEvent[] = [
  { clubId: "ingyenes-reggeli-csikung", weekday: 1, time: "7:30", what: "Ingyenes reggeli csikung", whatEn: "Free morning qigong" },
  { clubId: "kvan-um-zen-budapest", weekday: 1, time: "18:00", what: "Közös zen gyakorlás", whatEn: "Group zen practice" },
  { clubId: "pepitaklub-swing-party", weekday: 1, time: "19:30", what: "Swing táncest", whatEn: "Swing dance night" },

  { clubId: "casual-board-games-and-beers", weekday: 2, time: "17:00", what: "Társasjáték-est angolul", whatEn: "Board game night in English" },
  { clubId: "garmin-running-club", weekday: 2, time: "18:00", what: "Közös futóedzés a Városligetben", whatEn: "Group run in Városliget" },
  { clubId: "mozaik-med-futas", weekday: 2, time: "18:00", what: "Közösségi futás több tempócsoportban", whatEn: "Community run in several pace groups" },
  { clubId: "budapest-bike-maffia", weekday: 2, time: "18:00", what: "Vitamin Kommandó: szendvicskészítés és kiszállítás", whatEn: "Vitamin Kommandó: making and delivering sandwiches" },
  { clubId: "obudai-futoedzes", weekday: 2, time: "19:00", what: "Ingyenes futóedzés edzővel", whatEn: "Free coached running session" },
  { clubId: "milonga-del-angel", weekday: 2, time: "21:00", what: "Tangó milonga élőzenével", whatEn: "Tango milonga with live music" },

  { clubId: "ingyenes-reggeli-csikung", weekday: 3, time: "7:30", what: "Ingyenes reggeli csikung", whatEn: "Free morning qigong" },
  { clubId: "wemove-budapest-bais", weekday: 3, time: "8:00", what: "Ingyenes futás a Margitszigeten", whatEn: "Free run on Margaret Island" },
  { clubId: "budapest-expat-english-language-meetup", weekday: 3, time: "19:00", what: "Angol nyelvű ismerkedős est", whatEn: "English-language social night" },
  { clubId: "fono-szerda-tanchaz", weekday: 3, time: "19:00", what: "Táncház kezdő tánctanítással", whatEn: "Folk dance house with a beginner class" },

  { clubId: "anduril-tarsasjatek-klub", weekday: 4, time: "18:00", what: "Társasjáték-klubest", whatEn: "Board game club night" },
  { clubId: "garmin-running-club", weekday: 4, time: "18:00", what: "Közös futóedzés a Városligetben", whatEn: "Group run in Városliget" },
  { clubId: "kvan-um-zen-budapest", weekday: 4, time: "18:00", what: "Közös zen gyakorlás", whatEn: "Group zen practice" },
  { clubId: "budapest-bike-maffia", weekday: 4, time: "18:00", what: "Vitamin Kommandó: szendvicskészítés és kiszállítás", whatEn: "Vitamin Kommandó: making and delivering sandwiches" },
  { clubId: "gyemant-ut-angol-meditacio", weekday: 4, time: "19:00", what: "Angol nyelvű vezetett meditáció", whatEn: "Guided meditation in English" },

  { clubId: "hagyomanyok-haza-tanchaz", weekday: 6, time: "19:00", what: "Beavató táncház kezdőknek", whatEn: "Introductory folk dance house", from: "2027-01-23" },
  { clubId: "international-socializing-budapest", weekday: 6, time: "20:00", what: "Angol nyelvű ismerkedős est", whatEn: "English-language social night" },

  { clubId: "heti-betevo", weekday: 7, time: "11:00", what: "Főzés és ételosztás önkéntesekkel", whatEn: "Cooking and food handout with volunteers" },
  { clubId: "okuma-csendes-meditacio", weekday: 7, time: "19:00", what: "Teaszertartás és csendes meditáció", whatEn: "Tea ceremony and silent meditation" },
];

export const datedEvents: DatedEvent[] = [
  { date: "2026-12-02", time: "19:00", clubId: "kozkincs-english-book-club", title: "Decemberi angol nyelvű könyvklub", titleEn: "December book club meeting" },
  { date: "2026-12-04", time: "18:00", clubId: "budapest-silent-book-club", title: "Decemberi magyar nyelvű alkalom", titleEn: "December Hungarian-language session" },
  {
    date: "2026-12-05",
    time: "11:00",
    title: "Állatok Mikulása a Rex Állatszigeten, eledelgyűjtéssel",
    titleEn: "Animals' Santa day at Rex shelter, with a pet food drive",
    href: "https://allatsziget.hu/programok/allatok-mikulasa-az-allatszigeten/",
  },
  { date: "2026-12-06", time: "13:00", clubId: "unplugged-club-budapest", title: "Közös nevezés a PENNY Mikulásfutásra", titleEn: "Group entry to the PENNY Santa Run" },
  { date: "2026-12-07", time: "19:30", clubId: "pepitaklub-swing-party", title: "Santa's Jazz Session élőzenével", titleEn: "Santa's Jazz Session with a live band" },
  { date: "2026-12-15", time: "18:00", clubId: "fszek-kortars-es-kedvelt-konyvklub", title: "Könyvklub: Tompa Andrea, Kiváló testek", titleEn: "Book club: Andrea Tompa, Kiváló testek (in Hungarian)" },
  {
    date: "2026-12-19",
    title: "Cipősdoboz-akció: eddig add le biztosan a dobozt",
    titleEn: "Shoebox appeal: safest last day to drop off your box",
    href: "/blog/ciposdoboz-akcio-2026-budapest",
    hrefEn: "/en/blog/christmas-shoebox-appeal-budapest",
  },
  { date: "2026-12-20", time: "18:30", clubId: "brahma-kumaris-kozos-meditacio", title: "Meditáció a világunkért", titleEn: "Meditation for our world" },
  { date: "2026-12-21", time: "19:30", clubId: "pepitaklub-swing-party", title: "Karácsonyi swing buli", titleEn: "Christmas swing party" },
  { date: "2026-12-31", clubId: "kvan-um-zen-budapest", title: "Nyílt nap kezdőknek", titleEn: "Open day for newcomers" },
  { date: "2027-01-12", time: "18:00", clubId: "fszek-kortars-es-kedvelt-konyvklub", title: "Januári könyvklub", titleEn: "January book club (in Hungarian)" },
  { date: "2027-01-17", time: "18:30", clubId: "brahma-kumaris-kozos-meditacio", title: "Meditáció a világunkért", titleEn: "Meditation for our world" },
  { date: "2027-01-21", time: "18:00", clubId: "applied-ai-budapest", title: "Applied AI meetup előadásokkal", titleEn: "Applied AI meetup with talks" },
];
