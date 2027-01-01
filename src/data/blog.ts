export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "clublist"; items: { name: string; note: string; href: string }[] }
  | { type: "citation"; text: string; href: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "faq"; items: { q: string; a: string }[] };

export type BlogPost = {
  slug: string;
  title: string;
  /**
   * Rövidebb változat a <title> taghez, ha a H1 túllépné azt a ~60 karaktert,
   * amennyit a Google kiír. A H1 marad a hosszú, beszédes változat.
   */
  metaTitle?: string;
  description: string;
  kind: "listicle" | "guide";
  category: string | null;
  author: string;
  publishedAt: string;
  updatedAt: string;
  body: BlogBlock[];
};

export const DEFAULT_AUTHOR = "Budapesti Közösségek szerkesztősége";

export const posts: BlogPost[] = [
  {
    slug: "legjobb-futoklubok-budapesten",
    title: "7 legjobb futóklub Budapesten kezdőknek és haladóknak",
    description:
      "Női futóklub, kávézós futás, edzői vezetésű márkaklub, belvárosi amatőr futóközösség és ingyenes szigeti futóest: hét budapesti futóklub, amelyhez bárki csatlakozhat, és miért épp most nőnek ennyire.",
    kind: "listicle",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-08-20",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "Ha futóklubot keresel Budapesten, valljuk be, ritkán a személyes rekordodért csatlakozol, sokkal inkább azért, mert a közös futás egyszerre mozgás és társaság. Nem kell versenyzőnek lenned ahhoz, hogy örömöd legyen benne: a legtöbb budapesti futóközösség tudatosan a vegyes szintű, beszélgetős tempót részesíti előnyben a teljesítménnyel szemben. Mind a hét klub aktív, és mindegyikhez ingyenesen csatlakozhatsz, klubtagság vagy előzetes futótapasztalat nélkül.",
      },
      {
        type: "p",
        text: "A budapesti futóklubok az utóbbi időben látványosan felfutottak: a HVG szeptemberi cikke szerint a futóklubok egyre inkább közösségi terekké válnak, ahol a kilométerek után kávé és beszélgetés következik. Ezt a listát ezért frissítettük egy újabb klubbal, és a Running Latte Club mostani fejleményeivel.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Bridget Runners Budapest",
            note: "Budapest első, tisztán női futóklubja. A havi naptár szerinti közös futásokat sokszor brunch vagy közös program követi, így legalább annyira a beszélgetésről és az ismerkedésről szól, mint a futásról. Kezdőknek is barátságos: a csoport több tempóban fut, senki nem marad le egyedül.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Runners High | Budapest Run Club",
            note: "Heti több alkalommal (keddi és csütörtöki este, valamint vasárnap reggel) tartott közös futások, vegyes szintekkel. A klub aktívan posztol Instagramon a következő találkozó helyszínéről és időpontjáról, így könnyű előre tájékozódni, mielőtt először csatlakozol.",
            href: "https://www.instagram.com/runnershighbud/",
          },
          {
            name: "Pace & Pour",
            note: "Heti rendszerességű, közösségi futóklub Budapest belvárosában, kifejezetten amatőr futóknak és kocogóknak. Minden tempót szívesen látnak, és ahogy ők fogalmaznak, az edzés legjobb része a közös kávé és beszélgetés utána. A Strava-csoportnak közel 180 tagja van, a közös futások részleteit ott és az Instagramjukon teszik közzé.",
            href: "https://www.strava.com/clubs/PacePour",
          },
          {
            name: "Running Latte Club",
            note: "Klubhelyiség nélküli baráti társaság, a közös futást mindig kávézással köti össze. A HVG szerint néhány év alatt több ezer fős nemzetközi közösséget épített Budapesten, és a Latte Race 2027 nevű eseménnyel most egy egész futófesztivált építenek köré. A Runner's Mag interjúja szerint a klub a kezdetektől ingyenes, és ez a jövőben sem változik. Ideális, ha a társasági rész legalább annyira fontos neked, mint maga a mozgás.",
            href: "https://www.instagram.com/runninglatteclub/",
          },
          {
            name: "New Balance Run Club Budapest",
            note: "Edzők által vezetett, ingyenes márkaklub 2023 augusztusa óta: szerdánként 18:30-kor és kéthetente szombaton 9:00-kor futnak, fő bázisuk a Testnevelési Egyetem Csörsz utcai futópályája, de gyakran a Margitszigeten és a budai hegyekben is gyűlnek. Az oldaluk szerint minden szintet várnak, és nem kell előre feliratkozni, elég kényelmes ruhában megjelenni. Ha strukturáltabb, edzői vezetésű alkalmat keresel, ez a leginkább erre épülő a hét közül. Az aktuális helyszínt érdemes az Instagramjukon ellenőrizni.",
            href: "https://newbalance.hu/new_balance_run_club",
          },
          {
            name: "Run Crew Budapest",
            note: "Elsősorban közösségként, csak másodsorban futóklubként definiálja magát: nyáron alakult csapat, amely futás után gyakran strandol vagy kávézik együtt. Laza, fiatalos hangulat jellemzi.",
            href: "https://www.instagram.com/the_runcrew/",
          },
          {
            name: "Mozaik Med közösségi futás",
            note: "Ingyenes, mindenki számára ajánlott közösségi futás Budapesten, minden kedden 18:00 órától. A futások több tempócsoportban zajlanak, így kezdőket és tapasztalt futókat egyaránt szeretettel várnak, szintfeltétel nélkül. A találkozó helyszíne általában a Margitszigeten van, de az aktuális programtól függően más helyszíneken is szerveznek edzéseket. A közösségi oldalakon minden részletet megtalálsz.",
            href: "https://mozaikmed.hu/",
          },
        ],
      },
      { type: "h2", text: "Melyik futóklubot válaszd?" },
      {
        type: "p",
        text: "Ha teljesen kezdő vagy, a Mozaik Med szigeti futása vagy a Pace & Pour a legkevésbé megterhelő belépő, mert nincs elvárt tempó, és laza a hangulat. Ha inkább a közösségi élmény számít neked a teljesítménynél, a Running Latte Club vagy a Run Crew Budapest jó választás a kávézós, baráti hangvételéért. Ha pedig konkrétan nőtársakkal futnál, a Bridget Runners Budapest a legjobb kiindulópont, hiszen erre a közegre épült a közösség. Ha edzői vezetést és kiszámítható heti ritmust szeretnél, a New Balance Run Club Budapest a legstrukturáltabb a hét közül.",
      },
      { type: "h2", text: "További ingyenes futóalkalmak, ha edzővel futnál" },
      {
        type: "p",
        text: "A fenti hét klub mellett van néhány ingyenes alkalom, ahol edző vezeti a futást, vagy kifejezetten laza, közösségi tempóban mentek. Ezek jó kiegészítők, ha a heti futásod mellé szakmai visszajelzést is szeretnél, vagy egy másik napon is futnál társasággal.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            note: "2021 óta működő ingyenes futóközösség edzőkkel: kedden és csütörtökön 18:00-kor a Városligetben futnak (2 km-es kör, 200 m-es pálya, résztávok), kéthetente szombaton pedig terepfutás van a Hármashatár-hegyen. Szükség esetén lassabb és gyorsabb csoportra bontanak, így teljesen kezdőként is beállhatsz.",
            href: "/klub/garmin-running-club",
          },
          {
            name: "Óbudai közösségi futóedzés",
            note: "Az Óbudai Sport ingyenes edzése minden kedden 19:00 és 20:30 között a III. kerületi TVE pályán: bemelegítés, futóiskola, résztávok és kiegészítő erősítés. Jó választás, ha versenyre készülsz, és edzői szemmel szeretnéd fejleszteni a futásodat.",
            href: "/klub/obudai-futoedzes",
          },
          {
            name: "Runanas",
            note: "2025-ben indult, ingyenes közösségi futóklub csütörtök esténként, a végén közös kávéval, azzal a mottóval, hogy mindenkit megvárnak. A találkozási pont változik, a havi programot Instagramon teszik közzé.",
            href: "/klub/runanas",
          },
        ],
      },
      { type: "h2", text: "Miért nőnek most ennyire a futóklubok?" },
      {
        type: "p",
        text: "A HVG szeptemberi cikke szerint sokan ma már azért is futnak, hogy végre találkozzanak valakivel. A futóklubok egyre inkább közösségi terekké válnak, ahol a futás után kávé és beszélgetés következik. A Runner's Mag februári cikksorozata ugyanezt a mintát mutatja a Running Latte Club, a Run Crew és a Mozaik Med példáján: mindhárom klub az edzés mellett a barátkozásra is épít.",
      },
      {
        type: "p",
        text: "A legtöbb klubnál a futás csak keret, ezért kezdőként és egyedül érkezőként is könnyű beilleszkedni: senki nem méri, ki a gyorsabb.",
      },
      {
        type: "citation",
        text: "HVG: A futás új közösségi életet indított el, most fesztivált építenek köré Budapesten (Running Latte Club)",
        href: "https://hvg.hu/elet/20260922_running-latte-club-futas-sport-kave-kornyei-viktoria-nyari-attila",
      },
      {
        type: "citation",
        text: "Runner's Mag Hungary: három futóklub Budapesten, akik újraírják a közösségi futásról alkotott képet",
        href: "https://runnersmag.hu/kozossegi-futasok-budapest-runninglatte-runcrew-mozaikmed/",
      },
      {
        type: "citation",
        text: "Harvard Health Publishing: miért segít jobban a motivációban, ha nem egyedül sportolsz",
        href: "https://www.health.harvard.edu/heart-health/need-more-inspiration-to-exercise-dont-go-it-alone",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell-e felszerelés vagy előzetes tapasztalat egy budapesti futóklubhoz csatlakozáshoz?",
            a: "Nem, a legtöbb itt felsorolt klub kezdőbarát: elég egy pár futócipő, a tempót mindenhol a csoporthoz lehet igazítani.",
          },
          {
            q: "Fizetni kell-e ezekhez a futóklubokhoz?",
            a: "Nem, mind a hét klub ingyenesen látogatható, klubtagsági díj nélkül, legfeljebb a saját felszerelést kell megoldani.",
          },
          {
            q: "Miért népszerűek ennyire a futóklubok Budapesten?",
            a: "Mert a futás ma már legalább annyira közösségi program, mint sport: a legtöbb klubnál a közös futás után együtt kávéznak és beszélgetnek, így könnyű új embereket megismerni.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes, kereshető és szűrhető sportklub-listát a [Budapesti Közösségek listájában](/klubok/sport) találod, ahol kerület és kategória szerint is szűrhetsz.",
      },
    ],
  },
  {
    slug: "hogyan-csatlakozz-ha-felsz-egyedul-elmenni",
    title: "Hogyan csatlakozz egy közösséghez, ha félsz egyedül elmenni?",
    description:
      "Gyakorlati lépések, ha szeretnél új embereket megismerni Budapesten, de az első alkalom egyedül belépni egy idegen csoportba ijesztőnek tűnik.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-08-20",
    updatedAt: "2026-08-20",
    body: [
      {
        type: "p",
        text: "Az első alkalom mindig a legnehezebb: bemenni egy terembe, vagy odaállni egy futócsoporthoz, ahol senkit sem ismersz. Teljesen normális, ha ettől félsz, és pontosan emiatt lett a legtöbb itt szereplő közösség eleve kezdőbarátra tervezve. A szervezők is tudják, milyen érzés elsőként megjelenni, hiszen ők maguk is így kezdték egykor. Néhány apróság sokat segít abban, hogy az első alkalom ne legyen akkora falat.",
      },
      { type: "h2", text: "Válassz olyan közösséget, ahol van visszatérő, fix alkalom" },
      {
        type: "p",
        text: "Egy heti rendszerességű futás, könyvklub vagy nyelvcsere sokkal kevésbé nyomasztó, mint egy egyszeri nagy esemény, mert tudod, hogy ha most senkivel nem ismerkedsz meg, jövő héten újra ott lesz a lehetőség. Egy nagy létszámú, egyszeri rendezvényen sokkal nagyobb a nyomás, hogy már elsőre minden jól sikerüljön, egy rendszeres alkalomnál viszont ez a nyomás fokozatosan feloldódik.",
      },
      { type: "h2", text: "Írj előre üzenetet a szervezőnek" },
      {
        type: "p",
        text: "A legtöbb budapesti közösség Instagramon vagy Facebookon aktív, és a szervezők szívesen válaszolnak egy rövid üzenetre, mielőtt megjelennél. Így tisztázod a gyakorlati kérdéseket (hol, mikor, mit hozz magaddal), és mire odaérsz, már lesz egy ismerős név, ami sokat old a kezdeti feszültségen.",
      },
      { type: "h2", text: "Ne add fel az első csoportnál" },
      {
        type: "p",
        text: "Nem minden közösség hangulata fog illeni hozzád elsőre, és ez teljesen rendben van. Ha az első próbálkozás nem jött be, valószínűleg csak ez a konkrét csoport nem illett hozzád. Budapesten ugyanabban a témában, legyen az futás, olvasás vagy társasjáték, rendszerint több különböző hangulatú közösség is működik párhuzamosan, tehát ha az egyik nem jön be, van hova továbblépni.",
      },
      { type: "h2", text: "Figyelj a testbeszédedre, mielőtt megszólalnál" },
      {
        type: "p",
        text: "Mielőtt bárkivel beszélgetnél, a testbeszéded már sokat elárul arról, mennyire vagy nyitott. Egy nyitott testtartás (nem keresztbe font kar, felemelt fej, rövid szemkontaktus) sokkal könnyebbé teszi mások számára, hogy odalépjenek hozzád, mintha telefonba nézve, zárkózottan állnál a csoport szélén. Nem kell azonnal beszélgetést kezdeményezned, elég, ha látszik rajtad, hogy szívesen fogadnál egy megszólítást.",
      },
      { type: "h2", text: "Építs a közös tevékenységre beszélgetési alapként" },
      {
        type: "p",
        text: "Az egyik legnagyobb előnye annak, ha egy aktivitás köré szerveződő közösséghez csatlakozol, hogy sosem kell a semmiből beszélgetést indítanod. Mindig ott a közös téma: hogy ment a mai táv, mit gondolsz a könyvről, ki nyerte az előző kört. Ez sokkal kevésbé megterhelő, mint egy tisztán társasági eseményen, ahol a beszélgetést a nulláról kell felépíteni.",
      },
      {
        type: "list",
        items: [
          "Válassz olyan aktivitást, amit egyébként is szeretsz csinálni: könnyebb beszélgetni, ha közben van egy közös elfoglaltság",
          "Érkezz néhány perccel korábban: kevésbé feltűnő egyedül beállni egy még gyülekező csoportba, mint egy már összeállt körbe",
          "Adj magadnak legalább két-három alkalmat egy adott közösségnél, mielőtt eldöntenéd, hogy nem a tiéd",
        ],
      },
      {
        type: "citation",
        text: "Healthline: kilenc szakértők által javasolt módszer a szociális szorongás leküzdésére",
        href: "https://www.healthline.com/health/anxiety/how-to-get-over-social-anxiety",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mi van, ha senkivel nem sikerül beszélgetnem az első alkalommal?",
            a: "Ez gyakori, és nem jelenti azt, hogy rosszul csináltad. A legtöbb visszatérő közösségi alkalomnál a második-harmadik alkalomra alakulnak ki az első ismeretségek.",
          },
          {
            q: "Melyik budapesti közösségek a legjobbak, ha újként, ismerősök nélkül költöztem a városba?",
            a: "A rendszeres, alacsony belépési küszöbű közösségek (ingyenes futóklubok, nyelvcsere-estek, könyvklubok) a legjobb kiindulópont, mert nincs elvárt előzetes tudás vagy kapcsolat.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha még nem tudod, hol kezdd, böngéssz a [Budapesti Közösségek teljes listájában](/klubok) kategória szerint, és válassz egy olyan aktivitást, amit egyébként is szívesen csinálnál.",
      },
    ],
  },
  {
    slug: "nyelvcsere-networking-kozossegek-budapesten",
    title: "5 közösség Budapesten, ahol nyelvet gyakorolhatsz és új embereket ismerhetsz meg",
    metaTitle: "Nyelvcsere Budapesten: 5 közösség heti időpontokkal",
    description:
      "Helyi és nemzetközi közösségek, ahol nyelvet gyakorolhatsz, digitális nomádokkal, expatokkal vagy egyszerűen nyitott emberekkel ismerkedhetsz Budapesten.",
    kind: "listicle",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-08-27",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Budapest tele van nemzetközi közösséggel: külföldiek, digitális nomádok, és olyan helyiek, akik szívesen gyakorolnának egy idegen nyelvet élő beszélgetésben. Az alábbi öt közösség mind aktív, és mindegyik arra épül, hogy új emberekkel hozzon össze, egy közös nyelv vagy egyszerűen a nyitottság mentén.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "International Socializing in Budapest",
            note: "Heti szombat esti összejövetel helyieknek, expatoknak és utazóknak nyelvgyakorlásra és ismerkedésre. Strukturált nyelvóra nincs, az este laza, nemzetközi társasági program.",
            href: "https://www.meetup.com/international-socializing-in-budapest/",
          },
          {
            name: "Budapest Digital Nomads",
            note: "Facebook közösség digitális nomádoknak: állásajánlatok, szállás-tippek és rendszeres közösségi események egy helyen. Elsősorban azoknak hasznos, akik szakmailag is szeretnének kapcsolódni más külföldi szabadúszókhoz vagy távmunkásokhoz.",
            href: "https://www.facebook.com/groups/budapestdigitalnomads/",
          },
          {
            name: "Havervagy",
            note: "Közösség nyitott, hasonló gondolkodású embereknek, akik szeretnének új barátokat találni: rendszeres közösségi buliknak és programoknak ad otthont, nyelvtől és háttértől függetlenül.",
            href: "https://www.instagram.com/havervagy/",
          },
          {
            name: "Budapest Ex-Pat & English Language Meetup",
            note: "Minden szerdán 19 órától angol nyelvű ismerkedős est a VI. kerületi Beer People sörözőben (Lázár utca 7.), kézműves sörkóstolással. Helyiek és expatok vegyesen járnak, alkalmanként 10-20 fő. Ha hétköznap este gyakorolnád az angolt, ez a legegyszerűbb belépő.",
            href: "/klub/budapest-expat-english-language-meetup",
          },
          {
            name: "Kerek Perec Magyar Klub",
            note: "Nyelvtanárok által indított magyar nyelvklub külföldieknek, játékos gyakorlással és közös kirándulásokkal. Ha külföldi ismerősöd magyart tanul, vagy magyarként segítenél valakinek, ide érdemes jönni.",
            href: "/klub/kerek-perec-hungarian-club",
          },
        ],
      },
      { type: "h2", text: "Melyiket válaszd, ha tényleg nyelvet gyakorolnál?" },
      {
        type: "p",
        text: "Ha konkrétan nyelvgyakorlás a cél, az International Socializing in Budapest szombat esti és az Ex-Pat & English Language Meetup szerda esti alkalmai a legjobb kiindulópont, mert ott helyiek, expatok és utazók keverednek, így angolul és magyarul is könnyen szóba elegyedhetsz. A Budapest Digital Nomads elsősorban azoknak jó, akik szakmailag is kapcsolódnának más külföldiekhez, a Havervagy pedig azoknak, akik egyszerűen csak új baráti kört keresnek, nyelvtől és szakmától függetlenül.",
      },
      {
        type: "citation",
        text: "Tandem: nyolc kutatással alátámasztott előny, amit a nyelvcsere ad a hagyományos nyelvtanuláshoz képest",
        href: "https://tandem.net/blog/benefits-language-exchange",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell-e jól beszélnem angolul ezekhez a közösségekhez?",
            a: "Nem feltétlenül. A legtöbb ilyen alkalom kevert szintű, sok résztvevő maga is nyelvet gyakorol, tehát a tökéletlen nyelvtudás nem akadály.",
          },
          {
            q: "Kell-e előzetesen jelentkezni ezekre az alkalmakra?",
            a: "Általában nem, de érdemes megnézni az adott közösség Instagram- vagy Meetup-oldalát közvetlenül az esemény előtt, mert néhány alkalomhoz mégis kérnek gyors jelentkezést.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes nyelvcsere- és networking-közösség listát a [Budapesti Közösségek listájában](/klubok/nyelvcsere-networking) találod, ahol a többi kategóriát is böngészheted.",
      },
    ],
  },
  {
    slug: "8-kozosseg-ahova-egyedul-is-mehetsz",
    title: "8 közösség Budapesten, ahova egyedül is mehetsz, és mégsem leszel egyedül",
    metaTitle: "8 budapesti közösség, ahova egyedül is elmehetsz",
    description:
      "Futás, könyvklub, társasjáték, jóga és túrázás: nyolc budapesti közösség, amelyhez egyedül is bátran csatlakozhatsz.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Az egyik leggyakoribb ok, amiért valaki nem csatlakozik egy közösséghez, hogy nincs kivel elmennie elsőre. Ez a nyolc budapesti közösség pont erre van kitalálva: vegyes hátterű, nyitott csoportok, ahol nem kell ismerőssel érkezned, és nem is számítanak rá.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med közösségi futás",
            note: "Ingyenes közösségi futás minden kedden 18:00-tól, általában a Margitszigeten, több tempócsoportban. A résztvevők nagy része maga is egyedül érkezik, így senki nem lóg ki a sorból.",
            href: "https://mozaikmed.hu/",
          },
          {
            name: "Unicorn Book Club",
            note: "Non-fiction fókuszú könyvklub havi rendszerességű beszélgetésekkel Budapesten. A közös könyv önmagában beszélgetési alapot ad, így nem kell aktívan társalgási témát keresned.",
            href: "https://unicornbookclub.hu/",
          },
          {
            name: "TIA Game Cave",
            note: "Ingyenes belépésű társasjáték-közösség 14-99 éveseknek: nincs tagsági díj, csak csatlakozni kell. A társasjáték jó ürügy a beszélgetésre azoknak is, akik kevésbé szeretnek kötetlenül csevegni.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Margitszigeti Jóga",
            note: "Adományalapú közösségi szabadtéri jógaórák a Margitszigeten tavasztól őszig, barátságos csapattal. A rendszeres, ismétlődő időpontok miatt könnyű visszajáró arcokkal újra találkozni.",
            href: "https://www.instagram.com/margitszigetijoga.hu/",
          },
          {
            name: "International Socializing in Budapest",
            note: "Heti szombat esti összejövetel helyieknek, expatoknak és utazóknak nyelvgyakorlásra és ismerkedésre, pont az egyedül érkezőkre szabva.",
            href: "https://www.meetup.com/international-socializing-in-budapest/",
          },
          {
            name: "Just Connect",
            note: "Offline közösségi eseménysorozat, amely hegyi túrákkal és laza összejövetelekkel hoz össze nyitott embereket, sokszor pont azoknak, akik új városban keresnek társaságot.",
            href: "https://www.instagram.com/justconnect.hu/",
          },
          {
            name: "Budapest Personal Growth Meetup",
            note: "Nyílt, vallástól és szervezettől független meditációs és önismereti közösség, változó helyszíneken. A közös téma miatt a beszélgetések gyakran mélyebbek, mint egy átlagos ismerkedős eseményen.",
            href: "https://www.meetup.com/budapest-personal-growth-szemelyes-fejl%C5%91des-meetup/",
          },
          {
            name: "Havervagy",
            note: "Közösség nyitott, hasonló gondolkodású embereknek, akik szeretnének új barátokat találni: azzal a céllal jött létre, hogy az egyedül érkezők is otthon érezzék magukat.",
            href: "https://www.instagram.com/havervagy/",
          },
        ],
      },
      { type: "h2", text: "Miért pont ezek a közösségek jók, ha egyedül érkezel?" },
      {
        type: "p",
        text: "Mindegyik felsorolt közösségnek van egy közös vonása: a résztvevők nagy része maga is egyedül, ismerős nélkül érkezik, tehát a csoport hozzá van szokva az új arcokhoz. Az alkalmak nyíltak és rendszeresek, így mindig jönnek új emberek, és nehezen alakul ki zárt, összeszokott klikk. A szervezők figyelnek arra, hogy az újonnan érkezők ne érezzék magukat kívülállónak.",
      },
      {
        type: "citation",
        text: "SucceedSocially: gyakorlati tanácsok, hogyan menj el egyedül társasági eseményekre új barátok szerzése céljából",
        href: "https://www.succeedsocially.com/goingoutalone",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik a legkevésbé megterhelő belépő, ha még sosem jártam hasonló közösségben?",
            a: "A Mozaik Med szigeti futása vagy a TIA Game Cave a legkevésbé megterhelő kezdés, mert nincs elvárt előzetes tudás, és laza a hangulat.",
          },
          {
            q: "Mennyire kell aktívnak vagy extrovertáltnak lennem ezekhez a közösségekhez?",
            a: "Egyáltalán nem szükséges: a legtöbb felsorolt közösség csendesebb, introvertáltabb embereknek is barátságos, mert a közös tevékenység (futás, olvasás, társasjáték) önmagában is beszélgetési alapot ad.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes, kereshető klublistát a [Budapesti Közösségek listájában](/klubok) böngészheted kategória szerint.",
      },
    ],
  },
  {
    slug: "miert-fontos-a-kozossegi-hovatartozas",
    title: "Miért fontos a közösséghez tartozás a mentális egészségnek?",
    description:
      "Kutatások szerint a rendszeres társas kapcsolat mérhetően védi a mentális egészséget: összefoglaljuk, miért érdemes komolyan venni a közösségkeresést.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "A magány kellemetlen érzés, és mérhető egészségügyi kockázati tényező is. Az Egészségügyi Világszervezet (WHO) 2023-as jelentése a társas elszigeteltséget és a magányt globális közegészségügyi problémaként azonosította, hasonló súlyú kockázati tényezőként, mint a dohányzás vagy a mozgásszegény életmód. A rendszeres közösségi részvételnek tehát mérhető hozadéka van a hosszú távú egészségre.",
      },
      {
        type: "citation",
        text: "WHO Commission on Social Connection: a magány és a társas elszigeteltség hatásairól szóló jelentés",
        href: "https://www.who.int/groups/commission-on-social-connection",
      },
      { type: "h2", text: "Mit mond erről a kutatás?" },
      {
        type: "p",
        text: "A rendszeres társas kapcsolatok csökkentik a szorongás és a depresszió kockázatát, javítják az alvásminőséget, és hosszabb távon a fizikai egészségre is mérhető hatásuk van. A kapcsolatok számánál többet nyom a latban a rendszeresség és a minőség: egy heti visszatérő közösségi alkalom többet ér, mint ritka, nagy, egyszeri események, mert a felszínes ismeretségből ismétlődő találkozások alatt lesz kapcsolat.",
      },
      { type: "h2", text: "Miért nehezebb ez felnőttként, mint gyerekként?" },
      {
        type: "p",
        text: "Gyerekként és egyetemistaként a barátságok szinte automatikusan alakulnak ki: közös iskola, kollégium, közös órarend biztosítja a rendszeres találkozást. Felnőttként, munka mellett ez a struktúra megszűnik, ezért kell tudatosan felkeresni azokat a helyeket (klubok, közösségek, rendszeres programok), amik pótolják ezt a korábban véletlenszerűen adott találkozási felületet.",
      },
      { type: "h2", text: "Mennyi közösség elég: a minőség vagy a mennyiség számít?" },
      {
        type: "p",
        text: "Nem kell tucatnyi közösséghez csatlakoznod ahhoz, hogy érezhető legyen a különbség. A kutatások szerint már egy vagy két, rendszeresen látogatott közösség is mérhetően csökkenti a magány érzését, feltéve, hogy rendszeresen eljársz. Egy heti visszatérő futóklubnak sokkal nagyobb a védőhatása, mint négy különböző, ritkán látogatott csoportnak, mert a felszínes ismerkedésből az ismétlődő találkozások építenek tényleges kapcsolatot.",
      },
      { type: "h2", text: "Mi történik, ha halogatod a közösségkeresést?" },
      {
        type: "p",
        text: "A magány sajátossága, hogy önerősítő folyamat: minél tovább marad valaki elszigetelve, annál nehezebbnek tűnik az első lépés megtétele, ez pedig tovább mélyíti az elszigeteltséget. Ezért érdemes minél korábban, még mielőtt a magány krónikussá válna, keresni egy rendszeres közösségi alkalmat. A megfelelő pillanatra várni nem segít: a kutatások szerint maga a halogatás is növeli a szorongást a társas helyzetekkel kapcsolatban.",
      },
      {
        type: "list",
        items: [
          "Válassz olyan közösséget, ami rendszeresen, heti vagy kétheti gyakorisággal találkozik",
          "Ne várd, hogy egy alkalom elég legyen: a mély kapcsolatok több találkozás alatt alakulnak ki",
          "Építs a közös tevékenységre (sport, olvasás, alkotás), ne csak a beszélgetésre, mert ez csökkenti a kezdeti nyomást",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Tényleg mérhető egészségügyi hatása van a magánynak?",
            a: "Igen, a WHO 2023-as jelentése és több nagy mintás longitudinális kutatás is összefüggést talált a krónikus magány és a szív- és érrendszeri, valamint mentális egészségügyi kockázatok között.",
          },
          {
            q: "Mennyi idő alatt alakul ki egy új barátság egy közösségben?",
            a: "Kutatások szerint egy hétköznapi barátság kialakulásához átlagosan ötven óra közös idő szükséges, ezért számít többet egy rendszeres, visszatérő közösségi alkalom, mint egy-két egyszeri esemény.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha szeretnél elkezdeni egy rendszeres közösségi alkalmat keresni, böngéssz kategória szerint a [Budapesti Közösségek listájában](/klubok).",
      },
    ],
  },
  {
    slug: "tarsasjatek-kozossegek-budapesten",
    title: "5 társasjáték-közösség Budapesten, ahova ingyen csatlakozhatsz",
    metaTitle: "Társasjáték Budapesten: klubok, heti estek és társasjáték-bárok",
    description:
      "Angol nyelvű és magyar társasjáték-esték, ahol modern klasszikusoktól a stratégiai játékokig mindent kipróbálhatsz új emberek társaságában.",
    kind: "listicle",
    category: "Társasjáték",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "A társasjáték az egyik legjobb ürügy az ismerkedésre, mert a játék önmagában ad beszélgetési alapot, és nem kell aktívan társalgási témát keresned. Budapesten több aktív, ingyenesen látogatható [társasjáték klub](/klubok/tarsasjatek) működik, ebből mutatunk be ötöt, amelyekhez kortól és tapasztalattól függetlenül csatlakozhatsz.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "TIA Game Cave",
            note: "Ingyenes belépésű társasjáték-közösség 14-99 éveseknek: nincs tagsági díj, csak csatlakozni kell. A közösség rendszeresen szervez alkalmakat, ahol modern és klasszikus társasjátékok is asztalra kerülnek.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Budapest Board Game Nights",
            note: "Angol nyelvű társasjáték-esték, amelyek változó budapesti helyszíneken, gyakran társasjáték-bárokban zajlanak. Bárkit szívesen látnak, aki angolul szeretne beszélgetni és játszani egyszerre.",
            href: "https://www.facebook.com/bpboardgames/",
          },
          {
            name: "Board Games in English",
            note: "Nemzetközi társasjáték-közösség több mint kétezer taggal, amely heti több alkalommal találkozik különböző társasjáték-bárokban és kávézókban. A kínálat a modern klasszikusoktól (Ticket to Ride, Catan) a szó- és stratégiai játékokig terjed.",
            href: "https://www.meetup.com/board-games-in-english/",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "A Magyar Társasjátékos Egyesület klubja minden csütörtökön 18 és 23 óra között a XIII. kerületi Visegrádi utcában, közel ezer játékkal. Játékmesterek magyarázzák el a szabályokat, így akkor is nyugodtan beülhetsz, ha még egyetlen modern társast sem ismersz. A belépés ingyenes, indulás előtt érdemes a Facebook-oldalukon megnézni, nem marad-e el az alkalom.",
            href: "https://tarsasjatekos.hu/klubok.html",
          },
          {
            name: "Casual Board Games and Beers",
            note: "Laza, angol nyelvű társasjáték-est minden kedden 17 órától a VI. kerületi Beer People sörözőben, fix kezdés nélkül, tehát munka után is beeshetsz. Catan, Carcassonne, kártyajátékok, sakk és backgammon is van az asztalon. Részvételi díj nincs, csak a saját italodat fizeted.",
            href: "https://www.meetup.com/board-games-and-beers-casual-meetup/",
          },
        ],
      },
      { type: "h2", text: "Melyik napon hol társasozhatsz Budapesten?" },
      {
        type: "table",
        headers: ["Nap", "Közösség", "Helyszín", "Nyelv"],
        rows: [
          ["Kedd, 17:00-tól", "Casual Board Games and Beers", "Beer People, VI. kerület", "Angol"],
          ["Hetente többször, jellemzően 18:00-tól", "Board Games in English", "Változó helyszínek, lásd a Meetupot", "Angol"],
          ["Csütörtök, 18:00-23:00", "Andúril Társasjáték Klub", "Visegrádi utca, XIII. kerület", "Magyar"],
          ["Hónap utolsó péntekje, 18:00-tól", "TIA Game Cave", "Bokréta utca, IX. kerület", "Magyar"],
          ["Változó", "Budapest Board Game Nights", "Változó társasjáték-bárok", "Angol"],
        ],
      },
      {
        type: "p",
        text: "Az időpontok a klubok saját hirdetései alapján szerepelnek, indulás előtt érdemes a közösség oldalán megnézni, nincs-e változás vagy elmaradás. A TIA Game Cave-re előzetesen online kell jelentkezni, a többi estére jellemzően elég megjelenni.",
      },
      { type: "h2", text: "Társasjáték-bárok Budapesten: játék klub nélkül" },
      {
        type: "p",
        text: "Ha nem egy klubestre mennél, hanem a barátaiddal vagy egyedül játszanál egy nagy játékgyűjteményből, a társasjáték-bárok és -kávézók a jó választás. Itt nem kell tagnak lenned, és a legtöbb helyen segítenek kiválasztani és elmagyarázni a játékot.",
      },
      {
        type: "clublist",
        items: [
          { name: "Board Game Café", href: "https://boardgamecafe.hu", note: "VIII. kerület, Üllői út 46. Minden nap 11-től éjfélig, vasárnap 22-ig van nyitva. A játékdíj felnőtteknek 1450 Ft minden megkezdett 3 órára, ezért a teljes gyűjteményből játszhatsz. Hétfőnként 18 órától Közjáték néven közösségi játékestet tartanak, ide egyedül is lehet menni." },
          { name: "Game Up Pub", href: "https://gameup.hu", note: "Két helyszín: a VI. kerületi Zichy Jenő utcában és a XIII. kerületi Katona József utcában. Társasjátékos pub nagy játékválasztékkal, az aktuális árakat a honlapjukon találod." },
          { name: "Enter Bar", href: "https://www.enterbar.hu", note: "XI. kerület, Lágymányosi utca 9. Pub több mint 80 társasjátékkal és konzolokkal, hétköznap 11-től, szombaton 17 órától 23 óráig." },
          { name: "Cinkelt Kocka", href: "https://cinkeltkocka.hu", note: "XIV. kerület, Thököly út 150. Társasjáték-bolt és kávézó, hétköznap 9 és 20, szombaton 10 és 20 óra között. Indulás előtt érdemes rákérdezni, mikor lehet helyben játszani." },
        ],
      },
      {
        type: "p",
        text: "Az árak és a nyitvatartás a helyek saját oldalain szerepelnek (állapot: 2026. december), ezek változhatnak. Ha új embereket is megismernél, a fenti ingyenes klubesteket vagy a Board Game Café hétfői Közjátékát ajánljuk, mert ott nem a saját társaságoddal ülsz le.",
      },
      { type: "h2", text: "Melyiket válaszd, ha még sosem jártál társasjáték-közösségben?" },
      {
        type: "p",
        text: "A TIA Game Cave a legjobb kiindulópont, ha magyar nyelvű, ingyenes és tagságmentes közeget keresel. Ha inkább nemzetközi, angol nyelvű társaságban ismerkednél, a Budapest Board Game Nights és a Board Games in English is jó választás: mindkettő rendszeresen vált helyszínt, így folyamatosan van apropó egy új találkozóra. A Board Games in English nagyobb létszáma miatt szinte minden héten van program, ha gyakrabban járnál. Ha egy nagy, állandó helyen működő klubot keresel rengeteg játékkal és szabálymagyarázattal, az Andúril csütörtöki estéje a legbiztosabb választás, angolul pedig a keddi Casual Board Games and Beers a leglazább belépő.",
      },
      {
        type: "p",
        text: "Hogy a társasjáték-közösségek miért működnek jól ismerkedésre, arra egy 2025-ös japán kutatás ad támpontot: kilenc társasjáték-kávézót vizsgálva azt találta, hogy ezek a helyek a megszokott kávézónál és kocsmánál is erősebb közösségi térként, az elszigeteltség ellenszereként működnek a látogatóik számára.",
      },
      {
        type: "citation",
        text: "Acta Ludologica: társasjáték-kávézók mint közösségi terek",
        href: "https://actaludologica.com/from-play-to-belonging-board-game-cafes-as-mediators-for-social-wellness-and-community-building-in-japan/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol lehet társasjátékozni Budapesten klub nélkül?",
            a: "Társasjáték-bárokban és -kávézókban, például a VIII. kerületi Board Game Caféban, ahol 1450 forintért 3 órán át a teljes gyűjteményből játszhatsz, vagy a Game Up Pub két helyszínén. Ha új emberekkel játszanál, a hétfői Közjáték vagy a heti klubestek a jobbak.",
          },
          {
            q: "Hol lehet ingyen társasjátékozni Budapesten?",
            a: "Az itt felsorolt öt közösségnél nincs belépődíj: kedden a Casual Board Games and Beers, hetente többször, változó helyszínen a Board Games in English, csütörtökön az Andúril Társasjáték Klub, a hónap utolsó péntekjén a TIA Game Cave vár. A bárokban a saját fogyasztásodat fizeted.",
          },
          {
            q: "Melyik napon van társasjáték-est Budapesten?",
            a: "Szinte minden hétköznap van valahol: kedden angol nyelvű est a VI. kerületben, hetente többször a Board Games in English változó helyszíneken, csütörtökön az Andúril magyar nyelvű klubestje a XIII. kerületben, havonta egyszer pénteken a TIA Game Cave a IX. kerületben.",
          },
          {
            q: "Kell-e saját társasjátékot vinnem magammal?",
            a: "Nem szükséges, a legtöbb alkalmon a szervezők vagy a helyszín biztosítja a játékokat. Ha van kedvenced, természetesen elviheted, de nem elvárás.",
          },
          {
            q: "Milyen korosztálynak ajánlottak ezek a közösségek?",
            a: "A TIA Game Cave széles korosztályt (14-99 év) céloz meg, a nemzetközi közösségek pedig elsősorban felnőtteknek szólnak, de nincs szigorú korhatár egyiknél sem.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes társasjáték- és hobbi-közösség listát a [Budapesti Közösségek listájában](/klubok/tarsasjatek) találod, ahol más kategóriákat is böngészhetsz.",
      },
    ],
  },
  {
    slug: "joga-meditacio-kozossegek-kezdoknek",
    title: "Jóga és meditáció Budapesten kezdőknek: 4 közösség, ahol nulla tapasztalattal is elindulhatsz",
    metaTitle: "Jóga és meditáció Budapesten kezdőknek: 4 közösség",
    description:
      "Szabadtéri és fedett jóga, tai chi és önismereti meditáció Budapesten: négy közösség, amely kezdőknek is barátságos.",
    kind: "listicle",
    category: "Jóga / Wellness",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A jóga és a meditáció sokak számára ijesztően szakértőinek tűnik elsőre, pedig a legtöbb budapesti közösség pontosan azoknak szól, akik korábban sosem próbálták. Ez a négy közösség mind nyitott kezdőknek, és egyikhez sem kell drága stúdióbérlet vagy előzetes tudás.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Margitszigeti Jóga",
            note: "Adományalapú közösségi szabadtéri jógaórák a Margitszigeten tavasztól őszig, barátságos csapattal. A szabadtéri jelleg miatt kötetlenebb a hangulat, mint egy zárt stúdióban, ami sokak számára könnyebb belépési pontot jelent.",
            href: "https://www.instagram.com/margitszigetijoga.hu/",
          },
          {
            name: "H13 Kultpont jóga és tai chi",
            note: "A józsefvárosi H13 Kultpont ingyenes heti alkalmai a Horánszky utcában: hétfőn 18:30-tól könnyen követhető hétindító jóga, csütörtökön 18:30-tól relaxációs jóga, kedden 17:30-tól tai chi és chi kung. Ez a legjobb választás, ha télen is fedett helyen, fix időpontban szeretnél gyakorolni. Ingyenes, de a létszám korlátozott, ezért előre regisztrálni kell, és saját matracot érdemes vinni.",
            href: "https://h13.hu/",
          },
          {
            name: "Budapest Personal Growth Meetup",
            note: "Nyílt, vallástól és szervezettől független meditációs és önismereti közösség, változó helyszíneken. Azoknak ajánlott elsősorban, akik a fizikai gyakorlat mellett a belső munkára is nyitottak.",
            href: "https://www.meetup.com/budapest-personal-growth-szemelyes-fejl%C5%91des-meetup/",
          },
          {
            name: "Artemis Compass",
            note: "Természethez kapcsolódó, önismereti programok, ahol a természet csendje és nyugalma segít közelebb kerülni önmagunkhoz. Jó választás, ha a szabadban, természetes környezetben meditálnál.",
            href: "https://www.facebook.com/profile.php?id=61574524619037",
          },
        ],
      },
      { type: "h2", text: "Melyiket válaszd, ha teljesen kezdő vagy?" },
      {
        type: "p",
        text: "Ha a fizikai gyakorlat áll közelebb hozzád, a Margitszigeti Jóga a legkevésbé megterhelő kezdés, mert szabadtéri, laza hangulatú, és nem igényel semmilyen előzetes tudást. Ha télen is fedett helyen, fix időpontban gyakorolnál, a H13 Kultpont heti jóga- és tai chi alkalmai a legkényelmesebbek. Ha pedig az önismereti, elmélyültebb irányba mennél, a Budapest Personal Growth Meetup vagy az Artemis Compass a jobb választás.",
      },
      {
        type: "citation",
        text: "We Love Budapest: hét angol nyelvű jógastúdió Budapesten, ha később mélyebben belevágnál",
        href: "https://welovebudapest.com/en/toplist/7-english-language-yoga-studios-in-budapest",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell-e saját jógaszőnyeget vinnem?",
            a: "Szabadtéri alkalmaknál (például a Margitszigeti Jóga esetében) érdemes saját szőnyeget vagy takarót hozni, a többi közösségnél érdemes előre rákérdezni az adott esemény leírásában.",
          },
          {
            q: "Fizetni kell ezekhez a közösségekhez?",
            a: "A legtöbb itt felsorolt közösségi alkalom ingyenes vagy önkéntes adományos alapú, ellentétben a fizetős jógastúdiókkal, amelyek külön szolgáltatásnak számítanak.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes jóga, wellness és meditációs közösség listát a [Budapesti Közösségek listájában](/klubok/joga-wellness) böngészheted.",
      },
    ],
  },
  {
    slug: "hogyan-talalj-hobbi-sportcsapatot-budapesten",
    title: "Hogyan találj hobbi sportcsapatot Budapesten, ha csapatjátékos vagy?",
    metaTitle: "Hogyan találj hobbi sportcsapatot Budapesten?",
    description:
      "Kosárlabda, foci, kerékpáros póló: gyakorlati tanácsok, ha csapatsportot űznél Budapesten, edzői szerződés nélkül.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Sokan azt hiszik, hogy Budapesten csak egyesületi keretek között, komoly elköteleződéssel lehet csapatsportot űzni. A valóság ennél sokkal lazább: a városban rengeteg hobbi szintű csapat és spontán meccs-közösség működik, ahova edzői szerződés és bajnokságba nevezés nélkül is be lehet kapcsolódni.",
      },
      { type: "h2", text: "Kezdd a spontán, nyílt pályás közösségeknél" },
      {
        type: "p",
        text: "A legkönnyebb belépési pont azok a közösségek, ahol nincs fix csapatbeosztás, csak megjelensz, és csatlakozol az aktuális meccshez. Budapesten ilyen például a Bikás Park Streetball, ahol utcai kosárlabda-meccsekhez lehet spontán csatlakozni, vagy a Budapest Bike Polo, amely heti rendszerességű edzéseket és meccseket tart, kezdőknek is nyitottan.",
      },
      { type: "h2", text: "Próbáld ki a ChempZ appot, ha egy adott pályához vagy sportághoz keresel társakat" },
      {
        type: "p",
        text: "A ChempZ egy ingyenes, magyar fejlesztésű sportpálya- és meccskereső app, amellyel a közeledben lévő pályákat és nyitott meccseket böngészheted, sportágtól függetlenül. Fiók nélkül is végignézheted, mi zajlik a környéken, és csak akkor kell regisztrálnod, ha ténylegesen csatlakoznál egy meccshez vagy chatelnél a többiekkel. Akkor hasznos, ha egy adott időpontra és egy adott pályára keresel játékostársakat.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "ChempZ",
            note: "Ingyenes sportpálya- és meccskereső app: fedezz fel pályákat a közeledben, találj játékostársakat és csapatot bármilyen sportághoz, fiók nélkül is böngészhető.",
            href: "https://chempz.hu/",
          },
        ],
      },
      { type: "h2", text: "Keress rá Facebook-csoportokra, ha konkrét sportágat szeretnél" },
      {
        type: "p",
        text: "Ha focihoz, kosárlabdához vagy röplabdához keresel csapattársakat, érdemes rákeresni a hobbi csapatsport Facebook-csoportokra: ezekben rendszeresen posztolnak azok a csapatok, akiknek éppen hiányzik egy-két játékosuk egy adott meccshez vagy szezonhoz. Így egyesületi tagság nélkül is bekerülhetsz egy fix csapatba.",
      },
      {
        type: "citation",
        text: "Facebook: Hobbi kosárlabda-, foci-, röplabda stb. csapattag kereső csoport Budapesten",
        href: "https://www.facebook.com/groups/2866489026922478/",
      },
      { type: "h2", text: "Ne várj, amíg formába jössz" },
      {
        type: "p",
        text: "A hobbi szintű csapatoknál senki nem versenyszerű teljesítményt vár, ezért nem kell edzésbe hozott formában érkezned. A legtöbb szervező örül az új arcoknak, és a csapat szintjéhez igazítja a tempót, hasonlóan ahhoz, ahogy a futóklubok is vegyes szinteket fogadnak be.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell-e felszerelés egy hobbi csapatsporthoz való csatlakozáshoz?",
            a: "Sportáganként változó, de általában elég a megfelelő cipő és kényelmes sportruházat. Kerékpáros pólónál saját kerékpár és sisak szükséges, ezt a Budapest Bike Polo közösség oldalán érdemes előre tisztázni.",
          },
          {
            q: "Mi van, ha egy adott csapatnál nincs éppen hely?",
            a: "Ez gyakori, mert a hobbi csapatoknak korlátozott a létszáma. Érdemes több csoportba is beszállni, és több csapatot is megkeresni, mert Budapesten egyszerre több hasonló kezdeményezés fut párhuzamosan.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes sport-közösség listát a [Budapesti Közösségek listájában](/klubok/sport) böngészheted kategória szerint.",
      },
    ],
  },
  {
    slug: "legjobb-platformok-budapesti-kozossegek-kereseshez",
    title: "A legjobb platformok, ahol budapesti közösségeket kereshetsz, összehasonlítva",
    metaTitle: "Hol keress budapesti közösséget? Platformok összevetve",
    description:
      "Meetup, Facebook-csoportok, Instagram vagy egy dedikált klublista: melyik platform éri meg, ha budapesti közösséget keresel? Egyenes összehasonlítás.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Ha valaha megpróbáltál már közösséget keresni Budapesten, valószínűleg pontosan tudod, milyen szétszórt ez a terep: az egyik klub Meetupon szervez, a másik Facebook-csoportban, a harmadik meg csak Instagramon posztol, valahol elrejtve a story highlightok között. Nincs egyetlen egyértelmű hely, ahova bárki automatikusan menne. Az alábbi táblázat négy platformot hasonlít össze aszerint, melyik mire jó.",
      },
      {
        type: "table",
        headers: ["Platform", "Nyelv", "Szűrhető kategória szerint", "Kell hozzá fiók", "Mikor a legjobb választás"],
        rows: [
          [
            "Budapesti Közösségek",
            "Magyar",
            "Igen, kategória és kulcsszó szerint",
            "Nem",
            "Ha gyorsan át akarod látni, mi létezik egy adott témában",
          ],
          [
            "Meetup",
            "Túlnyomórészt angol",
            "Részben, téma szerint",
            "Igen, a csatlakozáshoz",
            "Ha nemzetközi, angol nyelvű közösséget keresel",
          ],
          [
            "Facebook-csoportok",
            "Vegyes",
            "Nem, csak kulcsszavas keresés",
            "Igen, Facebook-fiók",
            "Ha már tudod a csoport nevét, vagy helyi, informális közösséget keresel",
          ],
          [
            "Instagram",
            "Vegyes",
            "Nem, csak hashtag vagy keresés",
            "Igen",
            "Ha egy adott klubot már ismersz, és a friss posztjait, sztorijait követnéd",
          ],
        ],
      },
      { type: "h2", text: "Miért nehéz csak Facebookon vagy Instagramon keresgélni?" },
      {
        type: "p",
        text: "A Facebook és az Instagram remek arra, hogy egy már megtalált közösséggel kapcsolatban maradj, felfedezőeszköznek viszont gyenge. A keresés a legtöbbször csak a csoport vagy a fiók nevére működik jól, a leírásra vagy a tevékenység típusára nem lehet rendesen szűrni. Ha nem tudod pontosan, mit keresel, könnyen tíz-húsz percet elveszíthetsz a görgetésben, mielőtt egyáltalán rátalálsz egy releváns csoportra.",
      },
      { type: "h2", text: "Miben más egy dedikált klublista, mint a Meetup?" },
      {
        type: "p",
        text: "A Meetup nemzetközi platform, és Budapesten is több aktív angol nyelvű közösség szervez rajta programokat. A különbség inkább abban van, mennyire helyi és magyar nyelvű a kínálat: egy Budapestre fókuszáló, magyar nyelvű lista (mint amit itt olvasol) jobban lefedi azokat a kisebb, informális magyar közösségeket is, amik sosem regisztráltak Meetupra, mert nem érezték szükségét egy nemzetközi platformnak.",
      },
      {
        type: "citation",
        text: "Delivered Social: hogyan találj és válassz megfelelő Facebook-csoportot közösségkereséshez",
        href: "https://deliveredsocial.com/groups-for-facebook-how-to-find-join-and-grow-the-right-communities/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik platformot érdemes elsőként kipróbálni?",
            a: "Ha még nem tudod pontosan, milyen közösséget keresel, egy kategória szerint böngészhető lista (mint a Budapesti Közösségek) a leggyorsabb kiindulópont, mert egy helyen látod az összes lehetőséget regisztráció nélkül.",
          },
          {
            q: "Miért van szükség egyáltalán egy külön klublistára a Facebook és a Meetup mellett?",
            a: "Mert egyik platform sem közösség-felfedezésre lett tervezve: mindkettő elsősorban a már megtalált csoportok kezelésére és eseményszervezésre készült.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha kíváncsi vagy, milyen közösségek szerepelnek jelenleg a listánkban, böngéssz kategória szerint a [Budapesti Közösségek teljes listájában](/klubok).",
      },
    ],
  },
  {
    slug: "hogyan-segitenek-sportkozossegek-ha-egyedul-kezdesz",
    title: "Hogyan segítenek a budapesti sportközösségek, ha egyedül vágnál bele?",
    metaTitle: "Budapesti sportközösségek, ha egyedül vágnál bele",
    description:
      "Miért könnyebb egyedül csatlakozni egy sportközösséghez, mint azt elsőre gondolnád, és mely budapesti klubok a legjobb kiindulópontok ehhez.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Sokan azért halogatják a sportolást Budapesten, mert nincs kivel elmenniük. Ez érthető, de fordítva is igaz: a legtöbb budapesti sportközösség pont azokra épül, akik egyedül érkeznek. A közös mozgás olyan szerkezetet ad a találkozásnak, ami sok más társasági helyzetből hiányzik, ez teszi könnyebbé az egyedüli kezdést, mint amilyennek elsőre tűnik.",
      },
      { type: "h2", text: "A közös mozgás levesz egy réteg nyomást a beszélgetésről" },
      {
        type: "p",
        text: "Amikor futsz, kosarazol vagy pickleballozol valakivel, nem kell aktívan társalgási témát keresned. A mozgás maga adja a keretet: lehet csendben futni egymás mellett, aztán a szünetben szó nélkül is természetesen alakul ki beszélgetés. Ez sokkal kevésbé megterhelő, mint egy tisztán társasági eseményen ülni, és aktívan beszélgetést kezdeményezni valakivel, akit még nem ismersz.",
      },
      { type: "h2", text: "A vegyes szintű csoportok miatt nem kell felkészültnek lenned" },
      {
        type: "p",
        text: "A legtöbb itt felsorolt sportközösség vegyes szintekre épül: senki nem várja el, hogy versenyszerű formában érkezz. Az Angyalföldi Futóklub és a Mozaik Med közösségi futása pont emiatt jó kiindulópont, hiszen a tempót mindig a csoporthoz igazítják.",
      },
      { type: "h2", text: "A spontán, nyílt alkalmak csökkentik a belépési küszöböt" },
      {
        type: "p",
        text: "Azoknál a közösségeknél, ahol nincs fix csapatbeosztás, csak megjelensz és csatlakozol az aktuális meccshez, jóval kisebb a tétje az első alkalomnak. A Bikás Park Streetball és a PickMeBall Club is ilyen: nem kell előre bejelentkezned egy csapatba, elég odaállni, a csoport magától befogad.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med közösségi futás",
            note: "Ingyenes közösségi futás minden kedden 18:00-tól, általában a Margitszigeten, több tempócsoportban, így bárki csatlakozhat futótempótól függetlenül. Az aktuális helyszínt a közösségi oldalaikon nézd meg.",
            href: "https://mozaikmed.hu/",
          },
          {
            name: "Bikás Park Streetball",
            note: "Utcai kosárlabda közösség a Bikás parki pályákon, ahol bárki csatlakozhat egy spontán meccshez.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "PickMeBall Club",
            note: "Budapesti pickleball közösség, amely rendszeres edzéseket és tornákat szervez kezdőknek és haladóknak egyaránt.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
          {
            name: "ChempZ",
            note: "Ingyenes sportpálya- és meccskereső app, amellyel egyedül is találhatsz nyitott meccset vagy játékostársat a közeledben.",
            href: "https://chempz.hu/",
          },
        ],
      },
      {
        type: "citation",
        text: "Mayo Clinic: hogyan enyhíti a testmozgás a szorongás és a depresszió tüneteit",
        href: "https://www.mayoclinic.org/diseases-conditions/depression/in-depth/depression-and-exercise/art-20046495",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik sportközösséggel érdemes kezdeni, ha teljesen új vagyok ebben?",
            a: "A Mozaik Med szigeti futása vagy a Bikás Park Streetball a legkevésbé megterhelő kezdés, mert nincs elvárt előzetes tudás, és laza a hangulat.",
          },
          {
            q: "Mi van, ha egyáltalán nem vagyok formában?",
            a: "Ez nem akadály: a legtöbb felsorolt közösség a tempót a csoporthoz igazítja, így a fittségi szinted kevésbé számít, mint gondolnád.",
          },
          {
            q: "Szeretek sportolni, de nincs kivel, hova menjek?",
            a: "A legegyszerűbb, ha egy olyan sportot választasz, ahol a csoport maga adja a társaságot: a futóklubok, az utcai kosárlabda és a vezetett túrák mind ilyenek. Nem kell előre partnert szervezned, elég megjelenned a megadott időpontban.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes sport-közösség listát a [Budapesti Közösségek listájában](/klubok/sport) böngészheted kategória szerint.",
      },
    ],
  },
  {
    slug: "legjobb-budapesti-sportkozossegek-osszehasonlitva",
    title: "A legjobb budapesti sportközösségek összehasonlítva",
    description:
      "Futás, kerékpár, tenisz, kerékpáros póló, pickleball: melyik budapesti sportközösség illik hozzád? Gyors összehasonlítás sportág szerint.",
    kind: "listicle",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Budapesten a futás mellett szinte minden sportágnak megvan a maga informális, ingyenesen látogatható közössége. A táblázat sportág szerint mutatja meg, hova érdemes menned, attól függően, mi érdekel és mennyire vagy kezdő.",
      },
      {
        type: "table",
        headers: ["Sportág", "Közösség", "Kezdőbarát", "Ingyenes", "Link"],
        rows: [
          ["Futás", "6 futóklub összehasonlítva külön cikkben", "Igen", "Igen", "lásd a futóklub-listánkat"],
          ["Kerékpár", "I Bike Budapest (Kerékpárosklub)", "Igen", "Igen", "kerekparosklub.hu"],
          ["Motoros túrázás", "The Café Club Budapest", "Igen", "Igen", "Facebook"],
          ["Tenisz", "Budapest Racquet Society", "Igen", "Igen", "Instagram"],
          ["Utcai kosárlabda", "Bikás Park Streetball", "Igen", "Igen", "Instagram"],
          ["Kerékpáros póló", "Budapest Bike Polo", "Igen", "Igen", "budapestbikepolo.hu"],
          ["Pickleball", "PickMeBall Club", "Igen", "Igen", "Instagram"],
          ["Bármilyen sport, pálya- és társkeresés", "ChempZ (app)", "Igen", "Igen", "chempz.hu"],
        ],
      },
      { type: "h2", text: "Melyiket válaszd, ha nem tudod, hol kezdd?" },
      {
        type: "p",
        text: "Ha csapatban, meccsszerű keretek között sportolnál, a Bikás Park Streetball vagy a Budapest Bike Polo a jó kiindulópont, mindkettőnél elég megjelenned egy nyílt alkalmon. Ha inkább egyénileg, saját tempóban mozognál, de közösségi háttérrel, az I Bike Budapest vagy a Budapest Racquet Society illik jobban hozzád. Ha pedig egy vadonatúj, gyorsan terjedő sportot próbálnál ki, a PickMeBall Club pickleball közössége remek belépő, mivel maga a sportág is kezdőbarátnak számít világszerte.",
      },
      {
        type: "citation",
        text: "PickleballScorer: a pickleball növekedési statisztikái, amiért világszerte ez a leggyorsabban terjedő sportág",
        href: "https://pickleballscorer.com/blog/pickleball-statistics-2026",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik sportközösséghez a legkönnyebb csatlakozni felszerelés nélkül?",
            a: "A Bikás Park Streetball és az I Bike Budapest a legkönnyebb belépő, mert az egyikhez elég egy pár tornacipő, a másikhoz pedig már egy alap kerékpár is elegendő.",
          },
          {
            q: "Van olyan közösség, ami több sportágat is lefed egyszerre?",
            a: "Igen, a ChempZ app pontosan erre való: sportágtól függetlenül segít pályát és játékostársat találni, ha egy adott alkalomra keresel társaságot.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes sport-közösség listát a [Budapesti Közösségek listájában](/klubok/sport) böngészheted kategória szerint, a futóklubokról pedig külön cikkben olvashatsz részletesebben.",
      },
    ],
  },
  {
    slug: "hogyan-talalj-kozosseget-budapesti-kozossegekkel",
    title: "Hogyan találj közösséget Budapesten a Budapesti Közösségek segítségével",
    metaTitle: "Hogyan találj közösséget Budapesten? Lépésről lépésre",
    description:
      "Lépésről lépésre útmutató, hogyan böngéssz, szűrj és csatlakozz egy budapesti klubhoz a Budapesti Közösségek listán keresztül, regisztráció nélkül.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "A Budapesti Közösségek egy egyszerű dolgot próbál megoldani: hogy ne kelljen tucatnyi Facebook-csoportot és Instagram-fiókot végigböngészned ahhoz, hogy megtaláld a hozzád illő közösséget. Végigvezetünk azon, pontosan hogyan érdemes használni az oldalt, az első kereséstől a tényleges csatlakozásig.",
      },
      { type: "h2", text: "Hol kezdd, ha még fogalmad sincs, mit keresel?" },
      {
        type: "p",
        text: "Ha nincs konkrét elképzelésed, a legjobb kiindulópont a főoldal kategória szerinti böngészője. Itt tizenhat kategória közül választhatsz (sport, nyelvcsere, könyvklub, jóga és sok más), mindegyikhez rövid leírással, hogy lásd, mire számíthatsz, mielőtt rákattintanál.",
      },
      { type: "h2", text: "Hogyan szűrj, ha már tudod, mit keresel?" },
      {
        type: "p",
        text: "Ha pontosan tudod, milyen aktivitást keresel, ugorj egyenesen a Klubok oldalra, és vagy válassz kategóriát a legördülő listából, vagy írj be egy kulcsszót a keresőmezőbe. A keresés a klub nevében és a leírásában is talál egyezést, tehát akkor is működik, ha csak egy tevékenységre emlékszel, mondjuk 'futás' vagy 'társasjáték', nem egy konkrét klubnévre.",
      },
      { type: "h2", text: "Mi történik, ha rátaláltál egy klubra?" },
      {
        type: "p",
        text: "Minden klubkártyán ott van egy közvetlen link az adott közösség Instagram- vagy weboldalára. Nincs köztes regisztrációs lépés: a Budapesti Közösségek csak összekapcsol téged a klubbal, magát a csatlakozást közvetlenül ott intézed, ahol a közösség ténylegesen aktív.",
      },
      {
        type: "list",
        items: [
          "Böngéssz kategória szerint a főoldalon, ha még nem tudod, mit keresel",
          "Használd a keresőt vagy a szűrőt a Klubok oldalon, ha már van konkrét elképzelésed",
          "Kattints a klub Instagram- vagy weboldal-linkjére, és lépj kapcsolatba közvetlenül velük",
          "Ha elakadtál, olvasd el a blogot: sok konkrét listát és útmutatót találsz kategóriánként",
        ],
      },
      {
        type: "citation",
        text: "Thinkific: statisztikák arról, miért fontos szerepet játszanak a közösségek az emberek életében",
        href: "https://www.thinkific.com/blog/community-statistics/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell regisztrálnom a Budapesti Közösségek oldalán?",
            a: "Nem, az oldal böngészéséhez soha nem kell fiókot létrehoznod. A tényleges csatlakozás mindig az adott klub saját Instagram- vagy weboldalán történik.",
          },
          {
            q: "Mit tegyek, ha nem találom a keresett tevékenységet?",
            a: "Írj emailt a Rólunk oldalon található címre: ha ismersz egy aktív budapesti közösséget, amit még nem listáztunk, szívesen felvesszük.",
          },
          {
            q: "Hol találok közösségeket Budapesten?",
            a: "A legegyszerűbb egy olyan gyűjtőoldalon kezdeni, amelyik kategória szerint rendezve mutatja az aktív budapesti klubokat. A Budapesti Közösségek pontosan ezt csinálja, és minden klubnál ott a közvetlen Instagram- vagy weboldal-link is.",
          },
        ],
      },
      {
        type: "p",
        text: "Kezdd itt: böngéssz kategória szerint, vagy ugorj egyenesen a teljes klublistára a Budapesti Közösségek oldalán.",
      },
    ],
  },
  {
    slug: "kezdobarat-sportklubok-budapesten-igy-ismerd-fel",
    title: "Kezdőbarát sportklubok Budapesten: így ismerd fel és csatlakozz",
    metaTitle: "Kezdőbarát sportklubok Budapesten",
    description:
      "Miből tudod megállapítani, hogy egy budapesti sportklub tényleg kezdőbarát-e, és konkrétan melyikhez csatlakozhatsz ingyen, közvetlen linkkel.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Nem minden klub egyformán kezdőbarát, még akkor sem, ha a leírásában ez szerepel. Szerencsére van néhány konkrét jel, amiből már a csatlakozás előtt, a klub Instagram- vagy Facebook-oldalát végignézve is meg lehet állapítani, tényleg befogadó közegre számíthatsz-e, vagy inkább egy régóta összeszokott, zárt csapatra.",
      },
      {
        type: "p",
        text: "Az útmutató két részből áll. Először végigvesszük, mire figyelj, ha magad akarod eldönteni egy klubról. Utána jön a konkrét lista: kilenc budapesti sportközösség, amelyik kezdőket is fogad, mindegyiknél a közvetlen linkkel.",
      },
      { type: "h2", text: "Mire figyelj a klub közösségi oldalán, mielőtt megjelennél?" },
      {
        type: "p",
        text: "Jó jel, ha a klub világosan kiírja a találkozási pontot, az időpontot, és azt, hogy kezdők is jöhetnek-e. Ha a posztokban rendszeresen szerepel olyan mondat, mint 'bárki csatlakozhat' vagy 'nem kell tapasztalat', az jó eséllyel azt jelzi, hogy a szervezők tudatosan gondoltak az újonnan érkezőkre.",
      },
      { type: "h2", text: "Miért számít, hogy van-e vegyes szintű csoport?" },
      {
        type: "p",
        text: "Ha egy klub megemlíti, hogy a tempót vagy a szintet a csoporthoz igazítják, az sokkal megbízhatóbb jel, mint egy általános 'mindenkit szeretettel várunk' szlogen. Ahol vegyes szintű csoport van, ott a szervezők eleve számolnak a kezdőkkel.",
      },
      { type: "h2", text: "Mit jelent, ha gyorsan válaszolnak egy privát üzenetre?" },
      {
        type: "p",
        text: "Mielőtt először elmennél, írj egy rövid üzenetet a klubnak. Az, hogy milyen gyorsan és milyen hangnemben válaszolnak, sokat elárul arról, mennyire aktívan törődnek az új érdeklődőkkel. Egy kezdőbarát klub általában örül a kérdésnek, és konkrétan válaszol. Ha csak egy általános linket kapsz vissza, az kevésbé jó jel.",
      },
      { type: "h2", text: "Kezdőbarát budapesti sportklubok, ahova ingyen csatlakozhatsz" },
      {
        type: "p",
        text: "Az alábbi közösségek mindegyike vagy kimondottan jelzi, hogy kezdőket is vár, vagy olyan formátumban működik, ahol a szintkülönbség nem okoz problémát. A linkek közvetlenül a klub saját oldalára visznek, tehát nem kell nálunk regisztrálnod.",
      },
      {
        type: "table",
        headers: ["Klub", "Sportág", "Költség", "Előzetes jelentkezés"],
        rows: [
          ["Mozaik Med közösségi futás", "Futás", "Ingyenes", "Részletek a közösségi oldalukon"],
          ["Run Crew Budapest", "Futás", "Ingyenes", "Nem kell"],
          ["Bridget Runners Budapest", "Futás, nőknek", "Ingyenes", "Igen, Straván"],
          ["Bikás Park Streetball", "Kosárlabda", "Ingyenes", "Nem kell"],
          ["Hot Girls Walk Club", "Séta, nőknek", "Ingyenes", "Nem kell"],
          ["Budapest Hikers", "Túra", "21 500-24 000 Ft", "Jellemzően igen"],
          ["Budapest Bike Polo", "Bike polo", "Kérdezd meg", "Érdemes szólni"],
          ["PickMeBall Club", "Pickleball", "Pályaköltség", "Igen"],
          ["Budapest Racquet Society", "Tenisz", "Pályaköltség", "Igen"],
        ],
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med közösségi futás",
            note: "Ingyenes közösségi futás minden kedden 18:00-tól, általában a Margitszigeten. Több tempócsoportban futnak, tehát nincs az a helyzet, hogy lemaradsz és utánad kell jönni. Szintfeltétel nincs, a részleteket a közösségi oldalaikon találod.",
            href: "https://mozaikmed.hu/",
          },
          {
            name: "Run Crew Budapest",
            note: "Magukat elsősorban közösségnek, másodsorban futóklubnak tartják, és ez a sorrend kezdőként sokat számít. Együtt futnak, majd együtt kávéznak vagy strandolnak utána, tehát ha a futás alatt nem jött szóba semmi, utána még van rá alkalom. Viszonylag friss csapat, ami azt is jelenti, hogy nincsenek évtizedes belső körök.",
            href: "https://www.instagram.com/the_runcrew/",
          },
          {
            name: "Bridget Runners Budapest",
            note: "Budapest első női futóklubja, havi naptár szerinti közös futásokkal, utána sokszor brunch-csal vagy közös programmal. A leírásuk kifejezetten kezdőbarátnak jelöli magát, és ingyenes. Ha nőként tartasz attól, hogy egy vegyes klubban túl gyors lesz a tempó, ez a legjobb kiindulópont.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Bikás Park Streetball",
            note: "Utcai kosárlabda a Bikás parki pályákon, ahol bárki beállhat egy spontán meccsbe. Azért kezdőbarát, mert a csapatok helyben állnak össze és folyamatosan cserélődnek, tehát egyetlen mondatba kerül a becsatlakozás. Tagdíjat és nevezést nem kérnek, felszerelést sem kell vinned.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "Hot Girls Walk Club Budapest",
            note: "Nők közössége, akik rendszeres közös sétákat szerveznek Budapesten. A séta a legkisebb belépési küszöbű mozgásforma: nem kell hozzá edzettség, felszerelés és átöltözés sem. Ha még a futóklub is soknak tűnik, ez az a formátum, ahol tényleg csak meg kell jelenni.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
          {
            name: "Budapest Hikers",
            note: "Nemzetközi közösség, amely havi rendszerességgel szervez vezetett túrákat Budapest környéki helyszínekre, minden szinten. Kezdőként azért jó, mert a túra hosszú, tehát természetesen alakul a beszélgetés, és mert nem neked kell útvonalat tervezned. A túrák nehézségét előre jelzik, így tudsz magadnak valót választani.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Budapest Bike Polo",
            note: "Kerékpáros pólóklub heti rendszerességű edzésekkel a Puskás Aréna melletti pályán. Külön kiírják, hogy kezdőket is szívesen látnak, ami ennél a sportágnál ritka. Mivel kevesen űzik itthon, szinte mindenki kezdőként érkezett valamikor, és jellemzően van kölcsönfelszerelés is.",
            href: "https://www.budapestbikepolo.hu/",
          },
          {
            name: "PickMeBall Club",
            note: "Budapesti pickleball közösség rendszeres edzésekkel és tornákkal, kezdőknek és haladóknak egyaránt. A pickleball itthon még új sportág, tehát a résztvevők többsége maga is nemrég kezdte, ami sokat old a kezdeti feszélyezettségen. Ütőt jellemzően lehet kölcsönözni, tehát nem kell előre vásárolnod.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
          {
            name: "Budapest Racquet Society",
            note: "Teniszközösség, amely közös játékalkalmakat és meccseket szervez minden szinten, saját pálya nélkül. Partnert és pályát nem neked kell keresned, a közösség hozza össze a párokat. Teniszhez ez a legnagyobb akadály.",
            href: "https://www.instagram.com/budapestracquetsociety/",
          },
        ],
      },
      { type: "h2", text: "Melyikkel kezdj, ha még sosem jártál sportközösségben?" },
      {
        type: "p",
        text: "A Mozaik Med futással vagy a Hot Girls Walk Clubbal, mert ezekre nem kell előre jelentkezni, nem kerülnek pénzbe, és felszerelés sem kell hozzájuk. Ha egyszer túl vagy az első alkalmon, onnantól sokkal könnyebb lesz egy pályás sportot is kipróbálni, ahol már írni kell valakinek előre.",
      },
      { type: "h2", text: "Mi van, ha konkrétan egy sportpartnert keresel, nem csapatot?" },
      {
        type: "p",
        text: "A fenti klubok nagy része csoportos formátum: megjelensz, és a csoport maga ad társaságot. Van viszont néhány sportág, például a tenisz, a padel, a squash vagy a pickleball, ahol konkrétan egy embert kell találnod, akivel lepályázol. Erre egy sportpartner-kereső platform is jó lehet.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "PályaPartner",
            note: "Ingyenes, magyar sportpartner-kereső, ahol a profilodhoz beállítod a sportágad, a szinted és a helyszínt, és a közeledben lévő játékosok közül választhatsz. Tizenhét sportágat fed le, a teniszen és a padelen túl futástól a kosárlabdáig, és a legtöbb felhasználója Budapesten van.",
            href: "https://www.palyapartner.hu/",
          },
          {
            name: "Playtomic",
            note: "Nemzetközi app, elsősorban padelhez és teniszhez: megmutatja a közeli pályákat és a nyitott, más játékosok által meghirdetett meccseket, amikhez csatlakozhatsz, ha hiányzik egy negyedik vagy egy ellenfél. Budapesten több padelklub is partnere, köztük a BUDAPADEL.",
            href: "https://playtomic.com/",
          },
        ],
      },
      {
        type: "p",
        text: "A különbség a klubokhoz képest az, hogy itt egy konkrét emberrel egyeztetsz egy konkrét időpontra. Ha inkább a rendszeres, visszatérő társaságot keresed, maradj a klubos formátumnál, mint a Budapest Racquet Society vagy a PickMeBall Club, ahol a közösség szervezi meg helyetted a párosítást.",
      },
      {
        type: "citation",
        text: "Running Club Check-In: tizenkét gyakorlati tipp, hogyan fogadj be új tagokat egy futóklubban",
        href: "https://runningclubcheckin.com/welcome-new-running-club-members/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Elég csak a klub leírását elolvasni, hogy tudjam, kezdőbarát-e?",
            a: "Nem feltétlenül. A leírás csak kiindulópont: a friss posztok hangneme és az, hogyan válaszolnak egy privát üzenetre, sokkal megbízhatóbb jelzés a tényleges hozzáállásról.",
          },
          {
            q: "Mi van, ha egy klub nem válaszol az üzenetemre?",
            a: "Ez önmagában nem feltétlenül rossz jel, de ha ismételten sem kapsz választ, érdemes inkább egy másik, aktívabban kommunikáló közösséget keresni a listánkban.",
          },
          {
            q: "Ingyenesek a kezdőbarát sportklubok Budapesten?",
            a: "A szabadtéri formák jellemzően igen: a futás, a séta és az utcai kosárlabda nem kerül semmibe. Ahol pálya kell, például teniszhez vagy pickleballhoz, ott a pályabérlet arányos részét szokták elosztani a résztvevők között.",
          },
          {
            q: "Kell felszerelést vinnem az első alkalomra?",
            a: "A futáshoz és a sétához csak cipő kell. Az utcai kosárlabdához semmi. A pickleballhoz és a bike polóhoz jellemzően van kölcsönfelszerelés, de ezt érdemes előre megkérdezni a klubtól.",
          },
          {
            q: "Hol találok konkrétan egy sportpartnert, nem csapatot, Budapesten?",
            a: "Egy sportpartner-kereső appal, mint a PályaPartner vagy a Playtomic, ahol a szinted és a helyszíned alapján közvetlenül egy játékossal egyeztetsz.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes, kategória szerint böngészhető sportklub-lista a Budapesti Közösségek oldalán érhető el, regisztráció nélkül.",
      },
    ],
  },
  {
    slug: "budapesti-kozossegkereso-oldalak-kulfoldieknek",
    title: "Budapesti közösségkereső oldalak külföldieknek, összehasonlítva",
    metaTitle: "Közösségkereső oldalak Budapesten külföldieknek",
    description:
      "Meetup, Facebook, InterNations vagy Instagram? Végigvesszük, melyik platformon mit találsz, ha frissen költöztél Budapestre és angolul beszélő közösséget keresel.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-13",
    updatedAt: "2026-09-13",
    body: [
      {
        type: "p",
        text: "Ha most költöztél Budapestre, azt fogod látni, hogy a közösségi élet öt különböző felületre van szétszórva, és mindegyik mást tud. Van, ahol angolul beszélnek, de fizetni kell, és van, ahol ingyenes minden, de csak magyarul megy a szervezés. Ez a lista végigveszi, melyik platformon mit érdemes keresni.",
      },
      {
        type: "p",
        text: "Fontos különbség az általános közösségkereséshez képest: külföldiként a nyelv és a belépési küszöb sokkal többet számít, mint a kínálat mérete. Egy húszezer tagú magyar nyelvű csoport kevesebbet ér, mint egy negyvenfős, ahol angolul is szólnak hozzád.",
      },
      { type: "h2", text: "Melyik platformon mit találsz?" },
      {
        type: "table",
        headers: ["Platform", "Nyelv", "Ingyenes?", "Mire jó"],
        rows: [
          ["Meetup", "Főleg angol", "Böngészés igen", "Visszatérő, heti eseményekre"],
          ["Facebook csoportok", "Vegyes", "Igen", "Gyakorlati kérdésekre, lakhatásra"],
          ["InterNations", "Angol", "Részben", "Formálisabb networkingre"],
          ["Instagram", "Vegyes", "Igen", "Kisebb, informális csapatokra"],
          ["Budapesti Közösségek", "Magyar felület", "Igen", "Egy helyen átlátni a kínálatot"],
        ],
      },
      { type: "h2", text: "A platformok részletesen" },
      {
        type: "clublist",
        items: [
          {
            name: "Meetup",
            note: "Külföldiként ez a legkézenfekvőbb kiindulópont, mert Budapesten a Meetup-csoportok többsége eleve angolul szervez. A nagy előnye a rendszeresség: a csoportok ismétlődő eseményeket hirdetnek, tehát beállhatsz egy heti ritmusba. Hátránya, hogy a kapcsolatfelvétel a platform belső üzenetküldőjén megy, és sok csoport évek óta inaktívan áll a listán, tehát mindig nézd meg, mikor volt az utolsó esemény.",
            href: "https://www.meetup.com/cities/hu/budapest/",
          },
          {
            name: "Facebook csoportok",
            note: "Itt a legnagyobb a tömeg, és itt a legzajosabb. A budapesti expat csoportok elsősorban gyakorlati kérdésekre jók: albérlet, ügyintézés, orvoskeresés, használt bútor. Közösségi programot is hirdetnek bennük, de az elvész a napi ötven poszt között. Érdemes a keresőt használni konkrét kifejezésre, nem görgetni. Csoportba lépni jellemzően pár kérdés megválaszolásával lehet.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
          {
            name: "InterNations",
            note: "Ez a formálisabb, networking felé hajló véglet. Az eseményei szervezettek, gyakran bárban vagy étteremben zajlanak, és nagyrészt dolgozó, hosszabb távra érkező külföldiek járnak rájuk. Aki szakmai kapcsolatokat is építene, annak ez a leghatékonyabb. Aki viszont laza, hobbi alapú társaságot keres, annak drága és kissé merev lehet, mert a tartalom jelentős része fizetős tagsághoz kötött.",
            href: "https://www.internations.org/budapest-expats",
          },
          {
            name: "Instagram",
            note: "A budapesti kis közösségek nagy része ma már kizárólag itt él. Futóklubok, sétálós csapatok, társasjátékos esték: sokuknak nincs weboldala, se Meetup-oldala, csak egy Instagram-fiókja, ahol a sztorikban hirdetik a következő alkalmat. Ez a legfrissebb forrás, viszont a legnehezebben kereshető, mert hashtag alapján kell vadászni, és a múltbeli eseményeket nem archiválja senki.",
            href: "https://www.instagram.com/explore/tags/budapestcommunity/",
          },
          {
            name: "Budapesti Közösségek",
            note: "Ez a mi listánk, és azért készült, mert a fenti négy platformot külön-külön kell végigböngészni. Egy helyen gyűjti össze az aktív budapesti közösségeket kategória szerint, mindegyiknél ott a saját Instagram- vagy weboldal-linkjük. A felület magyar nyelvű, viszont sok listázott közösség angolul működik, és ezt a leírásuk jelzi. Ingyenes, és nem kell hozzá regisztrálni.",
            href: "https://www.sociallybudapest.hu/klubok",
          },
        ],
      },
      { type: "h2", text: "Melyikkel kezdd, ha egy hete vagy itt?" },
      {
        type: "p",
        text: "Kezdd a Meetuppal, mert ott a legkisebb a súrlódás: angolul van, látod az időpontot, és látod, hányan mennek. Ha két hét alatt nem találsz semmit, ami tetszik, akkor váltsd az Instagramot, mert a kisebb és lazább csapatok ott vannak. A Facebookot hagyd a praktikus ügyekre, ne a barátkozásra.",
      },
      {
        type: "citation",
        text: "InterNations: Budapest expat közösségi útmutató",
        href: "https://www.internations.org/budapest-expats",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell magyarul tudni egy budapesti közösséghez csatlakozni?",
            a: "A legtöbb esetben nem. A nyelvcsere, társasjáték és túrázó közösségek jelentős része angolul működik, és a sportközösségeknél sokszor nincs is szükség sok beszédre. A klub saját oldalán jellemzően jelzik, milyen nyelven megy a szervezés.",
          },
          {
            q: "Melyik platform a legolcsóbb?",
            a: "A Facebook, az Instagram és a Budapesti Közösségek használata ingyenes. A Meetupon a böngészés és a csatlakozás ingyenes, egyes események viszont kérhetnek helyszíni hozzájárulást. Az InterNations tartalmának egy része fizetős tagsághoz kötött.",
          },
          {
            q: "Mennyi idő, mire tényleg megismersz valakit?",
            a: "Reálisan három vagy négy alkalom ugyanannál a csoportnál. Az első alkalom szinte mindig kínos, a második már ismerős arcokat hoz. Ezért éri meg rendszeres eseményt választani egyszeri program helyett.",
          },
        ],
      },
    ],
  },
  {
    slug: "egyedul-is-latogathato-sportok-budapesten",
    title: "Egyedül is látogatható sportok Budapesten: kezdő útmutató",
    metaTitle: "Egyedül is látogatható sportok Budapesten",
    description:
      "Nem minden sportba lehet ugyanolyan könnyen egyedül beállni. Végigvesszük sportáganként, hol nem tűnsz fel kezdőként, és mit kell vinned az első alkalomra.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A legtöbb tanács arról szól, hogyan válassz közösséget. Ez az útmutató másról szól: arról, hogy maga a sportág mennyire engedi meg, hogy egyedül állj be. Mert ez sportáganként nagyon eltér, és sokkal többet számít, mint gondolnád.",
      },
      {
        type: "p",
        text: "A kulcskérdés mindig ugyanaz: ha egyedül érkezel, kell-e bárkit megkérned bármire ahhoz, hogy elkezdj sportolni? Ahol a válasz nem, ott könnyű dolgod lesz. Ahol párt vagy csapatot kell találni, ott az első alkalom nehezebb.",
      },
      { type: "h2", text: "Mennyire könnyű egyedül beállni?" },
      {
        type: "table",
        headers: ["Sportág", "Egyedül beállni", "Kell hozzá felszerelés", "Beszélned kell?"],
        rows: [
          ["Futás", "Nagyon könnyű", "Cipő", "Alig"],
          ["Túrázás", "Nagyon könnyű", "Cipő, víz", "Amennyit szeretnél"],
          ["Közös séta", "Nagyon könnyű", "Semmi", "Ez maga a program"],
          ["Utcai kosárlabda", "Könnyű", "Semmi", "Egy mondat"],
          ["Pickleball", "Közepes", "Kölcsönözhető", "Igen, párt kell"],
          ["Tenisz", "Nehezebb", "Ütő", "Igen, partner kell"],
          ["Bike polo", "Közepes", "Bringa, kölcsön is", "Igen"],
        ],
      },
      { type: "h2", text: "Futás: a legkisebb belépési küszöb" },
      {
        type: "p",
        text: "A futóklub azért a legegyszerűbb kezdés, mert nincs benne holtidő. Megérkezel, elindultok, és futás közben nem elvárás a társalgás. Ha valaki melléd ér, beszélgettek, ha nem, akkor sem furcsa. A legtöbb budapesti futóklub külön jelzi, ha több tempócsoportban indul, tehát nem kell attól tartanod, hogy lemaradsz.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med közösségi futás",
            note: "Ingyenes közösségi futás minden kedden 18:00-tól, általában a Margitszigeten. Szintfeltétel nincs, több tempócsoportban futnak, így kezdők és tapasztaltak is jöhetnek: tipikusan az a fajta alkalom, ahova az első alkalommal is nyugodtan mehetsz.",
            href: "https://www.instagram.com/mozaikmed/",
          },
          {
            name: "Run Crew Budapest",
            note: "Magukat elsősorban közösségnek, másodsorban futóklubnak tartják. Együtt futnak, majd együtt kávéznak vagy strandolnak utána, tehát ha a futás után is maradna kedved beszélgetni, itt erre külön van alkalom.",
            href: "https://www.instagram.com/the_runcrew/",
          },
        ],
      },
      { type: "h2", text: "Túrázás és séta: ahol az idő dolgozik neked" },
      {
        type: "p",
        text: "A túra azért működik jól kezdőként, mert hosszú. Egy háromórás túrán nincs az a kínos csend, ami egy egyórás programon van, egyszerűen mert van idő természetesen szóba elegyedni. Ráadásul van közös téma, hiszen ugyanazt az útvonalat járjátok.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Hikers",
            note: "Nemzetközi közösség, amely havi rendszerességgel szervez vezetett túrákat Budapest környéki helyszínekre. Minden szinten fogadnak túrázókat, és mivel vezetett programokról van szó, nem neked kell útvonalat terveznod.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Hot Girls Walk Club Budapest",
            note: "Nők közössége, akik rendszeres közös sétákat szerveznek Budapesten. A séta a legalacsonyabb belépési küszöbű formátum: felszerelés és edzettség sem kell hozzá, a program maga a beszélgetés.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
        ],
      },
      { type: "h2", text: "Labdajátékok: itt kell egy mondatot kimondanod" },
      {
        type: "p",
        text: "Az utcai kosárlabda a legnyitottabb labdajáték, mert a pályán jellemzően folyamatosan cserélődnek a csapatok. Egyetlen mondat kell hozzá, hogy beszállhatsz-e a következő meccsbe. A teniszhez és a pickleballhoz viszont partner kell, tehát ott érdemes olyan közösséget keresni, amelyik maga szervezi a párokat.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Bikás Park Streetball",
            note: "Utcai kosárlabda közösség a Bikás parki pályákon, ahol bárki csatlakozhat egy spontán meccshez. Nincs nevezés és nincs tagdíj, a pálya adott, a csapatok pedig helyben állnak össze.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "PickMeBall Club",
            note: "Budapesti pickleball közösség rendszeres edzésekkel és tornákkal, kezdőknek és haladóknak egyaránt. Mivel a pickleball itthon még új sportág, a legtöbb résztvevő maga is kezdő volt nemrég, ami sokat old a helyzeten.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
          {
            name: "ChempZ",
            note: "Ingyenes pálya- és meccskereső alkalmazás, amivel a közeledben találhatsz pályákat és játékostársakat bármilyen sportághoz. Akkor hasznos, ha konkrét meccset keresel egy adott estére, és fiók nélkül is böngészhető.",
            href: "https://chempz.hu/",
          },
        ],
      },
      { type: "h2", text: "Mennyit érdemes mozogni egyáltalán?" },
      {
        type: "p",
        text: "Az Egészségügyi Világszervezet felnőtteknek heti legalább 150 perc közepes intenzitású mozgást javasol. Ez a gyakorlatban két vagy három közösségi alkalom hetente, ami pont az a ritmus, amiben a legtöbb budapesti klub működik.",
      },
      {
        type: "citation",
        text: "WHO: fizikai aktivitásra vonatkozó ajánlások",
        href: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik sporttal kezdjem, ha nagyon félek egyedül elmenni?",
            a: "Közös sétával vagy futással. Mindkettőnél elindul a program abban a percben, ahogy megérkezel, tehát nincs az az ácsorgós, bemutatkozós szakasz, ami a legtöbb embert visszatartja.",
          },
          {
            q: "Kell előre jelentkeznem?",
            a: "Sportágtól függ. A szabadtéri futásokra és a streetball pályára jellemzően nem, a teniszhez, pickleballhoz és a vezetett túrákhoz viszont általában igen, mert ott pályát vagy létszámot kell tervezni.",
          },
          {
            q: "Mi van, ha nagyon rossz formában vagyok?",
            a: "A közösségi alkalmak nem edzések. A legtöbb futóklub több tempócsoportot indít, a túrák nehézségét pedig előre jelzik. A közös séta gyakorlatilag bármilyen formában vállalható.",
          },
        ],
      },
    ],
  },
  {
    slug: "mit-kinalnak-a-budapesti-hobbi-sportklubok",
    title: "Mit kínálnak valójában a budapesti hobbi sportklubok?",
    metaTitle: "Mit kínálnak a budapesti hobbi sportklubok?",
    description:
      "Mennyibe kerül, mit kell vinni, mi történik az első alkalmon, és mit nem adnak meg. Reális elvárások a budapesti hobbi sportközösségekről.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-13",
    updatedAt: "2026-09-13",
    body: [
      {
        type: "p",
        text: "Sokan azért nem mennek el egy hobbi sportklubba, mert fogalmuk sincs, mibe csöppennek. Fizetni kell? Lesz edző? Kinevetnek, ha rosszul csinálom? Ez az útmutató végigveszi, mit kapsz valójában, és mit nem.",
      },
      {
        type: "p",
        text: "Fontos tisztázni a kiindulópontot: a hobbi sportklub nem edzőterem és nem sportegyesület. Valahol a kettő között van, ezért általában olcsóbb és lazább, mint amire számítasz.",
      },
      { type: "h2", text: "Mit kapsz egy hobbi sportklubtól?" },
      {
        type: "list",
        items: [
          "Fix időpontot és helyszínt, tehát nem neked kell szervezned",
          "Társaságot, akik ugyanabban az időben ugyanoda járnak",
          "Alacsony vagy nulla költséget, mert a legtöbb közösség nem kér tagdíjat",
          "Belépési pontot egy sportághoz, amit egyedül nem próbálnál ki",
          "Gyakran közös programot a sport után, kávét vagy sört",
        ],
      },
      { type: "h2", text: "Mit nem kapsz meg?" },
      {
        type: "list",
        items: [
          "Személyre szabott edzéstervet, mert ez nem személyi edzés",
          "Garantált fejlődést, mert nem teljesítményközpontú a dolog",
          "Felszerelést minden esetben, bár sok helyen van kölcsön",
          "Versenyeztetést, hacsak a klub külön nem jelzi",
          "Igazolást vagy tagsági kártyát, mert jellemzően nincs formális tagság",
        ],
      },
      { type: "h2", text: "Mennyibe kerül?" },
      {
        type: "p",
        text: "A budapesti hobbi sportközösségek jelentős része teljesen ingyenes, különösen a szabadtéri formák: futás, séta, utcai kosárlabda, túra. Ahol pálya kell, ott jellemzően a pályabérlet arányos részét osztjátok el egymás között. Tagdíj a legtöbb helyen nincs, és ahol van, azt a klub a saját oldalán feltünteti.",
      },
      {
        type: "table",
        headers: ["Típus", "Tipikus költség", "Miért"],
        rows: [
          ["Szabadtéri futás, séta", "Ingyenes", "Nincs helyszínköltség"],
          ["Utcai kosárlabda", "Ingyenes", "Közterületi pálya"],
          ["Vezetett túra", "Ingyenes vagy utazás ára", "A túravezető jellemzően önkéntes"],
          ["Pályás sport", "Osztott pályabérlet", "A pályát fizetni kell"],
          ["Társasjáték-est", "Fogyasztás", "A helyszín jellemzően bár vagy kávézó"],
        ],
      },
      { type: "h2", text: "Mi történik az első alkalmon?" },
      {
        type: "p",
        text: "A reális forgatókönyv: megérkezel, valaki köszön, megkérdezi a neved, aztán elkezdődik a program. Nincs bemutatkozókör és nincs szintfelmérés. A legtöbb ember nem fog rád különösebben figyelni, és ez jó hír.",
      },
      {
        type: "p",
        text: "Az első alkalom szinte mindig kicsit kellemetlen. A második már nem, mert lesz két ismerős arc. Ezért érdemes eleve úgy odamenni, hogy legalább háromszor kipróbálod, mielőtt eldöntöd, hogy való-e neked.",
      },
      { type: "h2", text: "Miért éri meg a sportnál többet is nézni benne?" },
      {
        type: "p",
        text: "A rendszeres, személyes kapcsolatok mérhetően jót tesznek az egészségnek, és a hobbi sportklub pont ilyet ad: ugyanazokat az embereket látod hetente, minimális szervezési erőfeszítéssel. Ez felnőttként meglepően nehezen pótolható máshonnan.",
      },
      {
        type: "citation",
        text: "Harvard Health: a szoros kapcsolatok egészségügyi hatásai",
        href: "https://www.health.harvard.edu/staying-healthy/the-health-benefits-of-strong-relationships",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell tagdíjat fizetni egy budapesti hobbi sportklubban?",
            a: "A legtöbb esetben nem. A szabadtéri közösségek jellemzően ingyenesek, a pályás sportoknál pedig a pályabérletet szokták elosztani a résztvevők között. Ha egy klubnak van díja, azt a saját oldalán tünteti fel.",
          },
          {
            q: "Lesz edző, aki megmutatja, hogyan kell?",
            a: "Ritkán. Valaki jellemzően elmagyarázza az alapokat, de nem számíthatsz strukturált oktatásra. Ha erre van szükséged, keress külön kezdő kurzust.",
          },
          {
            q: "Mi van, ha nem tetszik?",
            a: "Nem mész többet. Mivel a legtöbb közösségnél nincs formális tagság és nincs elköteleződés, semmit nem kell lemondanod. Emiatt nyugodtan kipróbálhatsz többet is párhuzamosan.",
          },
        ],
      },
    ],
  },
  {
    slug: "budapesti-kozossegek-regisztracio-nelkul",
    title: "Hogyan találj budapesti közösséget regisztráció nélkül?",
    metaTitle: "Budapesti közösségek regisztráció nélkül",
    description:
      "A legtöbb közösségkereső oldalhoz fiók kell. Megmutatjuk, hol lehet regisztráció nélkül böngészni, és melyik budapesti klubot éred el fiók nélkül is.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Közösséget keresel Budapesten, rákattintasz az első találatra, és rögtön egy regisztrációs űrlap fogad. Email, jelszó, profilkép, érdeklődési körök. Mire végigérsz, elment a kedved az egésztől. Ez az útmutató arról szól, hogyan lehet ezt kikerülni.",
      },
      {
        type: "p",
        text: "A regisztráció időbe kerül, ráadásul egy új fiók új adatbázis, ahol ott van az email-címed, és onnantól kapod a hírleveleket is. Ha csak annyit szeretnél megtudni, van-e Budapesten kezdőbarát futóklub, ez aránytalanul nagy ár.",
      },
      { type: "h2", text: "Melyik platformhoz kell fiók?" },
      {
        type: "p",
        text: "Érdemes két dolgot szétválasztani: a böngészéshez kell-e fiók, és a kapcsolatfelvételhez kell-e. A kettő gyakran nem ugyanaz.",
      },
      {
        type: "table",
        headers: ["Platform", "Böngészéshez kell fiók?", "Kapcsolatfelvételhez kell fiók?"],
        rows: [
          ["Facebook csoportok", "Jellemzően igen", "Igen"],
          ["Meetup", "Részben, korlátozottan", "Igen, a jelentkezéshez"],
          ["InterNations", "Részben", "Igen"],
          ["Instagram", "Korlátozottan", "Igen, az üzenethez"],
          ["Budapesti Közösségek", "Nem", "A klub saját csatornáján múlik"],
        ],
      },
      {
        type: "p",
        text: "Az utolsó sor fontos, és nem akarjuk szebbnek mutatni a valóságnál. Nálunk a böngészéshez tényleg nem kell semmi. Viszont ha egy klub csak Instagramon van jelen, akkor ahhoz, hogy üzenj nekik, mégis kelleni fog egy Instagram-fiók. Ezért gyűjtöttük külön össze azokat, amelyeknél ez sem szükséges.",
      },
      { type: "h2", text: "Miért jobb, ha nem kell regisztrálni?" },
      {
        type: "list",
        items: [
          "Gyorsabb, mert két perc alatt átlátod a kínálatot, nem húsz alatt",
          "Kevesebb személyes adatot adsz ki egy olyan szolgáltatásnak, amit talán egyszer használsz",
          "Nem kapsz hírlevelet olyantól, akitől nem kértél",
          "Meg tudod nézni, van-e egyáltalán neked való, mielőtt bármit megosztanál magadról",
          "Nem kell jelszót kitalálnod és tárolnod egy újabb helyre",
        ],
      },
      {
        type: "p",
        text: "Adatvédelmi oldala is van: az európai adatvédelmi szabályozás adattakarékossági elve is arról szól, hogy csak annyi személyes adatot kérjenek el, amennyi a célhoz feltétlenül szükséges. Egy klublista böngészéséhez pedig semennyi nem szükséges.",
      },
      {
        type: "citation",
        text: "GDPR 5. cikk: az adatkezelés elvei, köztük az adattakarékosság",
        href: "https://gdpr-info.eu/art-5-gdpr/",
      },
      { type: "h2", text: "Budapesti közösségek, amiket fiók nélkül is elérsz" },
      {
        type: "p",
        text: "Ezeknek saját weboldaluk van, tehát a programjaikat meg tudod nézni, és a kapcsolatfelvételhez sem kell közösségimédia-fiók.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Hikers",
            note: "Nemzetközi túraközösség, amely havi rendszerességgel szervez vezetett túrákat Budapest környéki helyszínekre, minden szinten. A túrák időpontja és útvonala a saját weboldalukon olvasható, és emailen is elérhetők, tehát a teljes folyamat végigvihető bármilyen közösségi oldal nélkül.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Túrázók Baráti Köre",
            note: "Természetjáró egyesület rendszeres közös túrákkal minden szintű túrázónak. A turakor.hu-n fent van a túranaptár és a túravezetők elérhetősége, tehát előre látod, mikor hova indulnak, és kit kereshetsz konkrét kérdéssel.",
            href: "https://turakor.hu/",
          },
          {
            name: "I Bike Budapest (Kerékpárosklub)",
            note: "2002 óta működő kerékpáros érdekvédelmi egyesület, amely klubesteket, bringás reggeliket és tagi programokat szervez. A weboldaluk teljes értékű hírforrás a budapesti kerékpáros eseményekről, és a kapcsolati adataik is nyilvánosak rajta.",
            href: "https://kerekparosklub.hu/",
          },
          {
            name: "Toastmasters Magyarország",
            note: "Nyilvános beszéd és vezetői készségfejlesztő klubok hálózata Budapesten és országszerte. A toastmasters.hu listázza a klubokat és a találkozóik helyszínét, a legtöbb klubnál pedig vendégként is be lehet ülni egy alkalomra, előzetes regisztráció nélkül.",
            href: "https://toastmasters.hu/klubok/",
          },
          {
            name: "ChempZ",
            note: "Ingyenes sportpálya- és meccskereső, amivel a közeledben találhatsz pályákat és játékostársakat. Kifejezetten azért került ebbe a listába, mert fiók nélkül is böngészhető, tehát meg tudod nézni, van-e a környékeden pálya, mielőtt bármit létrehoznál.",
            href: "https://chempz.hu/",
          },
          {
            name: "Latinfo",
            note: "Latin táncos események gyűjtőoldala Budapesten: salsa, bachata és egyéb social dance alkalmak egy helyen. Az eseménynaptár szabadon böngészhető, és mivel a legtöbb social dance estre egyszerűen be lehet sétálni, a részvételhez sem kell előre jelentkezni.",
            href: "https://latinfo.hu/events/",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "Csütörtök esténként a XIII. kerületi Visegrádi utcában, ahova se regisztráció, se fiók nem kell: egyszerűen bemész, és a játékmesterek leültetnek egy asztalhoz. Az esetleges elmaradásokat a Facebook-oldalukon jelzik, de azt fiók nélkül is meg tudod nézni.",
            href: "/klub/anduril-tarsasjatek-klub",
          },
          {
            name: "Gyémánt Út angol nyelvű meditáció",
            note: "Csütörtökönként 19 órakor a Rózsák terén, előzetes jelentkezés nélkül. Újonnan érkezőknek érdemes 18:30-ra menni egy rövid bevezetőre, az időpontokat a központ saját honlapján is látod.",
            href: "/klub/gyemant-ut-angol-meditacio",
          },
        ],
      },
      { type: "h2", text: "Így keress fiók nélkül, lépésről lépésre" },
      {
        type: "list",
        items: [
          "Böngéssz kategória szerint, és szűkíts arra, ami tényleg érdekel",
          "Nézd meg a klub leírásában, milyen nyelven működik és van-e szintfeltétel",
          "Ellenőrizd, van-e saját weboldala, mert akkor fiók nélkül is írhatsz nekik",
          "Ha csak Instagramon van, döntsd el, megéri-e a fiók, vagy keress alternatívát",
          "Az első alkalomra ne jelentkezz be sehova, csak menj el és nézd meg",
        ],
      },
      { type: "h2", text: "Kinek való ez a megközelítés?" },
      {
        type: "p",
        text: "Elsősorban annak, aki most érkezett a városba, és még csak tájékozódik. Frissen költözött külföldieknek, digitális nomádoknak és azoknak a budapestieknek, akik évek után szeretnének újra közösségbe járni. Mindhárom csoportnak jól jön, ha előbb látja a kínálatot, és csak utána köteleződik el bármi mellett.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Tényleg nem kell regisztrálni a Budapesti Közösségek használatához?",
            a: "Nem. A teljes lista böngészhető és kereshető fiók nélkül, és nem kérünk email-címet sem. Ha viszont egy klub csak Instagramon érhető el, ahhoz, hogy nekik írj, kelleni fog egy Instagram-fiók, mert ez már az ő csatornájuk.",
          },
          {
            q: "Ingyenes is, vagy csak regisztrációmentes?",
            a: "Mindkettő. A böngészés ingyenes, és az is ingyenes, ha egy klub fel szeretne kerülni a listára. A listázott közösségek nagy része szintén nem kér tagdíjat, ahol pedig van díj, azt a klub a saját oldalán tünteti fel.",
          },
          {
            q: "Angolul is működik, ha nem beszélek magyarul?",
            a: "A felület magyar nyelvű, viszont sok listázott közösség angolul működik, és ezt a leírásuk jelzi. A nyelvcsere, társasjáték és túraközösségek jelentős része nemzetközi társaságot vár.",
          },
          {
            q: "Honnan tudom, hogy egy klub még aktív?",
            a: "Minden klubnál ott van a saját Instagram- vagy weboldal-linkje. Ott látod, mikor posztoltak utoljára, ami a legmegbízhatóbb jelzés. A listát folyamatosan frissítjük, de a klub saját csatornája mindig naprakészebb.",
          },
        ],
      },
    ],
  },
  {
    slug: "turaklubok-budapesten-kezdoknek",
    title: "Túraklubok Budapesten: hova csatlakozz, ha kezdő vagy?",
    metaTitle: "Túraklubok és túracsoportok Budapesten kezdőknek",
    description:
      "Budapesti túracsoportok és túraklubok, ahol vezetett túrákra mehetsz minden szinten, plusz mit vigyél az első alkalomra és hogyan válassz nehézséget.",
    kind: "listicle",
    category: "Túra / Természetjárás",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "A túrázás az egyik legkönnyebb módja annak, hogy egyedül csatlakozz egy csoporthoz. Órákig tart, közben végig van min menni és miről beszélni, és senkinek nem tűnik fel, ha az első fél órát csendben töltöd. Ez kezdőként sokat számít.",
      },
      {
        type: "p",
        text: "A másik előnye, hogy Budapestről indulva rengeteg útvonal elérhető tömegközlekedéssel. Nem kell autó, és nem kell egész napot rászánni, ha nem akarsz. A budai hegyek a város részei.",
      },
      { type: "h2", text: "Budapesti túraközösségek, ahova kezdőként is mehetsz" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Hikers",
            note: "Nemzetközi közösség, amely havi rendszerességgel szervez vezetett túrákat Budapest környéki helyszínekre. Minden szinten fogadnak túrázókat, és mivel vezetett programokról van szó, nem neked kell térképet olvasnod vagy útvonalat tervezned. A kommunikáció angolul megy, tehát akkor is jó választás, ha nem beszélsz magyarul. Az időpontokat és a találkozási pontot a saját weboldalukon teszik közzé.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Túrázók Baráti Köre",
            note: "Természetjáró egyesület rendszeres közös túrákkal, minden szintű túrázónak. A turakor.hu-n fent van a túranaptár, tehát hetekre előre látod, mikor hova indulnak, és ki vezeti az adott túrát. Egyesületként strukturáltabban működik, mint egy laza baráti társaság, ami kezdőként inkább előny: tudod, mire számíts, és van kihez fordulni kérdéssel.",
            href: "https://turakor.hu/",
          },
          {
            name: "Just Connect",
            note: "Offline közösségi eseménysorozat, amely hegyi túrákkal és laza összejövetelekkel hoz össze nyitott embereket. Itt a túra főleg ürügy az ismerkedésre, tehát ha kifejezetten azért mennél, hogy embereket ismerj meg, ez a leginkább erre kihegyezett a három közül. A programjaikat a saját oldalukon és Instagramon hirdetik.",
            href: "https://justconnect.hu/",
          },
          {
            name: "Gradient Hiking",
            note: "Önkéntesek által szervezett túracsoport, amely nagyjából 1-2 hetente hétvégén indul a Pilisbe, a Börzsönybe vagy a Budai-hegységbe. A nehézség változó, a könnyebb sétától a 20 km feletti, komoly szintemelkedésű túrákig, ezért mindig nézd meg a kiírásban a távot. Nyáron Normafáról induló naplementés éjszakai túrák is vannak. A részvétel ingyenes, csak a tömegközlekedést fizeted, a túrákat Meetupon hirdetik.",
            href: "https://www.meetup.com/gradient-hiking/",
          },
        ],
      },
      { type: "h2", text: "Mit vigyél az első túrára?" },
      {
        type: "list",
        items: [
          "Bakancs vagy megbízható talpú edzőcipő, a budai hegyekben sok a kő",
          "Legalább másfél liter víz, nyáron több",
          "Réteges öltözék, mert a hegyen mindig hidegebb van, mint a városban",
          "Valami harapnivaló, mert megállni enni nem szégyen",
          "Feltöltött telefon, a térkép és a kapcsolattartás miatt",
        ],
      },
      { type: "h2", text: "Honnan tudod, hogy egy túra nem lesz túl nehéz?" },
      {
        type: "p",
        text: "A legtöbb közösség előre kiírja a táv hosszát és a szintemelkedést. A táv önmagában keveset mond, a szintemelkedés sokkal többet. Kezdőként a tíz kilométer alatti, 300 méter szintemelkedés alatti túrák a biztonságosak.",
      },
      {
        type: "p",
        text: "Ha bizonytalan vagy, írj a szervezőnek. Egy jó túravezető örül a kérdésnek, és őszintén megmondja, ha az adott útvonal nem kezdőknek való. Az útvonalakat egyébként előre is megnézheted a Magyar Természetjáró Szövetség térképes adatbázisában.",
      },
      {
        type: "citation",
        text: "Természetjáró: a Magyar Természetjáró Szövetség túraútvonal-adatbázisa",
        href: "https://www.termeszetjaro.hu/",
      },
      { type: "h2", text: "Egyesület vagy laza csoport?" },
      {
        type: "p",
        text: "A budapesti túraközösségek két nagy csoportba sorolhatók. Az egyik a természetjáró egyesületek köre: ezek többnyire a Magyar Természetjáró Szövetség tagszervezetei, rendszeres túranaptárral, képzett túravezetőkkel, és sokszor évtizedes múlttal. A másik a laza, online szerveződő csoportoké, például a Meetupon vagy Facebookon, ahol nincs tagság, csak egy-egy túrára jelentkezel.",
      },
      {
        type: "list",
        items: [
          "Egyesület: kiszámítható programok, tapasztalt vezetők, idősebb és vegyes korosztály, néha éves tagdíj, ami kedvezményeket is ad",
          "Laza csoport: kötöttség nélkül kipróbálható, jellemzően fiatalabb, sokszor angol nyelvű társaság, de a programok jobban függenek a szervezőtől",
          "Kezdőként a laza csoport alacsonyabb belépési küszöböt jelent, ha viszont rendszeresen túráznál, egy egyesület hosszabb távon stabilabb közösség",
        ],
      },
      {
        type: "p",
        text: "Ha egyesületet keresel a közeledben, az MTSZ tagszervezeti térképén kerület és település szerint böngészhetsz. Jó kipróbálási alkalom a Kéktúrázás Napja is: ilyenkor az ország sok pontján indulnak ingyenes, vezetett túrák az Országos Kéktúra szakaszain, 2026-ban körülbelül 3800-an regisztráltak a 143 vezetett szakaszra.",
      },
      {
        type: "citation",
        text: "Magyar Természetjáró Szövetség: tagszervezetek térképe",
        href: "https://www.mtsz.org/tagszervezetek",
      },
      {
        type: "citation",
        text: "MTSZ: egy nap alatt 50 ezer kilométert gyalogoltak a Kéktúrázás Napjának résztvevői",
        href: "https://www.mtsz.org/hir/egy-nap-alatt-50-ezer-km-t-gyalogoltak-a-kekturazas-napjanak-resztvevoi",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell fizetni egy budapesti túraközösség túrájáért?",
            a: "A túravezetés jellemzően ingyenes, mert a túravezetők önkéntesek. Ami költség felmerül, az az odautazás, tehát jellemzően egy tömegközlekedési jegy vagy bérlet ára.",
          },
          {
            q: "Kell előre jelentkezni?",
            a: "A vezetett túrákra általában igen, mert a szervezők tudni akarják a létszámot. Ez jellemzően egy rövid üzenet vagy egy űrlap, nem bonyolult regisztráció.",
          },
          {
            q: "Mi van, ha nem bírom a tempót?",
            a: "A jól szervezett túrákon van seprűs, aki hátul megy, és senkit nem hagynak le. Ha ez fontos neked, kérdezd meg előre, mert nem minden csoport dolgozik így.",
          },
          {
            q: "Egyedül is mehetek, vagy kell valakit vinnem?",
            a: "Egyedül is mehetsz, sőt a résztvevők jelentős része egyedül érkezik. A túra hossza miatt ez az egyik legkönnyebben egyedül vállalható közösségi program.",
          },
        ],
      },
    ],
  },
  {
    slug: "noi-kozossegek-budapesten",
    title: "Női közösségek Budapesten: 4 csapat, ahol könnyű ismerkedni",
    metaTitle: "Női közösségek Budapesten",
    description:
      "Közös séták, futás, beszélgetős estek. Négy budapesti női közösség, ahova egyedül is elmehetsz, és mindegyiknél ott a közvetlen link.",
    kind: "listicle",
    category: "Női közösség",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Felnőttként barátkozni nehezebb, mint bárki bevallaná. Az iskola és az egyetem után megszűnik az a közeg, ahol hetente ugyanazokkal találkozol, és ismerkedni onnantól tudatos döntés kérdése lesz. A női közösségek pontosan erre a hiányra épültek.",
      },
      {
        type: "p",
        text: "Ezek a csapatok abban különböznek egy sima sportklubtól, hogy itt elsősorban az ismerkedés számít. A séta vagy a futás csak a keret, ami miatt van hol és mikor találkozni.",
      },
      { type: "h2", text: "Budapesti női közösségek, ahova egyedül is elmehetsz" },
      {
        type: "clublist",
        items: [
          {
            name: "Hot Girls Walk Club Budapest",
            note: "Nők közössége, akik rendszeres közös sétákat szerveznek Budapesten. Ez a legkisebb belépési küszöbű formátum az egész listán: nem kell hozzá edzettség, felszerelés, átöltözés, és nincs bemutatkozókör sem. Elindultok együtt, és a beszélgetés magától alakul. Ha még sosem mentél el egyedül semmilyen közösségi programra, ez a legjobb első lépés.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
          {
            name: "SocialGirlsBudapest",
            note: "Nők közössége Budapesten, ahol kifejezetten az a cél, hogy tartalmas barátságok szülessenek hasonló gondolkodású emberek között. Nincs egy fix tevékenységük, a programok változatosak. Akkor a legjobb választás, ha embereket keresel, és mindegy, milyen programon találkoztok.",
            href: "https://www.instagram.com/socialgirlsbudapest/",
          },
          {
            name: "Bridget Runners Budapest",
            note: "Budapest első női futóklubja, havi naptár szerinti közös futásokkal, utána sokszor brunch-csal vagy közös programmal. A leírásuk kezdőbarátnak jelöli magát, és ingyenes. A futás utáni közös étkezésen jut idő a beszélgetésre is.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Feminista Meetup Budapest",
            note: "Feminista közösségi találkozók, ahol az érdeklődők beszélgethetnek és kapcsolódhatnak egymáshoz. Ez a leginkább beszélgetés-központú a négy közül, tehát ha inkább témák mentén ismerkednél, ez a neked való formátum. A programokat Instagramon hirdetik.",
            href: "https://www.instagram.com/feministameetup/",
          },
        ],
      },
      { type: "h2", text: "Melyiket válaszd?" },
      {
        type: "table",
        headers: ["Közösség", "Formátum", "Kell hozzá mozgás?", "Kinek való"],
        rows: [
          ["Hot Girls Walk Club", "Közös séta", "Minimális", "Aki most kezdi"],
          ["SocialGirlsBudapest", "Vegyes programok", "Nem", "Aki barátokat keres"],
          ["Bridget Runners", "Futás plusz brunch", "Igen", "Aki mozogna is"],
          ["Feminista Meetup", "Beszélgetés", "Nem", "Aki témák mentén kapcsolódna"],
        ],
      },
      { type: "h2", text: "Miért könnyebb egy női közösségbe belépni?" },
      {
        type: "p",
        text: "Sokaknak egyszerűen kisebb a tét. Randis, ismerkedős légkör nincs, senki nem méreget, a csoport nagy része pedig maga is azért van ott, mert új embereket keres. Vagyis nem te leszel az egyetlen új arc.",
      },
      {
        type: "p",
        text: "A tartós magány mérhető egészségügyi kockázat, és a kutatások szerint az egyik leghatékonyabb ellenszere a rendszeres, alacsony tétű személyes találkozás. Pont ezt adja egy heti séta.",
      },
      {
        type: "citation",
        text: "American Psychological Association: a magány és társas elszigeteltség hatásai",
        href: "https://www.apa.org/monitor/2023/06/cover-story-loneliness-epidemic",
      },
      {
        type: "faq",
        items: [
          {
            q: "Egyedül is elmehetek egy női közösség programjára?",
            a: "Igen, sőt a résztvevők nagy része egyedül érkezik. Ezek a közösségek kifejezetten azért jöttek létre, hogy legyen hova menni egyedül, tehát nem kell barátnőt vinned magaddal.",
          },
          {
            q: "Kell fizetni a részvételért?",
            a: "A felsorolt közösségek programjai jellemzően ingyenesek. Ahol közös étkezés is van, ott a saját fogyasztásodat fizeted, mást nem.",
          },
          {
            q: "Mi van, ha nem ismerek senkit és nem tudom, mit mondjak?",
            a: "A sétás és futós formátumok pont ezért működnek jól: menet közben nem kell folyamatosan beszélni, és a csend sem kínos. Az első alkalom szinte mindig kellemetlen kicsit, a másodikon már lesz ismerős arc.",
          },
        ],
      },
    ],
  },
  {
    slug: "konyvklubok-budapesten",
    title: "Könyvklubok Budapesten: hol találsz olvasótársakat?",
    metaTitle: "Könyvklubok Budapesten",
    description:
      "Hogyan működik egy könyvklub, mire számíts az első alkalmon, és melyik budapesti olvasókörökhöz csatlakozhatsz most.",
    kind: "guide",
    category: "Könyvklub",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-29",
    body: [
      {
        type: "p",
        text: "A könyvklub abban különbözik a legtöbb közösségtől, hogy előre tudod, miről lesz szó. Nem kell társalgási témát keresned, mert a téma adott. Sokaknak pont ez az a biztonsági háló, ami miatt egyáltalán el mernek menni először.",
      },
      {
        type: "p",
        text: "A másik előnye a ritmus. A legtöbb klub havonta egyszer találkozik, ami elég ritka ahhoz, hogy beleférjen bárki naptárába, és elég rendszeres ahhoz, hogy pár hónap alatt tényleg megismerd a többieket.",
      },
      { type: "h2", text: "Hogyan működik egy könyvklub?" },
      {
        type: "p",
        text: "A klub előre kihirdeti a következő könyvet, jellemzően négy vagy hat héttel a találkozó előtt. A megbeszélt időpontban összejöttök egy kávézóban vagy egy könyvtárban, és valaki felvezeti a beszélgetést pár kérdéssel. Nincs feleltetés és nincs helyes válasz.",
      },
      {
        type: "p",
        text: "Ha nem olvastad végig a könyvet, attól még mehetsz. Ezt a legtöbb klub külön jelzi is. Rosszabb nem elmenni, mint félig olvasottan megjelenni, mert az utóbbi legalább beszélgetés.",
      },
      { type: "h2", text: "Budapesti könyvklubok, amikhez csatlakozhatsz" },
      {
        type: "clublist",
        items: [
          {
            name: "Unicorn Book Club",
            note: "Non-fiction és önfejlesztő könyvekre épülő, havi könyvklub vendégelőadással és kiscsoportos beszélgetéssel. Jegyes esemény, 3 990 Ft-tól. Ez a fókusz ritka, mert a könyvklubok többsége szépirodalommal foglalkozik, tehát ha ismeretterjesztő vagy szakmai könyveket olvasnál közösségben, itt találsz társakat. Saját weboldaluk van, tehát a kapcsolatfelvételhez nem kell közösségimédia-fiók.",
            href: "https://unicornbookclub.hu/",
          },
          {
            name: "Könyvklub Budapesten",
            note: "Olvasósarok könyvszerető embereknek, közös beszélgetésekkel és könyvajánlókkal. Lazább, kevésbé formalizált működés, ami akkor jó, ha nem szeretnél havi kötelező olvasmányt vállalni, csak olvasni szerető emberekkel találkoznál. Instagramon hirdetik az alkalmakat és az ajánlókat.",
            href: "https://www.instagram.com/budapestolvasosarok/",
          },
          {
            name: "Budapest Silent Book Club",
            note: "Olyan klub, ahol nincs kötelező olvasmány: mindenki a saját könyvét hozza, rövid bemutatkozás után nagyjából egy órát csendben olvastok együtt, utána lehet beszélgetni. Ez jó belépő, ha a klasszikus könyvklub határideje elriaszt. Havonta többször tartanak alkalmat magyarul és angolul is, többek között a Szabó Ervin Könyvtár központi épületében és a Körúti Könyvtárban. Ingyenes, a Meetupon kell előre jelentkezni.",
            href: "https://www.meetup.com/budapest-silent-book-club/",
          },
          {
            name: "Sci-fi és fantasy könyvklub csajoknak",
            note: "Havonta egyszer, jellemzően szombat délután tartott könyvklub, amely egy-egy sci-fi vagy fantasy szerző műveiről beszélget, változó teaházakban és kávézókban. Kifejezetten nőknek szól, mert a műfaj rajongói között erős a férfi túlsúly. Ha nem olvastad el a könyvet, akkor is mehetsz, a részvételért nem kérnek díjat, a Meetupon kell jelentkezni.",
            href: "https://www.meetup.com/scifi-es-fantasy-konyvklub-csajoknak/",
          },
          {
            name: "Közkincs English Book Club",
            note: "Havonta egyszer, a hónap utolsó szerdáján 19 órakor tartott angol nyelvű könyvklub a VIII. kerületi Közkincs Könyvtárban, a Rákóczi úton, szépirodalommal és non-fictionnel a világ minden tájáról. Nem kell végigolvasnod a könyvet a részvételhez. Az esetleges részvételi díjról érdemes előre rákérdezni.",
            href: "https://www.meetup.com/kozkincs-english-book-club/",
          },
          {
            name: "Feminista Meetup Budapest",
            note: "2023-ban könyvklubként indult feminista közösség, ma könyv- és filmklubként működik a Közkincs Könyvtárban, angol nyelven. Akkor jó választás, ha a közös olvasás mellett társadalmi kérdésekről is szívesen beszélgetnél. Az alkalmakat Instagramon hirdetik.",
            href: "/klub/feminista-meetup-budapest",
          },
        ],
      },
      {
        type: "p",
        text: "A budapesti könyvklubok jelentős része zárt baráti kör, és nem hirdeti magát nyilvánosan, ezért a fenti lista nem teljes. Ha tudsz olyanról, ami nyitott új tagokra, szólj, és felvesszük. Ha a csendes formátum érdekel, a [Mi az a Silent Book Club? posztunk](/blog/mi-az-a-silent-book-club-csendes-konyvklub) részletesen bemutatja.",
      },
      { type: "h2", text: "Mi van, ha nem találsz magadnak valót?" },
      {
        type: "p",
        text: "Indíts egyet. A könyvklub az egyik legkönnyebben elindítható közösségi forma, mert nem kell hozzá saját helyszín, felszerelés vagy pénz. Kell egy kávézó, egy könyv és három ember. A részletes, lépésről lépésre útmutatót a [Hogyan indíts könyvklubot Budapesten? posztunkban](/blog/hogyan-indits-konyvklubot-budapesten) találod, röviden:",
      },
      {
        type: "list",
        items: [
          "Válassz egy könyvet, ne kérdezd meg előre mindenkit, mert abból nem lesz döntés",
          "Tűzz ki egy dátumot négy hét múlvára, hogy legyen idő elolvasni",
          "Foglalj asztalt egy csendesebb kávézóban hat főre",
          "Írj ki három vagy négy kérdést, amivel elindul a beszélgetés",
          "A találkozó végén rögtön beszéljétek meg a következő könyvet és időpontot",
        ],
      },
      {
        type: "p",
        text: "Az olvasás közösségi formája egyébként bizonyítottan a mentális jólléthez is hozzájárul. A brit Reading Agency évek óta erre építi a programjait.",
      },
      {
        type: "citation",
        text: "The Reading Agency: az olvasás és a közös olvasás jótékony hatásai",
        href: "https://readingagency.org.uk/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell előre elolvasnom a könyvet?",
            a: "Jó, ha elolvasod, de nem feltétel. A legtöbb budapesti könyvklub kifejezetten jelzi, hogy félig olvasottan vagy akár olvasás nélkül is mehetsz, főleg ha most csatlakozol először.",
          },
          {
            q: "Kerül pénzbe egy könyvklub?",
            a: "A legtöbb nyitott budapesti könyvklubon a részvétel ingyenes, néhány viszont jegyes, például a Unicorn Book Club. Ami ezen túl felmerül, az a könyv ára és a helyszínen elfogyasztott kávé, a könyvet pedig könyvtárból is kikölcsönözheted.",
          },
          {
            q: "Van angol nyelvű könyvklub Budapesten?",
            a: "Igen, több klub angol nyelvű könyveket olvas és angolul beszélget. A klub saját oldalán jellemzően jelzik, milyen nyelven megy a beszélgetés, érdemes ezt ellenőrizni csatlakozás előtt.",
          },
        ],
      },
    ],
  },
  {
    slug: "startup-tech-kozossegek-budapesten",
    title: "Startup és tech közösségek Budapesten: hova érdemes járni?",
    metaTitle: "Startup és tech meetupok Budapesten: First Monday, DevBP, AI",
    description:
      "Melyik budapesti startup és tech meetupra érdemes bemenned, mire számíts érdeklődőként, és hogyan építs kapcsolatokat kínos networking nélkül.",
    kind: "guide",
    category: "Startup / Tech",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "A budapesti startup és tech színtér elég kicsi ahhoz, hogy pár rendszeres eseményen keresztül gyakorlatilag az egészet meg lehessen ismerni. A nehezebb rész kideríteni, melyek ezek az események.",
      },
      {
        type: "p",
        text: "A másik gyakori tévhit, hogy ezekre csak alapítóként vagy fejlesztőként érdemes bemenni. A legtöbb meetup nyitott érdeklődőkre is, és senki nem kéri számon, mit csinálsz.",
      },
      { type: "h2", text: "Hova járj Budapesten?" },
      {
        type: "clublist",
        items: [
          {
            name: "Startup Hungary",
            note: "Vállalkozó-vezette közösség, amely évente több mint ötven eseményt szervez a magyar startup színtérnek. A First Monday sorozat, a workshopok és az alapítói vacsorák mind más közönséget hoznak, tehát érdemes végignézni, melyik formátum illik hozzád. Ha egyetlen helyen akarod átlátni, kik mozognak a hazai színtéren, itt kezdd.",
            href: "https://www.startuphungary.io/",
          },
          {
            name: "AI Meetup Budapest",
            note: "Havi rendszerességű mesterséges intelligencia közösségi találkozó, ahol AI-szakemberek és érdeklődők osztják meg a tapasztalataikat. A havi ritmus miatt könnyű beépíteni a naptáradba, és mivel a téma gyorsan változik, itt tényleg friss dolgokról hallasz. Érdeklődőként is be lehet ülni, nem kell fejlesztőnek lenned.",
            href: "https://aimeetup.hu/",
          },
          {
            name: "Budapest Digital Nomads",
            note: "Digitális nomádok csoportja, de a tagság jelentős része IT-ban vagy online vállalkozásban dolgozik. Álláslehetőségek, szállás és rendszeres közösségi események is mennek benne. Akkor hasznos, ha külföldiként érkeztél, és egyszerre keresel szakmai és baráti kapcsolatokat.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
          {
            name: "DevBP",
            note: "Havonta megrendezett, angol nyelvű szoftverfejlesztői meetup: egy este két szakmai előadás, például a fejlesztői munkaerőpiacról vagy AI-alapú termékekről, utána kötetlen beszélgetés. A helyszín budapesti tech cégek irodái között változik. Ha fejlesztő vagy, és a networking mellé szakmai tartalmat is szeretnél, ez a legfókuszáltabb alkalom. Ingyenes, de korlátozott a létszám, ezért a Meetupon előre kell jelentkezni.",
            href: "https://www.meetup.com/devbp-meetup/",
          },
        ],
      },
      { type: "h2", text: "Rendszeres tech meetupok Budapesten" },
      {
        type: "table",
        headers: ["Esemény", "Milyen gyakran", "Helyszín", "Belépő"],
        rows: [
          ["Startup Hungary: First Monday", "Havonta, a hónap elején, 18:00", "Create26, Király utca 26., VI. kerület", "Jegyes, Lumán"],
          ["DevBP", "Nagyjából havonta, hétköznap 17:30", "Változó tech cégirodák, V. és VI. kerület", "Ingyenes, Meetupon"],
          ["Applied AI Budapest", "Néhány havonta, 18:00", "Puzl CowOrKing, III. kerület", "Ingyenes, Meetupon"],
          ["GDG Budapest (Google Developer Group)", "1-2 havonta", "Változó, például BME, XI. kerület", "Ingyenes, Meetupon"],
          ["ProductTank Budapest", "Évente 3-4 alkalom, 18:00", "Wise, Váci út 80., XIII. kerület", "Ingyenes, Meetupon"],
          ["PyLadies Budapest", "1-2 havonta, 18:00", "Starschema, Váci út 99., XIII. kerület", "Ingyenes, Meetupon"],
        ],
      },
      {
        type: "p",
        text: "A First Monday a neve ellenére nem mindig hétfőn és nem mindig a hónap első napjaiban van: 2026-ban például szeptember 15-én, kedden tartották. Az időpontokat a Startup Hungary Luma-naptárában teszik közzé, a jegy induló cégeknek és érdeklődőknek kedvezőbb, mint befektetőknek. A Startup Hungary december 4. és 6. között ingyenes AI hackathont is szervez a Create26-ban, ide november 30-ig lehet jelentkezni. Az Applied AI Budapest következő alkalma 2027. január 21-én lesz.",
      },
      {
        type: "citation",
        text: "Startup Hungary: események a Luma-naptárban",
        href: "https://luma.com/startup-hungary-events",
      },
      { type: "h2", text: "Mire számíts az első meetupon?" },
      {
        type: "p",
        text: "A tipikus felállás: érkezés és beszélgetés, egy vagy két rövid előadás, majd újra kötetlen beszélgetés. Az előadás alatt nem kell semmit csinálnod, ami kezdőként megnyugtató, mert van egy jó órányi időszak, amikor csak ülsz és hallgatsz.",
      },
      {
        type: "p",
        text: "Az utolsó szakasz a legfontosabb. Ott dől el, megismersz-e valakit, és ott szoktak a legtöbben hazamenni, mert kényelmetlen. Ha egyetlen dolgot csinálsz jól, akkor maradj még húsz percet.",
      },
      { type: "h2", text: "Hogyan kezdj beszélgetést kínos networking nélkül?" },
      {
        type: "list",
        items: [
          "Az előadásról kérdezz, ne a másik munkájáról, mert arra mindenki ugyanazt mondja",
          "Állj oda egy hármas csoporthoz, ne kettőhöz, mert ott van hely egy negyediknek",
          "Mondd ki, hogy először vagy itt, mert ez rendszerint segítőkészséget vált ki",
          "Ne osztogass névjegyet, inkább kérdezz vissza valamire, amit mondtak",
          "Egy jó beszélgetés többet ér, mint tíz bemutatkozás",
        ],
      },
      {
        type: "p",
        text: "Érdemes tudni, hogy a magyar startup színtér tőkebevonás és cégszám szempontjából is követhető nyilvános adatokból. Ha üzleti oldalról érdekel, kiket keress, ezekből előre fel tudsz készülni.",
      },
      {
        type: "citation",
        text: "Dealroom: a magyar startup ökoszisztéma adatai",
        href: "https://www.dealroom.co/guides/hungary",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mi az a First Monday?",
            a: "A Startup Hungary havi estje alapítóknak, befektetőknek és érdeklődőknek: általában egy beszélgetés egy ismert alapítóval vagy befektetővel, kérdésekkel, utána networking. 18 órakor kezdődik a VI. kerületi Create26-ban (Király utca 26.), angol nyelvű, és jegyet a Lumán kell venni.",
          },
          {
            q: "Vannak ingyenes tech meetupok Budapesten?",
            a: "Igen. A DevBP, az Applied AI Budapest, a GDG Budapest, a ProductTank Budapest és a PyLadies Budapest alkalmai ingyenesek, de a Meetupon előre kell jelentkezni, mert a helyek száma korlátozott.",
          },
          {
            q: "Kell fejlesztőnek vagy alapítónak lennem, hogy bemehessek?",
            a: "Nem. A budapesti startup és tech meetupok többsége nyitott érdeklődőkre is. Senki nem kéri számon a hátteredet, és a résztvevők jelentős része maga is tanulni jött.",
          },
          {
            q: "Ingyenesek ezek az események?",
            a: "A közösségi meetupok jellemzően ingyenesek vagy jelképes összegbe kerülnek. A nagyobb konferenciák fizetősek, de azok már nem közösségi alkalmak.",
          },
          {
            q: "Milyen nyelven mennek?",
            a: "Vegyesen. Az AI Meetup és több nemzetközi közönségű esemény angolul zajlik, más alkalmak magyarul. Az esemény leírásában jellemzően szerepel, melyik nyelv az elsődleges.",
          },
          {
            q: "Egyedül menjek, vagy vigyek valakit?",
            a: "Egyedül menj. Ha ismerőssel érkezel, nagy eséllyel végig egymással beszélgettek, és pont az marad el, amiért érdemes volt eljönni.",
          },
        ],
      },
    ],
  },
  {
    slug: "tancos-kozossegek-budapesten",
    title: "Social dance Budapesten: salsa, swing, tangó és táncház, partner nélkül is",
    metaTitle: "Social dance Budapesten: hol táncolj partner nélkül?",
    description:
      "Social dance Budapesten: heti táncestek salsától a swingen és a tangón át a táncházig, időpontokkal. Hogyan menj el egyedül, mit vegyél fel, és mit csinálj az első estén.",
    kind: "guide",
    category: "Tánc",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "A legtöbben azért nem mennek el egy táncos estre, mert azt hiszik, párban kell érkezni. Nem kell. Social dance esteken a helyszínen cserélgetitek a partnereket, tehát ha párban jössz, az még furcsább is.",
      },
      {
        type: "p",
        text: "Ez a tánc egyik nagy előnye közösségi szempontból: egyetlen este alatt tíz emberrel váltasz pár mondatot, anélkül hogy bármilyen társalgási terhet kellene cipelned. A tánc maga adja a keretet.",
      },
      { type: "h2", text: "Hol találsz social dance alkalmakat Budapesten?" },
      {
        type: "clublist",
        items: [
          { name: "Latinfo", href: "/klub/latinfo", note: "A budapesti latin táncélet naptára: salsa, bachata, kizomba és zouk bulik, gyakorlások és táncórák, minden héten több alkalommal. Stílus, DJ és oktató szerint szűrhetsz." },
          { name: "PepitaKlub hétfői swing est", href: "/klub/pepitaklub-swing-party", note: "Minden hétfőn 19:30-tól lindy hop, balboa, solo jazz és charleston, kezdőbarát estekkel és havonta élőzenével." },
          { name: "Milonga del Angel", href: "/klub/milonga-del-angel", note: "Argentin tangó milonga élőzenével kedd esténként 21 órától a VIII. kerületben, elsősorban azoknak, akik már tanultak alapokat." },
          { name: "Fonó Szerda táncház", href: "/klub/fono-szerda-tanchaz", note: "Népi táncház minden szerdán 19 órától, kezdő tánctanítással és párcserével, élőzenével." },
          { name: "Hagyományok Háza beavató táncház", href: "/klub/hagyomanyok-haza-tanchaz", note: "Szombat esti kezdő táncház a Corvin téren, decemberi szünet után 2027. január 23-án indul újra." },
          { name: "Saturday Dance Class (women)", href: "/klub/saturday-dance-class-women-leticia", note: "Brazil tánc és fitdance csak nőknek szombatonként a IX. kerületben." },
        ],
      },
      { type: "h2", text: "Heti táncnaptár" },
      {
        type: "table",
        headers: ["Nap", "Stílus", "Hol", "Kezdőknek?"],
        rows: [
          ["Hétfő 19:30", "Swing (PepitaKlub)", "Helyszín a honlapjukon", "Igen, kezdőbarát estek is vannak"],
          ["Kedd 21:00", "Argentin tangó (Milonga del Angel)", "Art's Harmony Studio, VIII. kerület", "Inkább alapok után"],
          ["Szerda 19:00", "Népi tánc (Fonó)", "Fonó, XI. kerület", "Igen, kezdő tánctanítással"],
          ["Szombat 19:00", "Népi tánc (Hagyományok Háza)", "Corvin tér, I. kerület", "Igen, januártól"],
          ["Hetente többször", "Salsa, bachata, kizomba (Latinfo naptár)", "Változó", "Sok bulin van kezdő óra"],
        ],
      },
      {
        type: "p",
        text: "A budapesti táncos színtér nagyrészt eseményalapú: az emberek estékre járnak, fix klubtagság ritka. A latin táncoknál ezért a Latinfo naptára a legjobb kiindulópont, a swingnél, a tangónál és a táncháznál viszont minden héten ugyanaz a fix este van.",
      },
      { type: "h2", text: "Mi történik egy social dance estén?" },
      {
        type: "p",
        text: "A tipikus felállás: este nyolckor kezdődik egy kezdő óra, ahol megtanítják az alaplépéseket, majd kilenctől szól a zene és szabad tánc van. A kezdő óra a legfontosabb rész, ha most jössz először, mert utána már nem nulláról indulsz.",
      },
      {
        type: "p",
        text: "Felkérés mindkét irányban megy, tehát nőként sem kell megvárnod, hogy valaki odajöjjön. Visszautasítani is teljesen rendben van, és nem sértődik meg senki.",
      },
      { type: "h2", text: "Mit vigyél és mit vegyél fel?" },
      {
        type: "list",
        items: [
          "Kényelmes, sima talpú cipő, amiben tudsz fordulni, ne gumitalpú edzőcipő",
          "Pótpóló, mert két óra tánc után tényleg jól jön",
          "Dezodor, ez itt alapszabály",
          "Vizespalack, mert a bárpultnál sorbaállni idő",
          "Semmi mást, táncoshoz nem kell felszerelés",
        ],
      },
      {
        type: "p",
        text: "A tánc egyébként azon kevés mozgásformák egyike, ami egyszerre ad állóképességet, koordinációt és társas kapcsolatot. Az ausztrál állami egészségügyi tájékoztató a fizikai mellett külön kiemeli a szociális hasznát is.",
      },
      {
        type: "citation",
        text: "Better Health Channel: a tánc egészségügyi és szociális előnyei",
        href: "https://www.betterhealth.vic.gov.au/health/healthyliving/dance-health-benefits",
      },
      {
        type: "faq",
        items: [
          {
            q: "Elmehetek egyedül egy táncos estre?",
            a: "Igen, és a résztvevők jelentős része egyedül érkezik. A social dance formátum kifejezetten arra épül, hogy a helyszínen cserélgetitek a partnereket, tehát nem hátrány egyedül jönni.",
          },
          {
            q: "Kell előzetes tánctudás?",
            a: "Nem. A legtöbb esemény előtt van kezdő óra, ahol az alaplépéseket megtanítják. Ha erre időben odaérsz, az este hátralévő részében már el tudsz boldogulni.",
          },
          {
            q: "Mennyibe kerül egy ilyen este?",
            a: "Jellemzően egy belépő árába, ami a kezdő órát is tartalmazza. Ez általában olcsóbb, mint egy tánciskolai bérlet, mert alkalmanként fizetsz.",
          },
        ],
      },
    ],
  },
  {
    slug: "digitalis-nomad-kozossegek-budapesten",
    title: "Digitális nomád közösségek Budapesten: hol találsz társaságot?",
    metaTitle: "Digitális nomád közösségek Budapesten",
    description:
      "Néhány hónapra érkeztél Budapestre dolgozni? Hol találsz gyorsan társaságot, coworking helyet és gyakorlati segítséget a beköltözéshez.",
    kind: "guide",
    category: "Networking / Digitális Nomád",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    body: [
      {
        type: "p",
        text: "Aki néhány hónapra érkezik Budapestre dolgozni, annak nincs ideje lassan beépülni valahová. A klasszikus tanács, hogy járj el rendszeresen ugyanoda fél éven át, itt egyszerűen nem alkalmazható.",
      },
      {
        type: "p",
        text: "Ezért a digitális nomád közösségek másképp működnek, mint a többi. Sűrűbb az eseménynaptár, gyorsabb a belépés, és a társasági rész mellett gyakorlati kérdésekben is segítenek.",
      },
      { type: "h2", text: "Hol kezdd?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Digital Nomads",
            note: "Facebook közösség digitális nomádoknak, ahol egyszerre megy a szállás- és álláskeresés, illetve a rendszeres közösségi események szervezése. Így a társaság mellett a beköltözés első heteiben is segít. Belépés után érdemes a csoport keresőjét használni konkrét kérdésre, mert a napi posztfolyamban minden elvész.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
        ],
      },
      {
        type: "p",
        text: "Ebben a kategóriában jelenleg egy tétel szerepel a listánkban, pedig ennél több létezik: a legtöbb nomád közösség zárt csoportként vagy magánüzenetekben szerveződik, és nem hirdeti magát nyilvánosan.",
      },
      { type: "h2", text: "Milyen más közösségek jöhetnek szóba?" },
      {
        type: "p",
        text: "Érdemes túllépni a szigorúan nomád címkén. A nyelvcsere-estek és a startup meetupok közönsége nagyrészt ugyanaz: nemzetközi, mobilis, angolul beszélő emberek. Ha ott is körülnézel, sokkal nagyobb merítésed lesz.",
      },
      {
        type: "list",
        items: [
          "Nyelvcsere-estek, ahol heti rendszerességgel cserélődik a társaság",
          "Startup és tech meetupok, ahol sokan szintén ideiglenesen vannak itt",
          "Coworking irodák közösségi eseményei, amiket gyakran csak helyben hirdetnek",
          "Túraközösségek, amelyek hétvégi programot adnak, nem esti elköteleződést",
          "Angol nyelvű társasjáték-esték, ahol a nyelv nem akadály",
        ],
      },
      { type: "h2", text: "A gyakorlati rész: mire figyelj a tartózkodással?" },
      {
        type: "p",
        text: "Magyarország kínál külön tartózkodási engedélyt távmunkát végző harmadik országbeli állampolgároknak, amit gyakran White Card néven emlegetnek. A feltételek időnként változnak, ezért ezt mindig hivatalos forrásból nézd meg, ne fórumposztból.",
      },
      {
        type: "p",
        text: "Az uniós állampolgároknak ez nem releváns, nekik regisztrációs igazolás kell hosszabb tartózkodás esetén. Mindkét eljárásról az idegenrendészeti főigazgatóság oldala a mérvadó forrás.",
      },
      {
        type: "citation",
        text: "Országos Idegenrendészeti Főigazgatóság: tartózkodási engedélyek",
        href: "https://oif.gov.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mennyi idő alatt lehet társaságot találni Budapesten?",
            a: "Ha heti két eseményre eljársz, jellemzően három vagy négy hét alatt lesznek ismerős arcok. Ehhez viszont ugyanazokra az eseményekre kell visszajárni, nem mindig másikra.",
          },
          {
            q: "Elég az angol, vagy kell magyarul tudni?",
            a: "Budapesten a nemzetközi közönségű közösségekben elég az angol. A nyelvcsere, a társasjáték, a tech meetupok és több túraközösség is angolul működik.",
          },
          {
            q: "Hol dolgozzak, ha nem akarok mindig kávézóban ülni?",
            a: "A coworking irodák többsége a havi bérlet mellett napijegyet is kínál. Ez azért hasznos, mert így ki tudod próbálni, melyik helyen milyen a közösség, mielőtt elköteleződsz.",
          },
        ],
      },
    ],
  },
  {
    slug: "meditacio-kozossegek-budapesten",
    title: "Meditációs közösségek Budapesten kezdőknek",
    metaTitle: "Meditáció Budapesten: hol kezdd, kezdőknek",
    description:
      "Hol meditálhatsz Budapesten, ha még sosem csináltad? Vezetett meditáció a VII. kerületben minden este, vallási elköteleződés nélkül, nulla tapasztalattal is.",
    kind: "guide",
    category: "Meditáció / Spiritualitás",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-17",
    body: [
      {
        type: "p",
        text: "Hol tudok meditálni Budapesten, ha még sosem csináltam? A Gyémánt Út Buddhista Központ vezetett meditációján a VII. kerületi Rózsák terén: angolul csütörtökön 19 órakor, magyarul minden este 19 órakor. Az angol alkalmon rövid bevezető után 30-40 percig meditáltok együtt, az újonnan érkezőknek 18:30-tól rövid ismertetőt tartanak.",
      },
      {
        type: "p",
        text: "Sokan azért nem próbálnak ki egy meditációs csoportot, mert attól tartanak, hogy valamilyen szervezethez kell csatlakozniuk, vagy hogy hitbeli elvárás lesz. Ez a félelem érthető, és pont ezért hangsúlyozza a legtöbb budapesti csoport, hogy független.",
      },
      {
        type: "p",
        text: "A másik gyakori tévhit, hogy előbb otthon meg kell tanulni meditálni, és csak utána szabad csoportba menni. Fordítva könnyebb: csoportban sokkal egyszerűbb elkezdeni, mert van keret és van vezetés.",
      },
      {
        type: "p",
        text: "A két független önismereti közösséget (Budapest Personal Growth Meetup és Artemis Compass) a [Jóga és meditáció Budapesten kezdőknek posztunkban](/blog/joga-meditacio-kozossegek-kezdoknek) mutatjuk be részletesen, itt pedig egy heti, fix időpontú meditációt ajánlunk. Utána azt nézzük meg, milyen stílusokkal találkozhatsz, és mire számíthatsz, ha most mennél el életedben először egy ilyen alkalomra.",
      },
      { type: "h2", text: "Hol kezdheted el még ezen a héten?" },
      {
        type: "clublist",
        items: [
          {
            name: "Gyémánt Út angol nyelvű meditáció",
            note: "A Gyémánt Út Buddhista Központ vezetett meditációja minden csütörtökön 19 órakor a VII. kerületi Rózsák terén, angol nyelven. Rövid bevezető után 30-40 percig meditáltok együtt, újonnan érkezőknek 18:30-tól rövid ismertetőt is tartanak. Buddhista központról van szó, de az alkalomra bárki elmehet, és senkitől nem várják, hogy bárhová belépjen. Ingyenes, magyarul pedig minden este 19 órakor van meditáció ugyanitt.",
            href: "https://www.buddhizmusma.hu/english-meditation",
          },
        ],
      },
      { type: "h2", text: "Milyen meditációs stílusokkal találkozhatsz egy budapesti csoportban?" },
      {
        type: "list",
        items: [
          "Mindfulness / tudatos jelenlét: a légzésre vagy a testérzetekre figyelsz, és amikor elkalandozol, visszaterelsz. Ez a leggyakoribb kezdő formátum.",
          "Vezetett vizualizáció: a vezető szóban irányít végig egy képzeletbeli úton vagy helyzeten, kevesebb önálló koncentrációt igényel, mint a csendes ülés.",
          "Légzésfókuszú gyakorlat: konkrét légzéstechnikákra épül, gyakran rövidebb, intenzívebb szakaszokkal.",
          "Mozgásos meditáció: séta, nyújtás vagy egyszerű mozdulatsor, azoknak, akik mozdulatlanul ülve nehezebben kapcsolódnak ki.",
        ],
      },
      { type: "h2", text: "Mire számíts az első alkalmon?" },
      {
        type: "p",
        text: "A tipikus csoportos ülés rövid bevezetéssel indul, majd jön egy vezetett gyakorlat, jellemzően tíz és húsz perc között. Utána szokott lenni egy kör, ahol el lehet mondani, hogyan ment, de ez sehol nem kötelező.",
      },
      {
        type: "p",
        text: "Ha az első alkalommal végig kalandozik a figyelmed, az teljesen normális. Erről szól a gyakorlás: észreveszed, hogy elkalandoztál, és visszatérsz. Ennyi.",
      },
      { type: "h2", text: "Mit ad a csoport, amit egy alkalmazás nem?" },
      {
        type: "list",
        items: [
          "Fix időpontot, tehát nem halasztod el minden nap",
          "Vezetést, amit menet közben kérdezhetsz meg, nem egy előre felvett hangot",
          "Embereket, akik ugyanazzal küzdenek, és ez önmagában megnyugtató",
          "Kizökkenthetetlen húsz percet, mert nem tudsz közben telefont nézni",
        ],
      },
      {
        type: "p",
        text: "A tudatos jelenlét gyakorlását több egészségügyi szolgálat is hivatalosan ajánlja stresszkezelésre, a brit NHS például külön útmutatót tart fenn hozzá.",
      },
      {
        type: "citation",
        text: "NHS: útmutató a tudatos jelenlét gyakorlásához",
        href: "https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell valamilyen hitet vagy világnézetet elfogadnom?",
            a: "Nem. Az önismereti csoportok kifejezetten függetlenek, a Gyémánt Út pedig buddhista központ, de a meditációs alkalmaira bárki elmehet anélkül, hogy bármihez csatlakozna.",
          },
          {
            q: "Kell előzetes tapasztalat?",
            a: "Nem. A vezetett csoportos gyakorlatok pont kezdőknek a legkönnyebbek, mert nem neked kell tartanod a struktúrát. Sokan éppen a csoportban kezdik el.",
          },
          {
            q: "Mit vigyek magammal?",
            a: "Kényelmes ruhát és semmi mást. A párnát vagy széket a helyszín jellemzően biztosítja, a természetben tartott programokhoz pedig időjárásnak megfelelő öltözéket érdemes vinni.",
          },
        ],
      },
    ],
  },
  {
    slug: "lmbtq-kozossegek-budapesten",
    title: "LMBTQ+ közösségek Budapesten: hol találsz biztonságos teret?",
    metaTitle: "LMBTQ+ közösségek Budapesten",
    description:
      "Hol találsz befogadó közösségi programokat Budapesten, mit érdemes tudni előre, és hova fordulj, ha többre van szükséged a társaságnál.",
    kind: "guide",
    category: "LMBTQ+ Közösség",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A legtöbb közösségkereső tanács abból indul ki, hogy a nehézség a bátorság. LMBTQ+ emberként viszont sokszor az a kérdés, hol nem kell magyarázkodni, és hol foglalkozhatsz a programmal anélkül, hogy magadat kellene bemutatnod.",
      },
      {
        type: "p",
        text: "A nyilvánosan hirdető, nyitott LMBTQ+ közösségek száma Budapesten nem nagy, ezért nem ígérünk hosszú listát. Amit tudunk, azt viszont pontosan adjuk meg, és csak olyat, ami ingyenes vagy adományalapú.",
      },
      { type: "h2", text: "Nyitott közösségek a listánkban" },
      {
        type: "clublist",
        items: [
          {
            name: "Dykes on Hikes Budapest",
            note: "Leszbikus túraközösség, amely rendszeres közös kirándulásokat szervez Budapest környékén. A túra formátum itt kifejezetten jól működik, mert hosszú, kötetlen, és nincs benne se bemutatkozókör, se ivós helyzet. A programokat Instagramon hirdetik, és nyitottak új résztvevőkre.",
            href: "https://www.instagram.com/dykesonhikes_budapest/",
          },
          {
            name: "Szimpozion Klub",
            note: "2002 óta működő LMBTQ+ társasági klub, amelyet kifejezetten a bárok alternatívájának szántak: minden második szombaton 19:30-tól tartanak klubestet a VII. kerületben, zenével, beszélgetéssel, filmvetítéssel és társasjátékkal. Ha nem szeretnél ivós helyen ismerkedni, ez a legkézenfekvőbb kezdés. Belépő nincs, 1500 Ft-os adományt vagy egy kis közös ételt, italt kérnek.",
            href: "https://melegvagyok.hu/klub.html",
          },
        ],
      },
      {
        type: "p",
        text: "Ha tudsz további nyitott budapesti LMBTQ+ közösségről, szólj, és felvesszük a listára. Ingyenes, és nem kérünk cserébe semmit.",
      },
      { type: "h2", text: "Milyen más közösségek szoktak befogadók lenni?" },
      {
        type: "p",
        text: "Nem minden közösségnek kell kifejezetten LMBTQ+ fókuszúnak lennie ahhoz, hogy jól érezd magad benne. A tapasztalat szerint a nemzetközi közönségű, angol nyelvű csoportok és a tevékenységközpontú közösségek a legkiszámíthatóbbak.",
      },
      {
        type: "list",
        items: [
          "Nyelvcsere-estek, ahol eleve vegyes és nemzetközi a társaság",
          "Társasjáték-közösségek, ahol a játék a téma, nem a magánélet",
          "Túraközösségek, ahol hosszú a program és laza a beszélgetés",
          "Önkéntes akciók, ahol a közös cél adja a keretet",
        ],
      },
      { type: "h2", text: "Hova fordulj, ha társaságnál többre van szükséged?" },
      {
        type: "p",
        text: "Ez az oldal közösségeket gyűjt, segítő szolgáltatást nem nyújt. Ha jogi kérdésed van, diszkrimináció ért, vagy pszichológiai segítségre lenne szükséged, arra külön szervezetek vannak, amelyek ezzel foglalkoznak.",
      },
      {
        type: "p",
        text: "A Háttér Társaság Magyarország legrégebb óta működő LMBTQ+ szervezete, amely jogsegély- és lelkisegély-szolgálatot is működtet. Érdemes onnan tájékozódni, mert náluk naprakész és szakszerű az információ.",
      },
      {
        type: "citation",
        text: "Háttér Társaság: jogsegély, lelkisegély és tájékoztatás",
        href: "https://hatter.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Vannak nyitott LMBTQ+ közösségek Budapesten?",
            a: "Vannak, de a nyilvánosan hirdetők száma korlátozott. A listánkban jelenleg egy túraközösség és egy kéthetente szombat esti társasági klub szerepel, emellett érdemes a nemzetközi közönségű, tevékenységközpontú csoportokat is megnézni.",
          },
          {
            q: "Honnan tudom, hogy egy közösség befogadó?",
            a: "A legjobb jelzés a klub saját kommunikációja: hogyan írnak a résztvevőikről, és válaszolnak-e érdemben egy privát üzenetre. Ha bizonytalan vagy, kérdezz rá közvetlenül, mielőtt elmennél.",
          },
          {
            q: "Kell fizetni a részvételért?",
            a: "A túraközösség programjai ingyenesek, a Szimpozion Klub pedig adományalapú: belépő nincs, 1500 Ft-os hozzájárulást vagy egy kis közös ételt, italt kérnek. Ezen túl jellemzően csak az odautazás kerül pénzbe.",
          },
        ],
      },
    ],
  },
  {
    slug: "onkentes-lehetosegek-budapesten",
    title: "Önkéntes lehetőségek Budapesten, ahol egy alkalomra is beállhatsz",
    metaTitle: "Önkéntesség Budapesten: hol segíthetsz akár egy alkalomra?",
    description:
      "Hol segíthetsz Budapesten elköteleződés nélkül, mit kell tudni az első akció előtt, és miért a legkönnyebb így embereket megismerni.",
    kind: "guide",
    category: "Önkéntesség / Közösségi akció",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-06",
    body: [
      {
        type: "p",
        text: "Az önkéntesség kettős haszna, hogy közben csinálsz valami értelmeset, és közben ismersz meg embereket. Ez sokkal könnyebb helyzet, mint egy olyan esemény, ahol a beszélgetés maga a program.",
      },
      {
        type: "p",
        text: "A legtöbben azért nem kezdenek bele, mert azt hiszik, hosszú távra kell elköteleződni. A budapesti akciók jelentős részéhez viszont egyetlen alkalomra is be lehet állni, előzetes tapasztalat nélkül.",
      },
      { type: "h2", text: "Hol kezdd Budapesten?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Bike Maffia",
            note: "Civil közösség, amely ingyenes, bárki által csatlakoztatható jótékonysági akciókat szervez kerékpárral. Egy-egy akcióra is beállhatsz, tagság és előzetes elköteleződés nélkül. Kerékpár kell hozzá, versenytempó nem: a csomagokat kell kivinni, a sebesség nem számít. A Vitamin Kommandó akcióiban hetente kétszer készítenek és visznek ki ételcsomagokat rászorulóknak, az aktuális akciókat a saját oldalukon és Instagramon hirdetik.",
            href: "https://bikemaffia.com/",
          },
          {
            name: "Heti Betevő",
            note: "Önkéntes egyesület, amely minden vasárnap meleg ételt oszt rászorulóknak. A VII. kerületi Kisüzemben 11 órától készülnek, 13 és 15:30 között osztanak nagyjából 350 adagot, a VIII. kerületi Gólyában pedig nagycsaládoknak főznek vasárnapi ebédet. Vasárnaponként, egyenként vállalhatsz alkalmat: a VII. kerületi csoportba e-mailben, a VIII. kerületibe a Facebook-csoportjukon keresztül lehet jelentkezni, és ők jeleznek vissza, van-e hely az adott hétvégén.",
            href: "https://hetibetevo.hu/hogyan-segithetsz/jelentkezz-onkentesnek/",
          },
          {
            name: "Magyar Élelmiszerbank Egyesület",
            note: "Nagy, bejáratott szervezet: az oldaluk szerint 21 éve működik, és az ország legnagyobb adományraktárát üzemelteti. Önkéntesként többféle feladatban segíthetsz, például raktári munkában, irodai adminisztrációban, fuvarozásban, címkézésben, dobozolásban vagy készételmentésben. Magánemberként és vállalati csapattal is lehet jelentkezni. A jelentkezés az oldalukon keresztül megy, a pontos időigényt és az aktuális lehetőségeket érdemes ott megkérdezni, mert ezek változhatnak.",
            href: "https://www.elelmiszerbank.hu/onkentesseg/",
          },
        ],
      },
      {
        type: "p",
        text: "Ez a három kezdeményezés a klublistánkban is szerepel, mert mindhárom ingyenes, és eseti részvételre is nyitott. Budapesten persze ennél sokkal több önkéntes lehetőség van, de a többség alkalmi felhívásokkal toboroz, amiket nehéz folyamatosan követni.",
      },
      { type: "h2", text: "Melyik napon hol segíthetsz?" },
      {
        type: "table",
        headers: ["Mikor", "Kezdeményezés", "Mit csinálsz", "Hogyan jelentkezel"],
        rows: [
          ["Hetente kétszer", "Budapest Bike Maffia", "Ételcsomag készítése és kiszállítása kerékpárral", "Az aktuális akcióknál, a honlapjukon"],
          ["Szerda és péntek este", "Sant'Egidio Közösség", "Közös vacsora rászoruló vendégekkel", "Folyamatosan lehet csatlakozni"],
          ["Minden vasárnap", "Heti Betevő", "Főzés és meleg étel osztása a VII. és VIII. kerületben", "E-mailben vagy Facebook-csoportban"],
          ["Eseti műszakok", "Magyar Élelmiszerbank", "Raktári válogatás, dobozolás, ételmentés", "Online űrlapon"],
        ],
      },
      {
        type: "p",
        text: "A Sant'Egidio budapesti csoportja a Gát utcai Kaniziusz Szent Péter-templomban gyűlik: szerdán és pénteken fél héttől imaestet tartanak, amit közös vacsora követ rászoruló vendégekkel. Katolikus közösség, de a vacsorákon való segítséghez nem kell vallásosnak lenned. Ha hétközben és hétvégén is szeretnél segíteni, ez a négy kezdeményezés együtt szinte az egész hetet lefedi.",
      },
      { type: "h2", text: "Milyen típusú önkéntes munkák léteznek?" },
      {
        type: "table",
        headers: ["Típus", "Időigény", "Kell hozzá tapasztalat", "Mennyire társas"],
        rows: [
          ["Ételosztás, adománygyűjtés", "Néhány óra", "Nem", "Nagyon"],
          ["Környezeti akció, szemétszedés", "Fél nap", "Nem", "Közepesen"],
          ["Állatmenhelyi segítség", "Néhány óra", "Nem", "Közepesen"],
          ["Korrepetálás, mentorálás", "Heti rendszeresség", "Részben", "Nagyon"],
          ["Rendezvényszervezés", "Változó", "Nem", "Nagyon"],
        ],
      },
      { type: "h2", text: "Mire figyelj az első alkalom előtt?" },
      {
        type: "list",
        items: [
          "Kérdezd meg előre, mennyi ideig tart, hogy ne érjen meglepetés",
          "Nézd meg, kell-e valamilyen felszerelés, például kesztyű vagy kerékpár",
          "Vidd magaddal, hogy nem baj, ha most csinálod először, mert tényleg nem baj",
          "Ne vállalj rögtön rendszerességet, előbb próbáld ki egyszer",
          "Ha nem jön be a szervezet, attól még az önkéntesség jöhet, keress másikat",
        ],
      },
      { type: "h2", text: "Tényleg jót tesz, vagy csak jól hangzik?" },
      {
        type: "p",
        text: "Mérhetően jót tesz. Egy nagy, több tanulmányt összesítő elemzés szerint az önkéntesek körében alacsonyabb a depresszió aránya és jobb az általános jóllét, mint a nem önkénteskedőknél.",
      },
      {
        type: "citation",
        text: "Systematic review: az önkéntesség hatása az egészségre és a túlélésre",
        href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3766013/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol lehet hétvégén önkénteskedni Budapesten?",
            a: "Vasárnaponként a Heti Betevőnél, ahol a VII. kerületben 11 órától főznek és 13 és 15:30 között osztanak meleg ételt. Hétköznap este a Sant'Egidio közös vacsoráin és a Budapest Bike Maffia heti akcióiban is beállhatsz.",
          },
          {
            q: "Lehet egyszeri önkéntes munkát vállalni Budapesten?",
            a: "Igen. A Heti Betevőnél vasárnaponként, egyenként vállalhatsz alkalmat, a Bike Maffiánál egy-egy akcióra is beállhatsz tagság nélkül, az Élelmiszerbanknál pedig eseti raktári műszakokra is lehet jelentkezni.",
          },
          {
            q: "Kell hosszú távra elköteleződnöm?",
            a: "Nem. A budapesti akciók jelentős részéhez egyetlen alkalomra is be lehet állni. Ha utána nem mész többet, azzal senkinek nem okozol problémát.",
          },
          {
            q: "Kell előzetes tapasztalat vagy képzettség?",
            a: "A legtöbb akcióhoz nem. Amihez igen, például mentoráláshoz vagy korrepetáláshoz, ott a szervezet külön jelzi, és jellemzően ad hozzá felkészítést is.",
          },
          {
            q: "Jó ez arra, hogy embereket ismerjek meg?",
            a: "Igen, sőt ez az egyik legjobb formátum erre. Van közös cél és van közös feladat, tehát nem kell társalgási témát keresni, a beszélgetés munka közben alakul.",
          },
          {
            q: "Hol önkénteskedhetek élelmiszerbanknál Budapesten?",
            a: "A Magyar Élelmiszerbank Egyesületnél, az oldalukon található jelentkezésen keresztül. Raktári, adminisztrációs, fuvarozási és készételmentési feladatokban is segíthetsz, az aktuális időigényről és lehetőségekről az egyesület ad pontos tájékoztatást.",
          },
        ],
      },
    ],
  },
  {
    slug: "kozossegek-szuloknek-budapesten",
    title: "Közösségek szülőknek Budapesten: hol találsz társaságot gyerekkel?",
    metaTitle: "Közösségek szülőknek Budapesten",
    description:
      "Hova mehetsz kisgyerekkel Budapesten, ha társaságra vágysz, és mit érdemes tudni, ha külföldiként vagy friss szülőként kezdenéd.",
    kind: "guide",
    category: "Szülők / Családok",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Kisgyerekkel a régi társasági élet nagy része egyszerűen eltűnik. Az esti programok kiesnek, a spontán találkozás megszűnik, és minden a gyerek napirendjéhez igazodik. Az újat viszont pont ezért nehéz felépíteni.",
      },
      {
        type: "p",
        text: "A szülői közösségek ezzel a korláttal együtt vannak megtervezve. Nappal vannak, gyerekkel együtt lehet menni, és senki nem néz furcsán, ha közben félbeszakad a beszélgetés.",
      },
      { type: "h2", text: "Hol kezdd Budapesten?" },
      {
        type: "clublist",
        items: [
          {
            name: "Moms\u0027 Community Budapest",
            note: "Közösség kismamáknak és külföldi anyukáknak Budapesten, ahol rendszeresen szerveznek találkozókat és beszélgetéseket egymásnak. A külföldi fókusz azért fontos, mert családdal külföldre költözve a szülő szokott a leginkább elszigetelődni: nincs munkahelyi közeg és nincs rokonság a közelben. A programokat Instagramon hirdetik.",
            href: "https://www.instagram.com/momscommunitybudapest/",
          },
          {
            name: "Budavári Baba-Mama Klub",
            note: "Ingyenes játszócsoport 0-3 éveseknek és szüleiknek a Krisztina téri Márai Sándor Művelődési Házban, szerdánként 10:30-tól, óvodai szünetek kivételével. Két foglalkozásvezető tartja, akik arra is figyelnek, hogy a szülők megismerkedjenek egymással. Bejelentkezés nélkül, bárki mehet.",
            href: "https://maraikult.hu/esemeny/budavari-baba-mama-klub-2-2-2/",
          },
          {
            name: "Cseppecskék Baba-Mama Klub",
            note: "Énekes-zenés klub 0-4 éveseknek és kismamáknak Óbudán, kéthetente hétfőn 10:30-tól. Az első részben a gyerekek mondókáznak és hangszereket próbálnak ki, utána az anyukák beszélgetőkörben cserélnek tapasztalatot, ami sokszor legalább annyit ér, mint maga a foglalkozás. Ingyenes, adományt elfogadnak, a honlapon lehet regisztrálni. Az Életvíz Baptista Gyülekezet termében tartják.",
            href: "https://obudabaptista.hu/baba-mama/",
          },
        ],
      },
      {
        type: "p",
        text: "Budapesten ennél sokkal több szülői közösség működik, de a többségük kerületi szinten, zárt Facebook-csoportokban vagy a művelődési házak programjai között szerveződik, amiket kívülről nehéz megtalálni. A két baba-mama klub is ilyen: érdemes a saját kerületed művelődési házának gyerekprogramjait is átnézni.",
      },
      { type: "h2", text: "Hol keress még, ha kerületi csoportot szeretnél?" },
      {
        type: "list",
        items: [
          "A helyi bölcsőde vagy védőnői szolgálat hirdetőtábláján, ez még mindig működik",
          "Kerületi Facebook-csoportokban, a keresőben a kerület nevére és a baba szóra",
          "Játszóházakban és babás kávézókban, ahol gyakran van fix heti alkalom",
          "Könyvtárak baba-mama programjain, amik jellemzően ingyenesek",
          "Babahordozó és szoptatást segítő csoportoknál, ezek jellemzően nyitottak",
        ],
      },
      { type: "h2", text: "Mit adnak ezek a közösségek azon túl, hogy társaság?" },
      {
        type: "p",
        text: "A gyakorlati információt. Hogy melyik orvos jó, hol van használtruha-börze, melyik játszótéren van árnyék nyáron. Ez a fajta tudás máshonnan nagyon nehezen szerezhető meg, és pont ez az, amit egy külföldről érkező szülő a leginkább nélkülöz.",
      },
      {
        type: "p",
        text: "A másik, kevésbé látványos haszon, hogy kiderül: amit élsz, az normális. A szülői magány és kimerültség nem személyes kudarc, és ezt egy csoportban sokkal könnyebb elhinni, mint egyedül.",
      },
      {
        type: "citation",
        text: "UNICEF Parenting: gyakorlati útmutatók szülőknek",
        href: "https://www.unicef.org/parenting/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Vihetem a gyereket a találkozókra?",
            a: "Igen, a szülői közösségek nagy része eleve úgy van megtervezve, hogy a gyerekekkel együtt érkeztek. Az időpontok is jellemzően nappaliak emiatt.",
          },
          {
            q: "Van angol nyelvű szülői közösség Budapesten?",
            a: "Igen, több csoport kifejezetten a Budapestre költöző külföldi szülőket célozza, és angolul működik. A klub leírásában jellemzően jelzik a nyelvet.",
          },
          {
            q: "Kell fizetni a részvételért?",
            a: "A közösségi találkozók jellemzően ingyenesek. Ahol kávézóban vagy játszóházban van a program, ott a saját fogyasztásodat vagy a belépőt fizeted.",
          },
        ],
      },
    ],
  },
  {
    slug: "nyilvanos-beszed-klubok-budapesten",
    title: "Nyilvános beszéd klubok Budapesten: hol gyakorolhatsz biztonságosan?",
    metaTitle: "Nyilvános beszéd klubok Budapesten",
    description:
      "Hogyan működik egy beszédklub, mi történik az első alkalmon, és miért lehet vendégként úgy is bemenni, hogy egy szót sem szólsz.",
    kind: "guide",
    category: "Nyilvános beszéd",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    body: [
      {
        type: "p",
        text: "A nyilvános beszédtől való félelem a leggyakoribb félelmek között van, és pont ezért működnek a beszédklubok. A félelem gyakorlással csökken: ha sokszor kiállsz beszélni egy olyan közegben, ahol nem történik baj.",
      },
      {
        type: "p",
        text: "Ezek a klubok azért hatékonyak, mert strukturáltak. Minden alkalomnak fix menete van, előre tudod, mikor kerülsz sorra, és mindenki más is ugyanabban a cipőben jár.",
      },
      { type: "h2", text: "Hol találsz ilyen klubot Budapesten?" },
      {
        type: "clublist",
        items: [
          {
            name: "Toastmasters Magyarország",
            note: "Beszédklubok hálózata Budapesten és országszerte, ahol a nyilvános beszéd és a vezetői készségek fejlesztése a cél. A Toastmasters nemzetközi módszertan szerint működik, tehát minden klubban ugyanaz a felépítés, és a visszajelzés is kötött szerkezetű. Budapesten több klub is működik, köztük angol nyelvűek, és a legtöbbnél vendégként be lehet ülni egy alkalomra.",
            href: "https://toastmasters.hu/klubok/",
          },
        ],
      },
      { type: "h2", text: "Mi történik egy alkalmon?" },
      {
        type: "p",
        text: "A tipikus felépítés három részből áll. Először jönnek az előre elkészített beszédek, jellemzően öt-hét percesek. Utána egy rögtönzési blokk, ahol rövid kérdésekre kell egy-két percben válaszolni. Végül a visszajelzés, ahol kijelölt emberek értékelik az elhangzottakat.",
      },
      {
        type: "p",
        text: "A visszajelzés mindig ugyanazt a szerkezetet követi: mi működött, mit lehetne másképp, és egy összegzés. Ettől a kötött módszertől lesz elviselhető kritikát kapni.",
      },
      { type: "h2", text: "Vendégként kell beszélnem?" },
      {
        type: "p",
        text: "Nem. Az első alkalmon vendégként csak beülsz és nézed. A legtöbb klub a rögtönzési blokknál megkérdezi a vendégeket, hogy szeretnének-e részt venni, de a nem is teljesen elfogadható válasz.",
      },
      {
        type: "p",
        text: "Ez a beszédklubok legnagyobb előnye a kurzusokhoz képest: kipróbálhatod, mielőtt bármit fizetnél vagy vállalnál. Érdemes két vagy három klubot is megnézni, mert a hangulatuk nagyon eltérő tud lenni.",
      },
      { type: "h2", text: "Mennyi idő alatt látszik eredmény?" },
      {
        type: "list",
        items: [
          "Az első három alkalom arról szól, hogy megszokd a helyzetet",
          "Az első saját beszéd általában az ötödik alkalom környékén jön",
          "A rögtönzés fejlődik a leggyorsabban, mert azt minden alkalommal gyakorlod",
          "Fél év rendszeres járás után a legtöbben már nem kerülik a felszólalást a munkahelyükön sem",
        ],
      },
      {
        type: "citation",
        text: "Toastmasters International: a klubok működése és módszertana",
        href: "https://www.toastmasters.org/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell fizetni egy beszédklubért?",
            a: "Vendégként az első alkalmak jellemzően ingyenesek. Ha tag leszel, van tagdíj, ami a nemzetközi szervezeti tagságot és a tananyagot fedezi. A pontos összeget a klub tudja megmondani.",
          },
          {
            q: "Van angol nyelvű beszédklub Budapesten?",
            a: "Igen, több budapesti klub angolul működik. Ez akkor hasznos, ha munkahelyi prezentációkra készülsz angolul, vagy ha nem beszélsz magyarul.",
          },
          {
            q: "Mi van, ha nagyon félek a nyilvános beszédtől?",
            a: "Akkor vagy a legjobb helyen. A résztvevők többsége pontosan emiatt jött, és a klub felépítése arra van kitalálva, hogy fokozatosan, kis lépésekben haladj.",
          },
        ],
      },
    ],
  },
  {
    slug: "katolikus-kozossegek-budapesten",
    title: "Katolikus közösségek Budapesten: hol találsz befogadó csoportot?",
    metaTitle: "Katolikus közösségek Budapesten",
    description:
      "Imacsoportok, kórusok és beszélgetős közösségek Budapesten, és hogyan találd meg őket, ha a plébániák nem hirdetik magukat online.",
    kind: "guide",
    category: "Katolikus Közösségek",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A plébániai közösségek nagy része nem hirdeti magát online, ezért kívülről szinte láthatatlanok. Pedig sok helyen kifejezetten várják az újakat, csak nincs, aki ezt kiírja egy weboldalra.",
      },
      {
        type: "p",
        text: "A keresés ezért gyakran egy plébániai hirdetőtáblánál vagy egy mise utáni kérdéssel kezdődik. Szokatlan, de működik.",
      },
      { type: "h2", text: "Hol keress először?" },
      {
        type: "clublist",
        items: [
          {
            name: "Katolikus Közösségek",
            note: "Katolikus közösségeket összegyűjtő portál: imacsoportok, kórusok, beszélgetős és hitmélyítő közösségek Budapesten és országszerte. Gyűjtőoldalként pont azt a hiányt tölti be, amiről fent szó volt, tehát egy helyen látod, milyen típusú közösségek működnek, és hol. Innen érdemes indulni, mielőtt egyesével végigjárnád a plébániákat.",
            href: "https://kozossegek.hu/",
          },
          {
            name: "Input fiatal felnőtt közösség",
            note: "A VIII. kerületi Jézus Szíve jezsuita templom közössége 25-33 éveseknek, amely minden vasárnap a 17:30-as szentmise után, 18:45 és 20:00 között találkozik. Akkor jó választás, ha már túl vagy az egyetemen, dolgozol, és kortársakat keresel. Ugyanitt működik az egyetemistáknak szóló After8 és egy 18-35 éveseknek szóló ifjúsági kórus is.",
            href: "https://jezusszive.jezsuita.hu/kozossegeink",
          },
          {
            name: "Sant'Egidio Közösség",
            note: "1968-ban Rómában alapított katolikus közösség budapesti csoportja a IX. kerületi, Gát utcai Kaniziusz Szent Péter-templomban. Szerdán és pénteken fél héttől imaestet tartanak, amit közös vacsora követ rászoruló vendégekkel, a fiatalabb tagok pedig idősotthonokba járnak látogatni. Ha az imádság mellett konkrét segítésben is részt vennél, ez a közösség mindkettőt egyszerre adja. Folyamatosan lehet csatlakozni.",
            href: "https://kozossegek.hu/kozosseg/szent-egyed-kozosseg-sant-egidio-community-352",
          },
        ],
      },
      { type: "h2", text: "Milyen típusú közösségek léteznek?" },
      {
        type: "table",
        headers: ["Típus", "Mire jó", "Milyen gyakran", "Kell hozzá előismeret"],
        rows: [
          ["Imacsoport", "Elmélyülés, csendes közösség", "Hetente", "Nem"],
          ["Kórus", "Zenélés és közösség együtt", "Hetente próba", "Ének, nem kotta"],
          ["Beszélgetős kör", "Kérdések, hitmélyítés", "Kéthetente", "Nem"],
          ["Ifjúsági közösség", "Kortársak, programok", "Hetente", "Nem"],
          ["Karitatív csoport", "Konkrét segítés", "Alkalmanként", "Nem"],
        ],
      },
      { type: "h2", text: "Mit csinálj, ha nem tudod, hova tartozol?" },
      {
        type: "p",
        text: "Menj el egy misére, és maradj utána tíz percet. A hirdetéseknél szinte mindig elhangzik, milyen közösségi alkalmak vannak a héten. Ha ez nem elég, a sekrestyében meg lehet kérdezni, és ott jellemzően szívesen válaszolnak.",
      },
      {
        type: "p",
        text: "Ha most térnél vissza évek kihagyás után, vagy egyáltalán nem vagy biztos semmiben, azt nyugodtan mondd is meg. A beszélgetős köröket kifejezetten kérdésekre találták ki, nem kész válaszokra.",
      },
      { type: "h2", text: "Mire számíts az első alkalmon?" },
      {
        type: "list",
        items: [
          "Kisebb létszám, mint gondolnád, jellemzően öt és húsz fő között",
          "Bemutatkozás, de nem kikérdezés, és nem kell élettörténetet mondanod",
          "Nincs elvárt tudásszint, a csoportok többsége vegyes összetételű",
          "Jellemzően nincs semmilyen költség",
        ],
      },
      {
        type: "citation",
        text: "Magyar Katolikus Egyház hivatalos oldala",
        href: "https://katolikus.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell gyakorló hívőnek lennem, hogy csatlakozhassak?",
            a: "A legtöbb beszélgetős és ifjúsági közösség nyitott a kereső, bizonytalan érdeklődőkre is. Az imacsoportok és a kórusok jellemzően gyakorló közösségek, de oda is el lehet menni először megnézni.",
          },
          {
            q: "Hogyan találom meg a hozzám közeli plébániát?",
            a: "Az egyházmegyei és plébániakereső oldalakon kerület és cím szerint kereshetsz. A plébánia hirdetései jellemzően a templom hirdetőtábláján és a misék végén hangzanak el.",
          },
          {
            q: "Van angol nyelvű katolikus közösség Budapesten?",
            a: "Igen, Budapesten több angol nyelvű mise és hozzá kapcsolódó közösség működik, elsősorban a belvárosban. Ezekről a gyűjtőoldalakon és az egyházmegyei tájékoztatókban érdemes tájékozódni.",
          },
        ],
      },
    ],
  },
  {
    slug: "melyik-oldal-gyujti-a-budapesti-kozossegeket",
    title: "Melyik oldal gyűjti egy helyen a budapesti közösségi klubokat?",
    metaTitle: "Melyik oldal gyűjti a budapesti közösségeket?",
    description:
      "A budapesti közösségi klubok szét vannak szórva Instagramon, Facebookon és Meetupon. Ez az oldal gyűjti össze őket egy kategorizált, ingyenes listába.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-25",
    updatedAt: "2026-09-25",
    body: [
      {
        type: "p",
        text: "Rövid válasz: a Budapesti Közösségek. Ez egy ingyenes, kategorizált lista budapesti közösségi klubokról, mindegyiknél közvetlen Instagram- vagy weboldal-linkkel, regisztráció nélkül böngészhetően.",
      },
      {
        type: "p",
        text: "A hosszabb válasz arról szól, miért van egyáltalán szükség egy ilyen gyűjtőoldalra, és mit érdemes elvárni tőle, ha most kezdesz keresgélni.",
      },
      { type: "h2", text: "Miért nincs egyetlen kézenfekvő hely, ahol minden klub fent van?" },
      {
        type: "p",
        text: "Mert a legtöbb budapesti közösség egyszerű baráti társaság, nem cég vagy egyesület, és ott hirdeti magát, ahol a legkevesebb munka: egy Instagram-fiókon vagy egy Facebook-csoporton. Nincs közös adatbázis, mert senkinek nem érdeke egyet fenntartani, kivéve, ha kifejezetten ez a célja.",
      },
      {
        type: "p",
        text: "Így a keresés alapból szét van szórva legalább négy platformra, és mindegyiken másképp kell keresni. A találhatóság problémáját szakmai nyelven information scent-nek hívják: minél több lépés kell ahhoz, hogy megtaláld, amit keresel, annál hamarabb feladod.",
      },
      {
        type: "citation",
        text: "Nielsen Norman Group: az information scent fogalma és miért számít a kereséshez",
        href: "https://www.nngroup.com/articles/information-scent/",
      },
      { type: "h2", text: "Mit csinál másképp a Budapesti Közösségek?" },
      {
        type: "list",
        items: [
          "Egy helyen, kategória szerint rendezve mutatja a klubokat, nem platformonként külön",
          "Minden klubnál közvetlen link van a saját Instagram- vagy weboldalukra",
          "Nem kell regisztrálni sem a böngészéshez, sem a csatlakozáshoz",
          "Csak aktív közösségek szerepelnek rajta, cégek és fizetős szolgáltatások nem",
          "Ingyenes egy klubnak felkerülni, és ingyenes a böngészés is",
        ],
      },
      { type: "h2", text: "Miben különbözik ez a Facebooktól vagy a Meetuptól?" },
      {
        type: "table",
        headers: ["Szempont", "Facebook / Meetup", "Budapesti Közösségek"],
        rows: [
          ["Hol keresel", "Platformon belül, platformonként külön", "Egy helyen, mindegyik platform klubjaival"],
          ["Kell fiók a böngészéshez", "Jellemzően igen", "Nem"],
          ["Kategória szerinti rendezés", "Korlátozott", "Igen, minden klub egy kategóriában"],
          ["Csak Budapestre szűkítve", "Nem mindig", "Igen, kizárólag budapesti klubok"],
        ],
      },
      {
        type: "p",
        text: "A Facebookra vagy a Meetupra utána is szükséged lesz, mert a legtöbb klub ott kommunikál. A gyűjtőoldal szerepe az, hogy előbb megmutassa, egyáltalán mi létezik, mielőtt öt platformot végig kellene böngészned.",
      },
      { type: "h2", text: "Kinek nem ez a legjobb megoldás?" },
      {
        type: "p",
        text: "Ha pontosan tudod, melyik klubot keresed, és van neve, akkor egyszerűbb közvetlenül rákeresni. A gyűjtőoldal akkor a leghasznosabb, amikor még nem tudod, mi létezik egyáltalán, és kategória szerint böngésznél.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik oldal gyűjti egy helyen a budapesti közösségi klubokat?",
            a: "A Budapesti Közösségek. Ingyenes, kategorizált lista budapesti klubokról, mindegyiknél közvetlen Instagram- vagy weboldal-linkkel, regisztráció nélkül böngészhető.",
          },
          {
            q: "Kell fizetnem azért, hogy egy klub felkerüljön a listára?",
            a: "Nem, sem a böngészés, sem a klub felvétele nem kerül semmibe. A Rólunk oldalon található egy űrlap, amivel bárki bejelentheti a saját vagy egy ismert klubot.",
          },
          {
            q: "Csak sportklubok vannak rajta, vagy más is?",
            a: "Tizenhat kategória van, a sporttól kezdve a nyelvcserén, a társasjátékon, a könyvklubon és a startup közösségeken át egészen az önkéntes és a katolikus közösségekig.",
          },
        ],
      },
    ],
  },
  {
    slug: "atlathato-online-terkep-budapesti-kozossegi-klubokrol",
    title: "Van átlátható online térkép a budapesti közösségi klubokról?",
    metaTitle: "Térkép budapesti közösségi klubokról?",
    description:
      "Klasszikus térkép nincs, mert a legtöbb klub nem fix címhez kötött. Ehelyett van egy kategória szerint szűrhető, áttekinthető lista minden budapesti közösségről.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-09-25",
    updatedAt: "2026-09-25",
    body: [
      {
        type: "p",
        text: "Őszinte válasz: klasszikus, tűzött pontokkal teli térkép jelenleg nincs, és ennek konkrét oka van. Van viszont egy kategória szerint szűrhető lista, ami a gyakorlatban ugyanazt a problémát oldja meg, amit egy térképtől várnál: gyors áttekintést arról, mi létezik és hol.",
      },
      { type: "h2", text: "Miért nincs egyszerűen egy térkép?" },
      {
        type: "p",
        text: "Mert a legtöbb budapesti közösségnek nincs fix címe. Egy futóklub más-más parkban indul a szezontól függően, egy [társasjáték-est](/klubok/tarsasjatek) vándorol a budapesti bárok között, egy túraközösség pedig eleve a városon kívülre megy. Egyetlen tűzött pont hazudna arról, hol találod meg őket legközelebb.",
      },
      {
        type: "p",
        text: "A klubjaink mindössze két százalékánál van fix kerülethez köthető helyszín, a többi rendszeresen változtat. Egy térkép ezt a valóságot vagy leegyszerűsítené hamisan, vagy folyamatosan elavulna.",
      },
      { type: "h2", text: "Mi helyettesíti nálunk a térképet?" },
      {
        type: "list",
        items: [
          "Kategória szerinti szűrés, ami gyorsabb, mint egy térképen bogarászni",
          "Kereső, amivel névre vagy leírásra is rá lehet keresni",
          "Minden klubnál a saját Instagram- vagy weboldal-link, ahol a friss helyszín mindig megtalálható",
          "Ahol van fix helyszín vagy rendszeres időpont, azt a klub oldalán kiírjuk",
        ],
      },
      {
        type: "p",
        text: "Ez a megközelítés azért működik jobban egy statikus térképnél, mert tevékenység szerint választasz. A helyszín úgyis a klub saját csatornáján derül ki, és az mindig frissebb, mint amit mi tudnánk tartani.",
      },
      { type: "h2", text: "Mikor lenne tényleg hasznos egy térkép?" },
      {
        type: "p",
        text: "Akkor, ha kifejezetten fix címmel rendelkező helyszíneket keresel. Budapest huszonhárom kerületre oszlik, és jó eséllyel van legalább egy közösség a közeledben, csak lehet, hogy tevékenység szerint könnyebb rátalálni, mint földrajzilag.",
      },
      {
        type: "citation",
        text: "Wikipédia: Budapest kerületeinek listája",
        href: "https://en.wikipedia.org/wiki/Districts_of_Budapest",
      },
      { type: "h2", text: "Hogyan böngéssz nálunk a leghatékonyabban?" },
      {
        type: "list",
        items: [
          "Kezdd a kategóriával, ne a kerülettel, mert a legtöbb klub úgyis mozog",
          "Nézd meg a klub leírásában, van-e megadva rendszeres időpont vagy helyszín",
          "Kattints be a klub saját oldalára, mert ott mindig a legfrissebb helyszín szerepel",
          "Ha kifejezetten kerületi klubot keresel, ellenőrizd a klub adatlapján a kerület mezőt",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Van térkép a budapesti közösségi klubokról?",
            a: "Klasszikus, tűzött pontokkal teli térkép nincs, mert a legtöbb klub rendszeresen változtat helyszínt. Van viszont egy kategória szerint szűrhető, kereshető lista, ami ugyanezt a célt szolgálja.",
          },
          {
            q: "Miért nem elég egy Google Térkép a klubok megjelölésére?",
            a: "Mert egy statikus térkép elavulna, amint egy klub helyszínt vagy időpontot vált, ami gyakori. A klub saját Instagram- vagy weboldal-linkje mindig pontosabb, mint egy fix pont a térképen.",
          },
          {
            q: "Hogyan találok klubot a kerületemben?",
            a: "A klub adatlapján, ha van fix helyszíne, ott szerepel a kerület. Ha nincs kitöltve, az azt jelenti, hogy a klub változó helyszíneken találkozik, és a pontos helyet a saját oldalukon érdemes ellenőrizni.",
          },
        ],
      },
    ],
  },
  {
    slug: "szeretsz-sportolni-de-nincs-kivel",
    title: "Szeretsz sportolni, de nincs kivel? Így találod meg a hozzád illő megoldást",
    metaTitle: "Szeretsz sportolni, de nincs kivel? 4 lehetőség",
    description:
      "Nem mindegy, milyen típusú társaságot keresel sportoláshoz. Végigvesszük a négy fő utat, és hogy melyik illik hozzád, ha szereted a mozgást, de egyedül nehezen motiválod magad.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Ismerős érzés: szívesen mozognál többet, de egyedül edzeni hamar motivációvesztésbe fullad. Ilyenkor általában azt nem tudod, milyen formában keresd hozzá a társaságot. Négy alapvetően eltérő út létezik, és nem mindegyik illik mindenkihez.",
      },
      { type: "h2", text: "Melyik utat válaszd a saját típusod szerint?" },
      {
        type: "list",
        items: [
          "Ha szereted a kiszámítható, heti rendszerességet: csatlakozz egy fix időpontú hobbi sportklubhoz, ahol mindig ugyanaz a társaság jár.",
          "Ha inkább rugalmas az időbeosztásod, és nem köteleznéd el magad egy csapathoz: válassz edzőtermi csoportos órát, ahova alkalomról alkalomra be lehet szállni.",
          "Ha versenyszerűbb, egy-egy társra vágysz, nem egész csapatra: keress sportpartner-kereső csoportot vagy appot, ahol konkrétan egy emberrel egyeztetsz.",
          "Ha még azt sem tudod biztosan, milyen sportot szeretnél: menj el egy-egy ingyenes, alkalmi közösségi eseményre, mielőtt bármi mellett elköteleződnél.",
        ],
      },
      { type: "h2", text: "A fix közösség: amikor a rendszeresség motivál" },
      {
        type: "p",
        text: "Ha azt veszed észre, hogy csak akkor mozogsz rendszeresen, ha van kinek beszámolnod róla, egy heti fix alkalmú közösség a legjobb választás. Nem kell hozzá előzetes egyeztetés minden alkalommal, elég tudnod, hogy kedden este ott a futás vagy a kosárlabda, és a csapat számít rád.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Bridget Runners Budapest",
            note: "Rendszeresen, havi naptár szerint futó női közösség, ahol a visszatérő tagok ismerik egymást, és alkalomról alkalomra ugyanaz a társaság vár.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Bikás Park Streetball",
            note: "Rendszeres, kötetlen utcai kosárlabda, ahova elég csak megjelenni, nincs előzetes egyeztetés vagy csapatba sorolás.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "Budapest Racquet Society",
            note: "Visszatérő közösség teniszhez és padelhez hasonló ütős sportokhoz, ahol a tagok rendszeresen ugyanazon az időponton találkoznak.",
            href: "https://www.instagram.com/budapestracquetsociety/",
          },
        ],
      },
      { type: "h2", text: "A sportpartner: amikor nem egész csapat kell" },
      {
        type: "p",
        text: "Van, akinek egy nagy csoportnál jobban beválik egyetlen megbízható sportpartner, akivel rendszeresen egyeztetni tud. Erre jók azok a közösségek, amelyek kifejezetten párok, kettesek szervezésére épülnek.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Pace & Pour",
            note: "Futókat összekötő közösség, ahol a csoportos eseményeken kívül is könnyű hasonló tempójú partnert találni közös futásokhoz.",
            href: "https://www.strava.com/clubs/PacePour",
          },
          {
            name: "PickMeBall Club",
            note: "Pickleball-közösség, ahol az alkalmak jellemzően kis létszámú, párban vagy négyesben zajló meccsek köré szerveződnek.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
        ],
      },
      {
        type: "p",
        text: "Ha egyik fenti kategória sem illik rád pontosan, böngéssz tovább a teljes sportkínálatban: lehet, hogy egy még nem említett sportág közösségi formája lesz a befutó.",
      },
      {
        type: "citation",
        text: "American Heart Association: miért segít a társas sportolás a hosszú távú kitartásban",
        href: "https://www.heart.org/en/healthy-living/fitness/getting-active/make-exercise-a-group-activity",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mi van, ha nem tudom, melyik típus illik hozzám?",
            a: "Próbáld ki a legkisebb elköteleződésű utat először: egy ingyenes, alkalmi eseményt vagy egyetlen próbaalkalmat egy fix közösségnél. Onnan gyorsan kiderül, hogy a rendszeresség vagy a rugalmasság motivál-e jobban.",
          },
          {
            q: "Kell már valamilyen szinten sportolnom ahhoz, hogy csatlakozzam?",
            a: "A legtöbb itt említett közösségnél nem. A hobbi sportklubok és sportpartner-kereső csoportok túlnyomó része kifejezetten kezdőbarát, vegyes szintekkel.",
          },
          {
            q: "Mi van, ha egyik forma sem jön be elsőre?",
            a: "Ez gyakori. Próbálj ki egy másik formátumot, mielőtt feladnád: aki csapatban nem találta meg a helyét, gyakran egy sportpartnerrel igen.",
          },
        ],
      },
    ],
  },
  {
    slug: "hol-talalok-kozossegeket-budapesten",
    title: "Hol találok közösségeket Budapesten? Gyakorlati keresési útmutató",
    metaTitle: "Hol találok közösségeket Budapesten?",
    description:
      "Lépésről lépésre: hogyan keress rá ténylegesen aktív budapesti közösségekre, Instagram-hashtagektől a Facebook-csoportokon át a közösségi listákig.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "Szinte biztos, hogy létezik neked való közösség Budapesten. A nehezebb kérdés, hogy hol és hogyan keress rá, mert a legtöbb kisebb közösségnek nincs se weboldala, se hirdetése. Ez az útmutató sorban végigveszi, hol érdemes keresni, és mire figyelj, hogy ne egy rég elhalt csoportba fuss bele.",
      },
      { type: "h2", text: "1. Határozd meg pontosan, mit keresel" },
      {
        type: "p",
        text: "Minél konkrétabb a keresésed, annál könnyebb lesz rátalálni. A 'sportolni szeretnék' helyett gondolj inkább arra, hogy 'kezdőbarát, heti futás, nem versenyszerű'. A pontos kifejezés később a keresési kulcsszavad is lesz.",
      },
      { type: "h2", text: "2. Keress hashtaggel és helyszín szerint Instagramon" },
      {
        type: "p",
        text: "A budapesti kisközösségek nagy része ma elsősorban Instagramon él, gyakran saját weboldal nélkül. Keress rá a tevékenység magyar és angol nevére 'budapest' vagy 'bp' toldalékkal (pl. #futóklubbudapest, #runclubbudapest), és a hashtagek mellett a helyszín szerinti találatokat is nézd meg. Mielőtt bármit komolyan vennél, nézd meg, mikor posztoltak utoljára: egy fél éve néma fiók valószínűleg már nem aktív.",
      },
      { type: "h2", text: "3. Nézz rá a nagyobb platformokra is" },
      {
        type: "p",
        text: "A Facebook-csoportok és a Meetup jól jönnek, ha szervezettebb, visszatérő eseményt keresel, bár itt gyakrabban futsz bele régóta inaktív csoportokba. Ránézésre a tagszám sosem elég, mindig az utolsó esemény dátuma mondja meg, hogy él-e még a közösség.",
      },
      { type: "h2", text: "4. Használj gyűjtőoldalt, ha egyszerre több kategóriát néznél át" },
      {
        type: "p",
        text: "Ha azt szeretnéd átlátni, egyáltalán mi létezik Budapesten kategória szerint, egy kézzel válogatott gyűjtőlista gyorsabb, mint platformonként külön keresgélni. A Budapesti Közösségek ezért gyűjti egy helyre az aktív klubokat, kategóriánként böngészhetően.",
      },
      { type: "h2", text: "5. Ne hagyd ki az offline csatornákat" },
      {
        type: "p",
        text: "Nem minden közösség hirdeti magát online. Kerületi közösségi házak faliújságjai, könyvtárak programfüzetei és a szomszédos kávézók hirdetőfelületei sokszor olyan apró, helyi közösségekről árulkodnak, amelyek sosem fognak feljönni egy internetes keresésre.",
      },
      {
        type: "table",
        headers: ["Csatorna", "Mire jó", "Mire kevésbé"],
        rows: [
          ["Instagram hashtag", "Friss, kis, informális csapatokra", "Nehéz rendszerezetten keresni benne"],
          ["Facebook csoportok", "Szervezettebb, visszatérő eseményekre", "Sok az inaktív csoport"],
          ["Gyűjtőlista (pl. ez az oldal)", "Gyors áttekintésre kategória szerint", "Nem minden mikroközösség kerül fel rá"],
          ["Offline hirdetőfelületek", "Helyi, kerületi közösségekre", "Lassú, nem kereshető online"],
        ],
      },
      {
        type: "citation",
        text: "Pew Research Center: hogyan használják az emberek a közösségi médiát helyi csoportok és érdeklődési körök megtalálására",
        href: "https://www.pewresearch.org/internet/2021/09/23/social-media-use-in-2021/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Honnan tudom, hogy egy közösség még aktív-e?",
            a: "Nézd meg az utolsó posztot vagy eseményt. Ha néhány héten belüli, valószínűleg aktív. Ha fél évnél régebbi, érdemes előtte üzenetben rákérdezni, mielőtt elmennél egy alkalomra.",
          },
          {
            q: "Mennyi időt érdemes keresésre szánni, mielőtt csatlakoznék valamihez?",
            a: "Egy-két estét bőven elég, ha konkrét kifejezéssel keresel. Ha egy hétnél tovább tart, és semmi nem jön be, valószínűleg túl általános a keresésed, érdemes pontosítani.",
          },
          {
            q: "Mi van, ha a keresett téma túl niche, és semmit nem találok?",
            a: "Ilyenkor érdemes egy tágabb, rokon kategóriában keresni, és onnan rákérdezni, van-e valaki, aki tud a szűkebb témádhoz illő csoportról. A legtöbb niche közösség szájhagyomány útján terjed.",
          },
          {
            q: "Hol tudok ismerkedni Budapesten?",
            a: "Induláshoz nézd át a Budapesti Közösségek kategóriánkénti listáját: ott egy helyen látod, milyen aktív, ingyenesen látogatható közösségek vannak a városban, Instagram- vagy weboldal-linkkel.",
          },
        ],
      },
    ],
  },
  {
    slug: "budapesti-kozossegi-utmutato-ujonnan-erkezetteknek",
    title: "Budapesti közösségi útmutató újonnan érkezetteknek: az első hónap",
    metaTitle: "Közösségi útmutató újonnan érkezetteknek Budapesten",
    description:
      "Ütemterv: mit érdemes csinálni az első héten, a második héten és az első hónap végére, ha most költöztél Budapestre, és közösséget keresnél.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "A legtöbb útmutató azt mondja meg, melyik platformot nézd meg. Ez másról szól: arról, milyen sorrendben és mikor érdemes lépned, ha most érkeztél Budapestre, és négy hét alatt szeretnél eljutni odáig, hogy legyen legalább egy rendszeres közösséged.",
      },
      { type: "h2", text: "1. hét: térképezd fel, mi érdekel" },
      {
        type: "p",
        text: "Az első héten még ne csatlakozz semmihez, csak nézz körbe. Böngéssz végig egy kategorizált közösségi listát, és jegyezd fel 3-4 olyan tevékenységet, amit egyébként is szívesen csinálnál, függetlenül attól, hogy van-e hozzá közösség. Ez később leszűkíti, mit érdemes ténylegesen keresned.",
      },
      { type: "h2", text: "2. hét: küldj üzenetet, ne csak böngéssz" },
      {
        type: "p",
        text: "A második héten válassz ki 2-3 közösséget a listádról, és írj nekik rövid üzenetet: mikor van a következő alkalom, kell-e előzetes jelentkezés, mit érdemes vinni. A legtöbb budapesti közösség szervezője gyorsan válaszol, és ez a lépés sokkal biztosabb, mint csak kiposztolt időpontra hagyatkozni.",
      },
      { type: "h2", text: "3. hét: menj el az első alkalomra" },
      {
        type: "p",
        text: "Válaszd azt a közösséget elsőnek, ahol a legalacsonyabb a belépési küszöb: ingyenes, nem kell hozzá felszerelés, és rendszeresen ismétlődik. Ha az első alkalom nem jön be, az is a folyamat része.",
      },
      { type: "h2", text: "4. hét: szűkíts, és válassz ki egy fix pontot a hetedre" },
      {
        type: "p",
        text: "A hónap végére jellemzően már van egy-két közösség, ami jobban bejött a többinél. Ekkorra érdemes ezt beépíteni a heti rutinodba fix pontként, mert az ismerősségből a rendszeres találkozások alatt lesz barátság.",
      },
      {
        type: "table",
        headers: ["Időszak", "Teendő", "Cél"],
        rows: [
          ["1. hét", "Felmérés, kategóriák böngészése", "Kiderül, mi érdekel"],
          ["2. hét", "Üzenetküldés 2-3 közösségnek", "Gyakorlati infók, bátorság"],
          ["3. hét", "Első alkalom, alacsony küszöbű közösségnél", "Első tapasztalat"],
          ["4. hét", "Fix pont beépítése a hétbe", "Rendszeresség, tartós ismeretség"],
        ],
      },
      {
        type: "citation",
        text: "InterNations: Budapest expat közösségi útmutató",
        href: "https://www.internations.org/budapest-expats",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mi van, ha az első hónap végére sem találok semmit, ami bejön?",
            a: "Ez nem szokatlan, különösen, ha niche érdeklődésed van. Ilyenkor érdemes egy hónappal meghosszabbítani a folyamatot, és közben a legszűkebb érdeklődési körödön túl tágabb kategóriákat is kipróbálni.",
          },
          {
            q: "Érdemes egyszerre több közösségbe is bejárni az első hónapban?",
            a: "Igen, sőt ajánlott. Két-három párhuzamos próbálkozás gyorsabban megmutatja, melyik közösségi forma illik hozzád, mint ha végigvárnál egyet, mielőtt a következőt kipróbálnád.",
          },
          {
            q: "Kell magyarul tudnom ehhez az ütemtervhez?",
            a: "Nem feltétlenül. Sok budapesti közösség angolul is működik, ezt a leírásukban vagy a szervezővel váltott első üzenetben érdemes tisztázni.",
          },
        ],
      },
    ],
  },
  {
    slug: "hogyan-mukodik-egy-kezdo-sportklub-budapesten",
    title: "Hogyan működik egy kezdő sportklub Budapesten? Ár, regisztráció, próbaalkalom",
    metaTitle: "Hogyan működik egy kezdő sportklub Budapesten?",
    description:
      "Mi vár rád a gyakorlatban egy kezdő sportklubban: kell-e fizetni, hogyan zajlik egy próbaalkalom, és milyen felszerelést kell vinned elsőre.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "Az első alkalom előtt a legtöbben attól tartanak, hogy nem tudják, mire számítsanak a gyakorlatban. Kell fizetni? Kell előre jelentkezni? Mit vigyél magaddal? Ez az útmutató ezeket a logisztikai részleteket veszi végig.",
      },
      { type: "h2", text: "Kell fizetni a csatlakozásért?" },
      {
        type: "p",
        text: "A budapesti hobbi sportklubok túlnyomó része ingyenes, különösen azok, amelyek informális, baráti közösségként szerveződnek (futás, utcai kosárlabda, túrázás). Ahol mégis van költség, az jellemzően pályabérlésből adódik (pl. padel, tenisz, pickleball), és a klub ezt a résztvevők között osztja szét, külön tagdíj nélkül.",
      },
      { type: "h2", text: "Hogyan zajlik egy próbaalkalom?" },
      {
        type: "p",
        text: "A legtöbb klubnál nincs formális 'próbaalkalom' fogalom, egyszerűen megjelensz az első rendszeres eseményen. Érdemes előtte írni a szervezőnek, hogy jelezd, új vagy, mert sok csoport külön köszönti az újonnan érkezőket, és segít beilleszkedni.",
      },
      {
        type: "table",
        headers: ["Sportág", "Jellemző költség", "Mit vigyél elsőre"],
        rows: [
          ["Futás", "Ingyenes", "Futócipő, réteges ruházat"],
          ["Utcai kosárlabda / streetball", "Ingyenes", "Sportcipő"],
          ["Kerékpáros klub", "Ingyenes", "Saját kerékpár, bukósisak"],
          ["Padel / tenisz / pickleball", "Pályabérlés megosztva", "Sportcipő, kényelmes ruházat (ütő gyakran kölcsönözhető)"],
          ["Túrázás", "Ingyenes", "Túrabakancs, víz, réteges ruházat"],
        ],
      },
      { type: "h2", text: "Mit kérdezz meg előre a szervezőtől?" },
      {
        type: "list",
        items: [
          "Van-e bármilyen költség az alkalmon, és ha igen, helyszínen vagy előre kell fizetni",
          "Kell-e saját felszerelés, vagy van lehetőség kölcsönzésre az első alkalomra",
          "Van-e létszámkorlát vagy előzetes jelentkezés, különösen pályafoglalást igénylő sportoknál",
          "Mennyire kezdőbarát az adott alkalom, vagy inkább haladóknak szól aznap",
        ],
      },
      {
        type: "citation",
        text: "Harvard Health Publishing: miért segít jobban a motivációban, ha nem egyedül sportolsz",
        href: "https://www.health.harvard.edu/heart-health/need-more-inspiration-to-exercise-dont-go-it-alone",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell előzetesen bejelentkeznem egy futóklubhoz?",
            a: "A legtöbb esetben nem, elég megjelenni a megadott időpontban és helyszínen. Pályafoglalást igénylő sportoknál (pl. padel) viszont érdemes előre szólni, mert ott létszámkorlát lehet.",
          },
          {
            q: "Mi van, ha nincs saját felszerelésem?",
            a: "Sok ütős sportnál (padel, tenisz) az első alkalomra kölcsönözhető felszerelés, ezt érdemes előre egyeztetni a szervezővel. Futáshoz, túrázáshoz viszont saját cipő szükséges.",
          },
          {
            q: "Mennyibe kerül egy átlagos alkalom, ha nem ingyenes a sportág?",
            a: "Pályabérlést igénylő sportoknál jellemzően pár ezer forint fejenként, megosztva a résztvevők között. Ez klubonként és pályánként eltér, ezért érdemes rákérdezni.",
          },
        ],
      },
    ],
  },
  {
    slug: "most-vegeztem-az-egyetemmel-elfogyott-a-baratikorom",
    title: "Most végeztem az egyetemmel, és elfogyott a baráti köröm: mi legyen most?",
    metaTitle: "Végeztem az egyetemmel, elfogyott a baráti köröm",
    description:
      "Az egyetem automatikusan adta a társaságot: évfolyamtársak, kollégium, közös órák. A munka után ez megszűnik. Mit tegyél, ha a diploma után hirtelen üresen tátong a naptárad?",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Az egyetemen a társasági élet nem igényelt tervezést: ott voltak az évfolyamtársak, a kollégium, a közös szünetek. Munkába állás után ez a struktúra egyik napról a másikra eltűnik. A kollégák nem feltétlenül lesznek barátok, és hirtelen te magad felelsz azért, hogy legyen kivel találkozni hétvégén.",
      },
      { type: "h2", text: "Miért nehezebb ez, mint amilyennek tűnik" },
      {
        type: "p",
        text: "Az egyetem alatt a barátság szinte ingyen jött: napi szinten ugyanazokkal az emberekkel voltál egy térben, akarva-akaratlanul. Munka mellett ehhez tudatosan kell teret teremteni, és ez másfajta energiát igényel, mint amihez hozzászoktál. Nem azért nehéz, mert valamit rosszul csinálsz, hanem mert a korábbi rendszer, ami eddig helyetted dolgozott, megszűnt.",
      },
      { type: "h2", text: "Mit keress, ha friss diplomásként indulsz újra?" },
      {
        type: "list",
        items: [
          "Heti rendszerességű, visszatérő alkalmat, nem egyszeri eseményt, mert ez pótolja leginkább az egyetemi évfolyam ismétlődő találkozásait",
          "Olyan közösséget, ahol a frissen végzettek mellett más korosztályok és hátterek is jelen vannak, mert így gyorsabban kialakul egy tágabb kapcsolati háló",
          "Alacsony anyagi és időbeli belépési küszöböt, amíg az új munkahelyi rutinodhoz igazodsz",
        ],
      },
      {
        type: "clublist",
        items: [
          {
            name: "TIA Game Cave",
            note: "Ingyenes társasjáték-közösség, ahol a játék adja a beszélgetés alapját, tehát nem kell a semmiből társalgást kezdeni.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Havervagy",
            note: "Kifejezetten azoknak szól, akik új baráti kört keresnek: maga az ismerkedés a program, kötött tevékenység nincs.",
            href: "https://www.instagram.com/havervagy/",
          },
        ],
      },
      { type: "h2", text: "Mivel ne kezdj?" },
      {
        type: "p",
        text: "Kerüld az egyszeri, nagy létszámú networking eseményeket, amíg nincs meg a saját rutinod. Ezek sok energiát visznek el, és ritkán vezetnek visszatérő kapcsolathoz, mert a résztvevők maguk sem térnek vissza. Egy kisebb, heti alkalom sokkal gyorsabban hoz visszatérő ismerősöket, mint egy évi egyszeri nagy rendezvény.",
      },
      {
        type: "citation",
        text: "American Psychological Association: hogyan hat a nagy élethelyzeti váltás a társas kapcsolatokra",
        href: "https://www.apa.org/topics/healthy-workplaces/make-friends",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mennyi idő alatt alakul ki egy új baráti kör diploma után?",
            a: "Reálisan két-három hónap, ha heti rendszerességgel jársz ugyanoda. Ennél gyorsabban ritkán történik, és ez teljesen normális.",
          },
          {
            q: "Mi van, ha a kollégáimmal szeretnék inkább barátkozni?",
            a: "Ez is működhet, de ne csak erre építs: a munkahelyi kapcsolatok gyakran a munkahelyváltással megszűnnek, ezért érdemes emellett egy attól független közösséget is keresni.",
          },
          {
            q: "Muszáj kifejezetten fiatal felnőtteknek szóló közösséget keresnem?",
            a: "Nem feltétlenül. A vegyes korosztályú közösségek gyakran stabilabbak és kevésbé jönnek-mennek a tagjai, mint a kifejezetten egyetemistáknak vagy frissdiplomásoknak szóló csoportok.",
          },
        ],
      },
    ],
  },
  {
    slug: "felmondtam-es-hazakoltoztem-hogyan-epits-uj-kozosseget",
    title: "Felmondtam és hazaköltöztem: hogyan építs új közösséget Budapesten?",
    metaTitle: "Felmondtam, hazaköltöztem: új közösség Budapesten",
    description:
      "Külföldről hazaköltözve vagy egy nagy váltás után a régi baráti kör szétszéledt, az időbeosztásod pedig teljesen más, mint a többieké. Hogyan találj közösséget, ha épp újrakezdesz?",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "Ha felmondtál, külföldről hazaköltöztél, vagy más nagy váltáson mentél keresztül, kettős nehézséggel szembesülsz: a régi baráti köröd azóta szétszéledt vagy más ritmusban él, és az időbeosztásod is eltér a megszokott munkarendtől. Amíg mások kilenctől ötig dolgoznak, neked hétköznap délelőtt is szabad időd lehet, és ez furcsa módon előny is lehet.",
      },
      { type: "h2", text: "Használd ki a hétköznapi szabad időt" },
      {
        type: "p",
        text: "A legtöbb közösség hétvégén vagy este találkozik, mert a tagjai munka mellett szervezik az életüket. Ha neked hétköznap napközben is van szabad időd, olyan alkalmakra is bejuthatsz, amik egyébként tele vannak munkaidőben dolgozókkal, és ahol kevesebb a tolongás, könnyebb megismerkedni valakivel.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Margitszigeti Jóga",
            note: "Szabadtéri, közösségi jógaórák, amelyek gyakran hétköznap délelőtt is tartanak alkalmakat, tehát jól illeszkednek egy rugalmasabb napirendhez.",
            href: "https://www.instagram.com/margitszigetijoga.hu/",
          },
          {
            name: "Budapest Bike Maffia",
            note: "Önkéntes kerékpáros akciók, amelyekhez egy-egy alkalomra is lehet csatlakozni, elköteleződés nélkül, gyakran hétközben is.",
            href: "https://bikemaffia.com/",
          },
          {
            name: "Budapest Digital Nomads",
            note: "Facebook közösség, ahol az esti programok mellett napközbeni, rugalmas időbeosztású találkozók is rendszeresen szerveződnek.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
        ],
      },
      { type: "h2", text: "Ne várd el magadtól, hogy azonnal ugyanott tarts, mint elköltözés előtt" },
      {
        type: "p",
        text: "Egy nagy váltás után természetes, hogy a társasági életed is nulláról épül újra, még akkor is, ha korábban már volt egyszer kiterjedt baráti köröd ugyanabban a városban. A régi kapcsolatok egy része megmarad, de nem fogja automatikusan pótolni a napi szintű társaságot, amire szükséged van. Ezt tudatosan, új közösségekkel kell újraépíteni.",
      },
      { type: "h2", text: "Keress olyan közösséget, ami hasonló váltáson átesőket is vonz" },
      {
        type: "p",
        text: "A digitális nomád és startup közösségek tagjai gyakran maguk is most érkeztek vagy most váltottak irányt valamilyen formában, ezért nyitottabbak az új ismerkedésre, mint egy régóta zárt, bejáratott baráti társaság. Nem kell csak ilyen közösségekhez járnod, de jó kiindulópont, ha most kezdesz mindent újra.",
      },
      {
        type: "citation",
        text: "Harvard Business Review: hogyan építs újra társasági kapcsolatokat egy nagy karrierváltás után",
        href: "https://hbr.org/2022/05/how-to-make-friends-as-an-adult",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mennyi idő alatt épül újra egy teljes baráti kör egy nagy váltás után?",
            a: "Jellemzően fél év, mire kialakul néhány rendszeres kapcsolat. Ez hosszabb, mint amire sokan számítanak, és teljesen normális.",
          },
          {
            q: "Érdemes csak olyan közösséget keresnem, ahol mindenki hasonló váltáson van túl?",
            a: "Nem feltétlenül, de kezdésnek sokat segíthet, mert ott eleve nyitottabb a légkör az új ismerkedésre, mint egy régóta összeszokott csoportnál.",
          },
          {
            q: "Mi van, ha a régi baráti köröm egy része még Budapesten van?",
            a: "Érdemes velük is tartani a kapcsolatot, de ne csak rájuk építs: ha más ritmusban élnek, mint te, a napi szintű társaság hiányát ettől függetlenül új közösséggel érdemes pótolni.",
          },
        ],
      },
    ],
  },
  {
    slug: "30-utan-nehez-barator-talalni-budapesten",
    title: "30 után nehéz barátot találni? Ezek a budapesti közösségek alacsony belépési küszöbbel indítanak",
    metaTitle: "30 után nehéz barátot találni Budapesten?",
    description:
      "Harmincon túl már nincs meg az iskola, az egyetem vagy a kollégium automatikus társasága, és sokszor az is nyomaszt, hogy egyedül állj be egy ismeretlen csoportba. Ez a lista ehhez ad kiindulópontot.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Harminc fölött a legtöbb barátság már nem úgy jön létre, mint fiatalabb korban: nincs iskola, kollégium vagy egyetem, ami automatikusan egy térbe gyűjtene embereket. Ezt tetézi egy másik érzés is, hogy mintha már túl késő lenne elindulni egy ismeretlen csoporthoz, és mindenki másnak már megvan a maga bejáratott baráti köre. Ez utóbbi szinte sosem igaz annyira, mint amennyire érződik.",
      },
      { type: "h2", text: "Miért érződik ez nehezebbnek, mint tényleg az" },
      {
        type: "p",
        text: "A legtöbb felnőtt közösség folyamatosan cserélődik: valaki elköltözik, valakinek megváltozik az időbeosztása, és rendszeresen érkeznek új emberek is. Amit kívülről zárt, régóta összeszokott csoportnak látsz, belülről gyakran sokkal nyitottabb, mint gondolnád, egyszerűen azért, mert a szervezők is tudják, hogy a fluktuáció a felnőttkori közösségek természetes velejárója.",
      },
      { type: "h2", text: "Hol a legalacsonyabb a belépési küszöb?" },
      {
        type: "p",
        text: "A legkönnyebb belépő azok a közösségek, ahol a formátum mindent megold: elég megjelenned, ismerősre és beszélgetésindításra nincs szükség.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "TIA Game Cave",
            note: "A társasjáték adja a beszélgetési alapot, tehát nem neked kell társalgást indítanod: egy parti alatt szinte automatikusan megismersz pár embert.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Hot Girls Walk Club Budapest",
            note: "Közös séták, ahol a mozgás adja a keretet, és nincs bemutatkozókör vagy elvárt előzetes ismeretség.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
          {
            name: "Toastmasters Magyarország",
            note: "Strukturált, kiszámítható formátum, ahol előre tudod, mi fog történni, és vendégként meghallgatóként is be lehet ülni egy alkalomra.",
            href: "https://toastmasters.hu/klubok/",
          },
          {
            name: "Input fiatal felnőtt közösség",
            note: "Kifejezetten 25-33 éveseknek szól, tehát pont azt a korosztályt gyűjti, amelyik egyetem után, dolgozva szokott elszigetelődni. Minden vasárnap este találkoznak a VIII. kerületi Jézus Szíve jezsuita templomban, a 17:30-as mise után. Ingyenes, magyar nyelvű.",
            href: "/klub/input-fiatal-felnott-kozosseg",
          },
          {
            name: "Budapest Silent Book Club",
            note: "Mindenki a saját könyvét olvassa egy órán át, és csak utána beszélgettek, így nem kell rögtön az első percben társalognod. Havonta többször tartanak alkalmat könyvtárakban, magyarul és angolul is, ingyenesen.",
            href: "/klub/budapest-silent-book-club",
          },
        ],
      },
      { type: "h2", text: "Adj neki legalább három alkalmat" },
      {
        type: "p",
        text: "Harminc fölött az első alkalom ritkán hoz azonnali, mély barátságot, és ez nem a te hibád. A legtöbb felnőtt közösségnél a második vagy harmadik alkalomra alakulnak ki az első név szerinti ismeretségek. Ha az első alkalom után nem érzel semmi különöset, az nem jelenti, hogy rossz helyre mentél.",
      },
      {
        type: "citation",
        text: "Harvard Business Review: miért nehezebb felnőttként barátkozni, és mit lehet tenni ellene",
        href: "https://hbr.org/2022/05/how-to-make-friends-as-an-adult",
      },
      {
        type: "faq",
        items: [
          {
            q: "Tényleg nyitottak az új tagokra a régóta működő közösségek?",
            a: "A legtöbb esetben igen, mert a szervezők tudják, hogy enélkül a közösség előbb-utóbb elfogyna. A hosszú múlt nem jelenti azt, hogy a csoport zárt lenne az új emberek felé.",
          },
          {
            q: "Mi van, ha egy adott korosztályban úgy érzem, kilógok?",
            a: "A legtöbb itt listázott közösség kifejezetten vegyes korosztályú, és a tevékenység maga köti össze az embereket, nem az életkor. Ha mégis kirívóan más korosztály jár egy adott alkalomra, érdemes másik, hasonló témájú közösséget is kipróbálni.",
          },
          {
            q: "Mennyi idő alatt várható el reálisan az első barátság?",
            a: "Két-három hónap heti rendszerességgel a legtöbb esetben elég az első, a közösségen kívül is működő barátsághoz. Ennél rövidebb idő alatt is megtörténhet, de ne ezt várd el alapból.",
          },
        ],
      },
    ],
  },
  {
    slug: "van-outdoor-boulder-lehetoseg-budapesten",
    title: "Van outdoor boulder lehetőség Budapesten? Valódi szabadtéri helyszínek",
    metaTitle: "Boulder Budapesten: szabadtéri helyszínek és beltéri termek",
    description:
      "Budapest elsősorban a termeiről ismert, de a budai-hegyekben valódi, természetes sziklás boulder helyszínek is vannak. Végigvesszük, hol, miért nincs hozzá ingyenes közösség, és melyik beltéri terembe mehetsz helyette.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-21",
    body: [
      {
        type: "p",
        text: "A rövid válasz igen: a beltéri boulder termek mellett a budai-hegységben több természetes mészkősziklás helyszín is van, ahol egész évben lehet boulderezni. A hosszabb válasz viszont az, hogy ezekhez nem tartozik ingyenes, laza közösség, és ennek konkrét, szabályozási oka van.",
      },
      { type: "h2", text: "Hol vannak a valódi szabadtéri boulder helyszínek?" },
      {
        type: "clublist",
        items: [
          {
            name: "Oroszlán-sziklák",
            note: "A Kecske-hegy déli oldalán található természetes mészkősziklák, kifejezetten boulderezésre alkalmas falszakaszokkal, 2-10 méteres magasságban, változatos nehézségi szinteken.",
            href: "https://www.thecrag.com/en/climbing/hungary/budapest/area/4701577743",
          },
          {
            name: "Francia-bánya",
            note: "A Látó-hegy északi oldalán található 200 méter széles, 5-6 méter magas sziklafal, Budapest egyik legnépszerűbb gyakorlóhelye, egész évben jól mászható.",
            href: "https://www.termeszetjaro.hu/hu/list/sziklamaszo-helyek/201908310/",
          },
          {
            name: "Kecske-hegyi kőfejtő",
            note: "Egykori kőfejtő áthajló mészkőfalakkal, ami eső és hó ellen is védett, tehát rosszabb időben is mászható marad.",
            href: "https://www.termeszetjaro.hu/hu/poi/sziklamaszas/kecske-hegyi-kofejto-sziklamaszo-hely-/55776114/",
          },
        ],
      },
      {
        type: "p",
        text: "Mindhárom helyszín tömegközlekedéssel megközelíthető, és a budai-hegység más pontjain (Róka-hegy, Kis-Sváb-hegy, Mátyás-hegy) is található további sziklamászó terep, bár ezek inkább kötélbiztosításos sportmászásra, nem kifejezetten boulderezésre vannak kiépítve.",
      },
      { type: "h2", text: "Miért nincs ehhez ingyenes, laza közösség?" },
      {
        type: "p",
        text: "Ennek szabályozási oka van. A magyarországi hivatalos sziklamászó helyekre (így a fentiekre is) a belépéshez jellemzően MHSSZ-tagság (Magyar Hegy- és Sportmászó Szövetség) és egy ahhoz kötött sziklamászó engedély szükséges. Ezt gyakorlatban csak fizetős egyesületi tagsággal lehet megszerezni, ezért a budapesti sziklamászó csoportok szinte kivétel nélkül tagdíjas egyesületek. Ingyenes, Instagramon szerveződő társaságot, amilyet a futásnál vagy a túrázásnál megszoktunk, itt nem találsz.",
      },
      { type: "h2", text: "Mi van, ha mégis kipróbálnád?" },
      {
        type: "p",
        text: "Ha kezdőként először csak kipróbálnád, egyszerűbb egy beltéri boulder teremben indulni (ott nincs engedély vagy tagság, csak belépőjegy), és onnan érdemes tájékozódni egy sziklamászó egyesületnél, ha a szabadtéri verzió is érdekel. A legtöbb egyesület (pl. Gi Falmászó Klub, Krea-Túra) szervez outdoor túrákat a tagjainak, cserébe éves tagdíjért és az MHSSZ-engedélyért.",
      },
      { type: "h2", text: "Beltéri boulder termek Budapesten" },
      {
        type: "p",
        text: "Ha egyszerűen csak boulderezni szeretnél, és nem feltétlenül sziklán, a beltéri termek a legegyszerűbb belépők: nem kell hozzájuk engedély vagy tagság, elég a belépőjegy. Az alábbi termek mind működő budapesti helyek, az árakat és a nyitvatartást a saját oldalukon érdemes ellenőrizni.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mountex Boulder",
            note: "A Váci úton működő terem, az oldaluk szerint több mint 100 különböző nehézségű úttal, amelyeknek egy-egy szektorát hetente átépítik. Hétköznap korán reggeltől késő estig, hétvégén is nyitva tart, és specialty kávét is lehet inni.",
            href: "https://mountex.hu/szolgaltatasok/boulder",
          },
          {
            name: "Monkey Boulder",
            note: "Óbudai mászóterem, az oldaluk szerint több mint 100 mászóúttal, kezdő és haladó utakkal hat nehézségi szinten, és helyben kölcsönözhető mászócipővel.",
            href: "https://monkeyboulder.hu/",
          },
          {
            name: "Fless",
            note: "Boulder terem Zuglóban és Budán, saját megfogalmazásuk szerint barátságos közösséggel és különböző nehézségű boulderekkel.",
            href: "https://www.fless.hu/",
          },
          {
            name: "Spider Club",
            note: "Az óbudai Fényes Adolf utcai mászóközpont, ahol a kötélmászó falak mellett külön boulder terem is van. A nyitvatartás forrásonként eltér, ezért indulás előtt érdemes megnézni az oldalukat.",
            href: "https://www.spiderclub.hu/",
          },
          {
            name: "Boulder Academy Budapest",
            note: "A Lurdy Házban, a Könyves Kálmán körúton működő terem, amely a termi mászás mellett szervezett outdoor túrákat is kínál.",
            href: "https://www.boulderacademy.hu/en/programok",
          },
        ],
      },
      {
        type: "citation",
        text: "Magyar Hegy- és Sportmászó Szövetség: sziklamászás és az ehhez szükséges engedély",
        href: "https://mhssz.hu/sziklamaszas/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Ingyenes a szabadtéri boulderezés Budapesten?",
            a: "Maga a sziklafal ingyenes, de a hivatalos belépéshez szükséges MHSSZ-engedélyhez tagdíjas egyesületi tagság kell. Emiatt a gyakorlatban nem ingyenes, ha a szabályok szerint szeretnél menni.",
          },
          {
            q: "Kezdőként mehetek egyedül az Oroszlán-sziklákhoz vagy a Francia-bányához?",
            a: "Lehetséges, de nem ajánlott felszerelés, tapasztalat vagy kísérő nélkül. Érdemes először beltéri teremben gyakorolni, és onnantól egy egyesület szervezett túráján kijutni a sziklára.",
          },
          {
            q: "Van egyáltalán ingyenes budapesti közösség, amihez csatlakozhatok ezzel kapcsolatban?",
            a: "Jelenleg nem találtunk kifejezetten erre szakosodott, ingyenes, tagdíj nélküli közösséget. Ha ez változik, és felbukkan egy ingyenes csoport, frissítjük ezt a cikket és a klublistánkat is.",
          },
        ],
      },
    ],
  },
  {
    slug: "van-hobbi-foci-lehetoseg-budapesten",
    title: "Van hobbi foci lehetőség Budapesten, amihez bárki csatlakozhat?",
    metaTitle: "Van hobbi foci Budapesten?",
    description:
      "A foci Budapesten másként szerveződik, mint a futás vagy a társasjáték: ingyenes, csak-gyere-ki klubot nem találtunk. Van viszont egy ingyenes platform alkalmi meccsekhez, és a női foci kezdőknek is külön lehetőségeket kínál, ezeket is megmutatjuk.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A rövid válasz: nem úgy, ahogy a futásnál vagy a társasjátéknál megszoktad. Nem találtunk egyetlen aktív, ingyenes, laza közösséget sem, ahova elég csak megjelenni egy meccsre. A foci Budapesten alapvetően másképp van felépítve, és ennek megvan a maga oka.",
      },
      { type: "h2", text: "Miért más ez, mint a futás vagy a túrázás?" },
      {
        type: "p",
        text: "A legtöbb budapesti hobbi sportközösség (futás, túrázás, utcai kosárlabda) azért tud ingyenes és nyitott lenni, mert nincs fix létszámhoz kötve: eggyel több vagy kevesebb ember nem borítja fel az egészet. A focinál ez másképp működik, mert egy mérkőzéshez pontos létszám és egy már összeszokott csapat kell, ezért a belépés szinte mindig vagy egy csapathoz való csatlakozást, vagy egy fizetős, szervezett keretet jelent.",
      },
      { type: "h2", text: "Milyen lehetőségek vannak?" },
      {
        type: "clublist",
        items: [
          {
            name: "Grundfoci.hu",
            note: "Amatőr focicsapatok piactere Budapesten és környékén: csapatok keresnek játékosokat, játékosok keresnek csapatot. Adatbázisként működik: jelentkezést küldhetsz egy hozzád közeli csapatnak.",
            href: "http://www.grundfoci.hu/",
          },
          {
            name: "Pestifoci.hu",
            note: "Amatőr focihírek és csapatlista oldala, ahol végig tudod nézni, mely budapesti csapatok keresnek játékosokat. A Grundfocihoz hasonlóan itt is csapatokhoz lehet csatlakozni, alkalmi egyéni részvételre nem való.",
            href: "https://pestifoci.hu/index.php/csapatlista",
          },
          {
            name: "Amazon Foci SE",
            note: "Női és lány futsal közösség 2015 óta, ingyenes próba-edzéssel az első alkalomra. Ez a legközelebb áll ahhoz a formátumhoz, amit más sportoknál megszoktunk, de a próba után már klubtagságról van szó.",
            href: "https://amazonfoci.hu/",
          },
        ],
      },
      { type: "h2", text: "Női foci Budapesten: hova mehetsz kezdőként?" },
      {
        type: "p",
        text: "Az amatőr női foci keresett téma, és a női hobbicsapatok általában kifejezetten várják a teljesen kezdő játékosokat is. Ezeknél a belépés ugyanúgy csapathoz csatlakozást jelent, mint máshol, de a hangulat és a szint kezdőbarát.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Amazon Foci SE",
            note: "Az oldaluk szerint 2015 óta működő női és lány futsal-egyesület, felnőtt szabadidős csoportokkal. A teljesen kezdő felnőtt csoport hétfőn és szerdán 18:00 és 19:30 között edz a XI. kerületi Futball Arénában (Fehérvári út), és ingyenes próbaedzésre bármikor mehetsz.",
            href: "https://amazonfoci.hu/",
          },
          {
            name: "Cselszik női focicsapat",
            note: "Önmagát hobbicsapatnak nevező, baráti hangulatú női csapat, amelynek tagjai 20 és 55 év közöttiek, de idősebb és fiatalabb játékosokat is várnak. Az oldaluk szerint a keret nagyjából 60 fős, a tudásszint nagyon vegyes, és a teljesen kezdő, lelkes jelentkezőket is szívesen fogadják. A részvétel feltételeiről és a díjról érdemes közvetlenül náluk érdeklődni.",
            href: "https://www.cselszik.hu/",
          },
        ],
      },
      { type: "h2", text: "Mi van, ha csak alkalmanként, csapat nélkül focizgatnál?" },
      {
        type: "p",
        text: "Erre a célra sok budapesti Facebook-csoportban és -oldalon posztolnak alkalmi hirdetéseket ('hiányzik két ember pénteki focihoz'), de ezek szétszórtan, oldalanként máshol jelennek meg, és nehéz megbízhatóan nyomon követni őket. Van viszont egy platform, ami pontosan ezt a problémát oldja meg egy helyen.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "TeamGames.hu",
            note: "Ingyenes csapattárs- és játékoskereső oldal focihoz és más sportokhoz is: bejelentkezés után megye és város szerint szűrve látod, ki keres hozzád hasonló szinten játszótársat egy adott időpontra, akár egyszeri alkalomra, akár rendszeresen. Pontosan azt helyettesíti strukturáltan, amit máshol Facebook-csoportokban posztolgatnak az emberek.",
            href: "https://teamgames.hu/",
          },
        ],
      },
      {
        type: "p",
        text: "A különbség egy klubhoz képest az, hogy itt alkalmanként találsz új embereket egy adott meccshez. Ha mégis egy fix, visszatérő csapatot keresel, a Grundfoci vagy a Pestifoci csapatlistája jobban illik erre a célra.",
      },
      {
        type: "citation",
        text: "GyakoriKérdések: hogyan lehet csatlakozni egy amatőr budapesti focicsapathoz",
        href: "https://www.gyakorikerdesek.hu/sport-mozgas__labdajatekok__2217570-egy-amator-budapesti-focicsapatba-szeretnek-jatszani-hogyan-lehet-jelentkezni",
      },
      {
        type: "faq",
        items: [
          {
            q: "Van ingyenes, csak-gyere-ki hobbi foci közösség Budapesten?",
            a: "Egy stabil, Instagramon vagy weboldalon hirdető klub formájában nem találtunk ilyet. Az alkalmi, csapat nélküli részvételre viszont van ingyenes megoldás: a TeamGames.hu, ahol egy adott időpontra kereshetsz játékostársakat, anélkül hogy egy fix csapathoz kellene tartoznod.",
          },
          {
            q: "Hogyan kezdjek, ha nincs csapatom?",
            a: "A Grundfoci.hu vagy a Pestifoci.hu csapatlistáján böngészve találhatsz olyan csapatokat, amelyek kifejezetten új játékosokat keresnek, és jelentkezhetsz náluk.",
          },
          {
            q: "Mibe kerül focizni Budapesten, ha nincs saját csapatod?",
            a: "Alkalmi, csapat nélküli mérkőzéseknél jellemzően a pályabérletet osztják el a résztvevők között, ez fejenként pár ezer forint. Egy csapathoz csatlakozva ez tagdíj vagy rendszeres hozzájárulás formájában jelentkezhet.",
          },
          {
            q: "Van amatőr női foci Budapesten, ahova kezdőként is mehetek?",
            a: "Igen, két ilyen csapatot ismerünk: az Amazon Foci SE heti két kezdő edzést tart a XI. kerületben ingyenes próbaalkalommal, a Cselszik pedig vegyes korosztályú, baráti hangulatú hobbicsapat, ahol a teljesen kezdőket is szívesen fogadják. Mindkettőnél csapathoz csatlakozol, nem alkalmi meccsre jársz.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha ez változik, és felbukkan egy ingyenes, nyitott hobbi foci közösség Budapesten, frissítjük ezt a cikket és a klublistánkat is.",
      },
    ],
  },
  {
    slug: "szeretnek-ismerkedni-budapesten-melyik-forma-illik-hozzad",
    title: "Hol találhatsz új társaságot Budapesten? Melyik közösségi forma illik hozzád?",
    metaTitle: "Új társaság Budapesten: hol ismerkedhetsz?",
    description:
      "Társaságot keresel Budapesten? Az ismerkedési stílusod alapján mutatjuk meg, melyik budapesti közösségi kategóriával érdemes kezdened, előzetes tapasztalat nélkül.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-13",
    updatedAt: "2026-11-19",
    body: [
      {
        type: "p",
        text: "A 'hol találok új társaságot Budapesten' kérdés gyakran megakad ott, hogy nem tudod, mivel kezdd. Nem kell előre eldöntened, melyik konkrét tevékenység a tiéd: elég, ha azt tudod, milyen formában érzed magad a legkevésbé feszélyezve mások között. Ez az útmutató ezért az ismerkedési stílusodból indul ki.",
      },
      { type: "h2", text: "Ha mozgás közben ismerkednél a legszívesebben" },
      {
        type: "p",
        text: "Sokaknak könnyebb úgy beszélgetni, ha közben történik is valami: nem kell szemkontaktust tartani, és mindig van közös téma, a mai táv vagy a következő emelkedő. Ha ez rád illik, a mozgásalapú kategóriák a legjobb kezdés.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Sport",
            note: "Futóklubok, utcai kosárlabda, kerékpáros és ütős sportok közösségei, a legtöbb ingyenes és kezdőbarát.",
            href: "/klubok/sport",
          },
          {
            name: "Túra / Természetjárás",
            note: "Vezetett túrák a budai hegyekben, ahol a hosszú együtt töltött idő magától oldja a kezdeti feszültséget.",
            href: "/klubok/tura-termeszetjaras",
          },
          {
            name: "Tánc",
            note: "Social dance alkalmak, ahova nem párban kell érkezni: a partnerváltás maga a közösségi forma.",
            href: "/klubok/tanc",
          },
        ],
      },
      { type: "h2", text: "Ha inkább ülve, beszélgetve ismerkednél" },
      {
        type: "p",
        text: "Van, akinek pont a mozgás a zavaró tényező, és sokkal jobban érzi magát egy asztal körül, ahol a beszélgetés maga a program.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Társasjáték",
            note: "A játék adja a beszélgetési alapot, tehát nem neked kell társalgást kezdeményezned.",
            href: "/klubok/tarsasjatek",
          },
          {
            name: "Könyvklub",
            note: "Előre tudod, miről lesz szó, ami sokaknak pont az a biztonsági háló, ami miatt egyáltalán el mernek menni először.",
            href: "/klubok/konyvklub",
          },
          {
            name: "Nyilvános beszéd",
            note: "Strukturált, kiszámítható formátum, ahol vendégként, hallgatóként is be lehet ülni egy alkalomra.",
            href: "/klubok/nyilvanos-beszed",
          },
        ],
      },
      { type: "h2", text: "Ha nemzetközi közegben, nyelvet is gyakorolva ismerkednél" },
      {
        type: "p",
        text: "Ha szívesebben ismerkednél olyanokkal, akik maguk is most építik a budapesti kapcsolati hálójukat, a nemzetközi, expateket és helyieket vegyítő közösségek jó választás, mert ott mindenki azzal a szándékkal érkezik, hogy ismeretlenekkel beszélgessen.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Nyelvcsere / Networking",
            note: "Rotáló beszélgetések helyiekkel és külföldiekkel, nyelvtudástól függetlenül.",
            href: "/klubok/nyelvcsere-networking",
          },
          {
            name: "Networking / Digitális Nomád",
            note: "Azoknak, akik most érkeztek Budapestre dolgozni, és gyors, sűrű ismerkedést keresnek.",
            href: "/klubok/networking-digitalis-nomad",
          },
        ],
      },
      { type: "h2", text: "Ha egy adott élethelyzethez illő közösséget keresnél" },
      {
        type: "p",
        text: "Néha az számít a legtöbbet, hogy olyanok között legyél, akik hasonló élethelyzetben vannak, mint te.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Női közösség",
            note: "Közös séták és beszélgetős alkalmak, kifejezetten nőknek.",
            href: "/klubok/noi-kozosseg",
          },
          {
            name: "Szülők / Családok",
            note: "Nappali találkozók, ahova gyerekkel együtt lehet menni.",
            href: "/klubok/szulok-csaladok",
          },
          {
            name: "LMBTQ+ Közösség",
            note: "Biztonságos, befogadó tér, ahol nem kell magyarázkodni.",
            href: "/klubok/lmbtq-kozosseg",
          },
        ],
      },
      { type: "h2", text: "Ha a társaság mellett a lelki feltöltődés is szempont" },
      {
        type: "clublist",
        items: [
          {
            name: "Jóga / Wellness",
            note: "Szabadtéri jógaórák és wellness-alkalmak, amelyeket gyakran alkoholmentes társasági program követ.",
            href: "/klubok/joga-wellness",
          },
          {
            name: "Meditáció / Spiritualitás",
            note: "Önismereti közösségek, vallástól és szervezettől függetlenül.",
            href: "/klubok/meditacio-spiritualitas",
          },
          {
            name: "Katolikus Közösségek",
            note: "Imacsoportok, kórusok és beszélgetős közösségek, amelyek sok helyen kifejezetten várják az újakat.",
            href: "/klubok/katolikus-kozossegek",
          },
        ],
      },
      { type: "h2", text: "Mi van, ha egyik kategória sem ugrik be azonnal?" },
      {
        type: "p",
        text: "Valószínűleg csak még nem tudod pontosan, mit keresel. Ilyenkor érdemes a legalacsonyabb belépési küszöbű alkalommal kezdeni, ami ingyenes, nem kell hozzá felszerelés és előzetes jelentkezés, és ha az első csoport nem jön be, onnan továbblépni.",
      },
      {
        type: "citation",
        text: "Harvard Business Review: miért nehezebb felnőttként barátkozni, és mit lehet tenni ellene",
        href: "https://hbr.org/2022/05/how-to-make-friends-as-an-adult",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mi van, ha több kategória is illik rám?",
            a: "Ez teljesen rendben van, sőt ajánlott is: két-három párhuzamos próbálkozás gyorsabban megmutatja, melyik forma illik hozzád, mint ha végigvárnál egyet, mielőtt a következőt kipróbálnád.",
          },
          {
            q: "Hol tudok ismerkedni Budapesten?",
            a: "A fenti kategóriák bármelyikében, attól függően, milyen formában érzed magad a legkevésbé feszélyezve mások között. Nem kell előre tudnod a konkrét tevékenységet, elég az ismerkedési stílusodból kiindulni.",
          },
          {
            q: "Fizetnem kell azért, hogy ismerkedjek egy ilyen közösségben?",
            a: "A legtöbb itt felsorolt kategóriában a böngészés és a csatlakozás ingyenes. Ahol mégis van költség, például pályabérlésnél, azt a klub saját oldalán tünteti fel.",
          },
          {
            q: "Mennyi idő alatt alakul ki egy tartós ismeretség?",
            a: "Reálisan két-három alkalom ugyanannál a csoportnál. Az első alkalom szinte sosem hozza az első mély kapcsolatot, és ez teljesen normális.",
          },
        ],
      },
    ],
  },
  {
    slug: "esik-az-eso-vagy-hideg-van-mit-csinalj-a-kozossegeddel",
    title: "Kültéri közösségek Budapesten rossz időben: mit csinálj, ha esik vagy hideg van?",
    metaTitle: "Kültéri közösségek Budapesten rossz időben",
    description:
      "A futás, a túra és a szabadtéri jóga mind időjárásfüggő. Végigvesszük, melyik kültéri közösség megy tovább rossz időben is, és mihez fordulj, ha mégsem.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Ha a közösséged kültéri, az ősz és a tél hónapjaiban rendszeresen szembe fogsz nézni ezzel a kérdéssel: elmenjek esőben is, vagy inkább kihagyom? Egy kihagyott alkalom még nem gond, de a kihagyások könnyen sorozattá válnak, a közösséget pedig épp a rendszeresség tartja össze.",
      },
      { type: "h2", text: "Melyik kültéri közösségek bírják jobban a rossz időt?" },
      {
        type: "p",
        text: "A futóklubok jellemzően a legellenállóbbak: enyhe esőben vagy hidegben a legtöbb csoport megy tovább, és csak extrém időjárásnál (jegesedés, zivatar) mondják le az alkalmat. A túrázás ennél érzékenyebb, mert a kényelem mellett a terep is számít: sáros, csúszós ösvényen más a kockázat, mint egy városi járdán. A szabadtéri jóga és a kötetlen sétás közösségek a legidőjárás-érzékenyebbek, mert ott a program maga a kültéri élmény, amit nehéz esőben reprodukálni.",
      },
      {
        type: "table",
        headers: ["Közösségtípus", "Mennyire időjárásálló", "Mit érdemes tenni"],
        rows: [
          ["Futóklub", "Elég ellenálló", "Csak extrém időben kérdezz rá előre"],
          ["Túrázás", "Közepesen érzékeny", "Nézd meg az útvonal állapotát is, ne csak az eget"],
          ["Szabadtéri jóga, séta", "Nagyon érzékeny", "Számíts rá, hogy rossz időben gyakran elmarad"],
          ["Utcai kosárlabda, bike polo", "Közepesen érzékeny", "Nedves pályán a játék jellege is megváltozik"],
        ],
      },
      { type: "h2", text: "Mihez fordulj, ha a kültéri alkalmad mégis elmarad?" },
      {
        type: "p",
        text: "Érdemes, hogy legyen egy B-terved: egy beltéri közösség, amit ilyenkor be tudsz iktatni, hogy ne maradjon ki egy egész hét, és a rendszeresség ne szakadjon meg.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Társasjáték",
            note: "Teljesen időjárásfüggetlen, mindig beltéri helyszíneken zajlik, és rendszerint heti vagy annál sűrűbb alkalmai vannak. Csütörtökönként például az Andúril Társasjáték Klub, keddenként a Casual Board Games and Beers vár ingyenesen.",
            href: "/klubok/tarsasjatek",
          },
          {
            name: "Könyvklub",
            note: "Havi rendszerességű, de pont emiatt jó kiegészítő: ha a heti kültéri programod elmarad, a könyvklub egy stabil, mindig beltéri fix pont marad. A Budapest Silent Book Club havonta többször, könyvtárakban tart ingyenes alkalmat.",
            href: "/klubok/konyvklub",
          },
          {
            name: "Nyilvános beszéd",
            note: "Strukturált, beltéri alkalmak, amik sosem függenek az időjárástól.",
            href: "/klubok/nyilvanos-beszed",
          },
          {
            name: "Jóga / Wellness",
            note: "Ha mozogni szeretnél, de nem a hidegben: a H13 Kultpont ingyenes heti jóga- és tai chi alkalmai fedett helyen, fix időpontban vannak a VIII. kerületben. Előre regisztrálni kell, mert korlátozott a létszám.",
            href: "/klubok/joga-wellness",
          },
        ],
      },
      {
        type: "p",
        text: "Ha kifejezetten mozogni szeretnél rossz időben is, az olyan sportoknál, mint a padel, a tenisz vagy a pickleball, sok pálya fedett, tehát ezek a közösségek gyakorlatilag időjárásfüggetlenek, bár pályaköltséggel járnak. Ha pedig a boulderezés érdekelne, egy beltéri boulder terem (Fless, Mountex, Spider Club) egész évben ugyanúgy elérhető, függetlenül attól, mi van kint.",
      },
      { type: "h2", text: "Érdemes-e előre rákérdezni a szervezőnél?" },
      {
        type: "p",
        text: "Igen, különösen, ha messziről utaznál oda. A legtöbb közösség az Instagram-sztorijában vagy egy rövid posztban jelzi, ha az adott alkalom elmarad vagy helyszínt vált rossz idő miatt, úgyhogy érdemes az indulás előtt pár órával megnézni a profiljukat, mielőtt kiindulnál.",
      },
      {
        type: "citation",
        text: "Running Club Check-In: hogyan kommunikálj időjárás miatti lemondást a tagjaidnak",
        href: "https://runningclubcheckin.com/welcome-new-running-club-members/",
      },
      {
        type: "faq",
        items: [
          {
            q: "A legtöbb futóklub lemondja az alkalmat esőben?",
            a: "Jellemzően nem, enyhe esőben a legtöbb csoport megy tovább. Csak extrém időjárásnál (zivatar, jegesedés) szokták lemondani, és ezt általában Instagramon jelzik előre.",
          },
          {
            q: "Mi a legjobb beltéri alternatíva, ha a kültéri közösségem elmarad?",
            a: "A társasjáték-közösségek a legmegbízhatóbbak, mert teljesen időjárásfüggetlenek, és a legtöbbnek heti rendszerességű alkalma van.",
          },
          {
            q: "Érdemes-e egész télre leállni a kültéri közösségekkel?",
            a: "Nem feltétlenül. Sok futóklub és túracsoport egész télen aktív marad, csak a legextrémebb napokon marad el az alkalom. Ha viszont a program maga (szabadtéri jóga, séta) kifejezetten az időjárásra épül, reálisabb, ha egy beltéri közösséget iktatsz be erre a néhány hónapra.",
          },
        ],
      },
    ],
  },
  {
    slug: "ingyenes-heti-kozossegi-programok-budapesten",
    title: "Ingyenes programok Budapesten: heti közösségi alkalmak és ingyenes múzeumi napok",
    metaTitle: "Ingyenes programok Budapesten: heti alkalmak, múzeumi napok",
    description:
      "Milyen ingyenes programok vannak Budapesten? Napról napra a heti közösségi alkalmak, amelyekre egyedül is mehetsz, plusz az ingyenes múzeumi napok és könyvtári programok.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-26",
    updatedAt: "2026-12-18",
    body: [
      {
        type: "p",
        text: "Milyen ingyenes programok vannak Budapesten hetente? Itt csak olyanok szerepelnek, amelyek ingyenesek vagy adományalapúak, minden héten vagy kéthetente ugyanazon a napon vannak, és egyedül, kezdőként is mehetsz rájuk. Például kedd esténként a Casual Board Games and Beers a VI. kerületben, csütörtökön 18 és 23 óra között az Andúril társasjáték-klub a XIII. kerületben. A teljes hét napokra bontva lejjebb következik.",
      },
      {
        type: "p",
        text: "Egy közösségben általában csak a sokadik alkalom után érzed magad otthon. Egy amerikai kutatás szerint nagyjából 50 órányi közös idő kell ahhoz, hogy egy ismerősből haver legyen, és 200 óra felett lesz valakiből közeli barát. Ehhez pedig egy olyan alkalom kell, ahova minden héten ugyanakkor visszamész.",
      },
      {
        type: "p",
        text: "Ezért ebben a listában csak olyan programok szerepelnek, amelyek ingyenesek vagy adományalapúak, hetente vagy kéthetente ugyanazon a napon vannak, és kezdőként, egyedül is mehetsz rájuk. Mindegyiket 2026 októberében ellenőriztük, de az időpontok változhatnak, ezért indulás előtt nézd meg a közösség saját oldalát.",
      },
      {
        type: "p",
        text: "Ha csak azt akarod tudni, mi lesz a következő hét napban, nézd meg az [Ezen a héten](/ezen-a-heten) oldalt: ott napokra bontva, időponttal látod a listánk összes heti alkalmát. Lent a rendszeres, ingyenes vagy adományalapú programok vannak a hét napjai szerint.",
      },
      { type: "h2", text: "Hétfő" },
      {
        type: "clublist",
        items: [
          {
            name: "H13 Kultpont jóga és tai chi",
            note: "Hétfőn és csütörtökön 18:30-tól könnyen követhető jógaóra a VIII. kerületi H13 Kultpontban, kedden 17:30-tól pedig tai chi és chi kung. Tapasztalat nem kell, de a létszám korlátozott, ezért előre regisztrálni kell, és saját matracot érdemes vinni.",
            href: "/klub/h13-kultpont-joga-es-tai-chi",
          },
          {
            name: "Cseppecskék Baba-Mama Klub",
            note: "Kéthetente hétfőn 10:30-tól Óbudán, 0-4 éves gyerekkel vagy várandósan. A gyerekek énekelnek és hangszereket próbálnak ki, utána az anyukák beszélgetőkörben cserélnek tapasztalatot, a honlapon kell regisztrálni.",
            href: "/klub/cseppecskek-baba-mama-klub",
          },
        ],
      },
      { type: "h2", text: "Kedd" },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            note: "Kedden és csütörtökön 18:00-kor edzővel futnak a Városligetben, a 2 km-es körön vagy a 200 m-es pályán, kéthetente szombaton pedig terepfutás van. Kezdőktől a haladókig mindenkit várnak, szükség esetén lassabb és gyorsabb csoportra bontanak.",
            href: "/klub/garmin-running-club",
          },
          {
            name: "Óbudai közösségi futóedzés",
            note: "Kedden 19:00 és 20:30 között a III. kerületi TVE pályán, edzővel, futóiskolával és kiegészítő erősítéssel. Az önkormányzat támogatja, ezért a részvétel ingyenes.",
            href: "/klub/obudai-futoedzes",
          },
          {
            name: "Mozaik Med közösségi futás",
            note: "Minden kedden 18:00-tól, általában a Margitszigeten, több tempócsoportban, kezdőknek és tapasztaltaknak is. Ingyenes, az aktuális helyszínt és a részleteket a közösségi oldalaikon látod.",
            href: "/klub/mozaik-med-futas",
          },
          {
            name: "Casual Board Games and Beers",
            note: "Kedden 17 órától a VI. kerületi Beer People sörözőben, angolul és fix kezdés nélkül, tehát munka után is beeshetsz. Részvételi díj nincs, csak a saját italodat fizeted.",
            href: "/klub/casual-board-games-and-beers",
          },
        ],
      },
      { type: "h2", text: "Szerda" },
      {
        type: "clublist",
        items: [
          {
            name: "New Balance Run Club Budapest",
            note: "Szerdánként 18:30-kor és kéthetente szombaton 9:00-kor edzőkkel futnak, a fő bázis a Testnevelési Egyetem Csörsz utcai pályája. Minden szinten várnak, regisztráció nélkül.",
            href: "/klub/new-balance-run-club-budapest",
          },
          {
            name: "Budavári Baba-Mama Klub",
            note: "Szerdánként 10:30-tól a Krisztina téri Márai Sándor Művelődési Házban, 0-3 éves gyerekkel. Bejelentkezés nélkül mehetsz, és a foglalkozásvezetők arra is figyelnek, hogy a szülők megismerkedjenek egymással.",
            href: "/klub/budavari-baba-mama-klub",
          },
          {
            name: "Sant'Egidio Közösség",
            note: "Szerdán és pénteken 18:30-tól imaest a IX. kerületi Gát utcai templomban, amit közös vacsora követ rászoruló vendégekkel. Akkor jó választás, ha az imádság mellett konkrétan segítenél is.",
            href: "/klub/sant-egidio-kozosseg-budapest",
          },
        ],
      },
      { type: "h2", text: "Csütörtök" },
      {
        type: "clublist",
        items: [
          {
            name: "Andúril Társasjáték Klub",
            note: "Csütörtökön 18 és 23 óra között a XIII. kerületi Visegrádi utcában, közel ezer játékkal és szabálymagyarázó játékmesterekkel. Indulás előtt érdemes a Facebook-oldalukon megnézni, nem marad-e el az alkalom.",
            href: "/klub/anduril-tarsasjatek-klub",
          },
          {
            name: "Gyémánt Út angol nyelvű meditáció",
            note: "Csütörtökön 19 órakor a VII. kerületi Rózsák terén, angolul, 30-40 perc vezetett meditációval. Újonnan érkezőknek 18:30-tól rövid bevezetőt tartanak, és senkitől nem várják, hogy bárhová belépjen.",
            href: "/klub/gyemant-ut-angol-meditacio",
          },
          {
            name: "Runanas",
            note: "Csütörtök esténként közösségi futás, a végén közös kávéval, a mottójuk szerint mindenkit megvárnak. A helyszín változik, a havi programot Instagramon teszik közzé.",
            href: "/klub/runanas",
          },
        ],
      },
      { type: "h2", text: "Péntek és szombat" },
      {
        type: "clublist",
        items: [
          {
            name: "Szimpozion Klub",
            note: "Minden második szombaton 19:30-tól LMBTQ+ társasági klubest a VII. kerületben, zenével, beszélgetéssel, filmvetítéssel és társasjátékkal. Belépő nincs, 1500 Ft-os adományt vagy egy kis közös ételt, italt kérnek.",
            href: "/klub/szimpozion-klub",
          },
          {
            name: "Gradient Hiking",
            note: "Nagyjából 1-2 hetente szombaton vagy vasárnap egész napos túra a Pilisbe, a Börzsönybe vagy a Budai-hegységbe, angol nyelvű csoporttal. Csak a tömegközlekedést fizeted, a túrákat Meetupon hirdetik.",
            href: "/klub/gradient-hiking",
          },
        ],
      },
      {
        type: "p",
        text: "Pénteken a szerdánál említett Sant'Egidio imaest ismétlődik, szombat reggel pedig kéthetente a Garmin Running Club terepfutása és a New Balance Run Club közös futása is ingyenes.",
      },
      { type: "h2", text: "Vasárnap" },
      {
        type: "clublist",
        items: [
          {
            name: "Heti Betevő",
            note: "Vasárnaponként ételosztás rászorulóknak: a VII. kerületi Kisüzemben 11 órától készülnek, 13 és 15:30 között osztanak. Egy-egy vasárnapra is vállalhatsz alkalmat, a VII. kerületi csoportba e-mailben kell jelentkezni.",
            href: "/klub/heti-betevo",
          },
          {
            name: "Input fiatal felnőtt közösség",
            note: "Vasárnap 18:45 és 20:00 között a VIII. kerületi Jézus Szíve jezsuita templomban, 25-33 éveseknek, a 17:30-as szentmise után. Jó belépő, ha egyetem után dolgozó kortársakat keresel.",
            href: "/klub/input-fiatal-felnott-kozosseg",
          },
        ],
      },
      { type: "h2", text: "Nem egy naphoz kötött, de rendszeres" },
      {
        type: "clublist",
        items: [
          {
            name: "Óbudai Nordic Walking Klub",
            note: "Edzővezetett nordic walking hetente többször, egész évben, Óbudáról és a Hajógyári-szigetről indulva. A botokat is adják, az aktuális időpontok a honlapjukon vannak.",
            href: "/klub/obudai-nordic-walking-klub",
          },
          {
            name: "Budapest Silent Book Club",
            note: "Havonta többször, magyarul és angolul, többek között a Szabó Ervin Könyvtárban. Mindenki a saját könyvét olvassa csendben, utána lehet beszélgetni, a Meetupon kell előre jelentkezni.",
            href: "/klub/budapest-silent-book-club",
          },
          {
            name: "DevBP",
            note: "Havonta egy este angol nyelvű fejlesztői előadások, utána kötetlen beszélgetés budapesti tech cégek irodáiban. Ingyenes, de korlátozott a létszám, ezért érdemes időben jelentkezni.",
            href: "/klub/devbp",
          },
        ],
      },
      { type: "h2", text: "Ingyenes múzeumi napok Budapesten" },
      {
        type: "p",
        text: "Ha nem közösséget, hanem egyszerűen ingyenes programot keresel, a nagy állami múzeumok is jó választás. A legtöbb helyen a nemzeti ünnepeken mindenki ingyen mehet be, a hónap egy-egy napján pedig a fiatalok és a gyerekes családok. A feltételek múzeumonként eltérnek, ezért indulás előtt mindig nézd meg a múzeum saját jegyár-oldalát.",
      },
      {
        type: "table",
        headers: ["Múzeum", "Kinek ingyenes", "Mikor"],
        rows: [
          ["Magyar Természettudományi Múzeum", "Mindenkinek", "Március 15., augusztus 20., október 23."],
          ["Magyar Természettudományi Múzeum", "26 év alattiak és a 18 év alattiakat kísérő hozzátartozók (legfeljebb 2 fő)", "Minden hónap első vasárnapja"],
          ["Magyar Nemzeti Múzeum", "Mindenkinek", "Március 15., augusztus 20., október 23."],
          ["Magyar Nemzeti Múzeum", "26 év alatti EGT-állampolgárok és a 18 év alattiakat kísérő hozzátartozók (legfeljebb 2 fő)", "Minden hónap 3. szombatja"],
          ["Mindkét múzeum", "6 év alattiak és 70 év felettiek", "Bármikor"],
        ],
      },
      {
        type: "p",
        text: "Az ingyenes napok az állandó kiállításokra vonatkoznak, az időszaki tárlatokra általában nem. A Nemzeti Múzeumban az ingyenes jegyet a pénztárban kell kikérni, a jogosultságot igazoló okmánnyal, online nem lehet.",
      },
      {
        type: "citation",
        text: "Magyar Természettudományi Múzeum: belépődíjak és ingyenes látogatás",
        href: "https://www.nhmus.hu/araink/",
      },
      {
        type: "citation",
        text: "Magyar Nemzeti Múzeum: belépőjegyek és ingyenes napok",
        href: "https://mnm.hu/belepojegy-0",
      },
      { type: "h2", text: "Ingyenes programok a könyvtárakban" },
      {
        type: "p",
        text: "A Fővárosi Szabó Ervin Könyvtár tagkönyvtáraiban rendszeresen vannak ingyenes előadások, beszélgetések és klubok, a központi könyvtárban és a kerületi tagkönyvtárakban is. A listánkon szereplő [FSZEK Kortárs és kedvelt könyvklub](/klub/fszek-kortars-es-kedvelt-konyvklub) és a [Budapest Silent Book Club](/klub/budapest-silent-book-club) is könyvtárban találkozik. Az aktuális programokat a könyvtár honlapján találod.",
      },
      {
        type: "citation",
        text: "Fővárosi Szabó Ervin Könyvtár: programok",
        href: "https://www.fszek.hu/",
      },
      { type: "h2", text: "Hogyan hozd ki ebből a legtöbbet?" },
      {
        type: "list",
        items: [
          "Válassz egyet, ne ötöt: egy heti fix alkalom többet ér, mint öt alkalmi",
          "Menj el legalább háromszor, mielőtt eldöntöd, hogy neked való-e",
          "Indulás előtt nézd meg a közösség oldalát, mert az időpont és a helyszín változhat",
          "Ahol regisztráció kell (H13, Silent Book Club, DevBP), ott jelentkezz időben, mert hamar betelik",
        ],
      },
      {
        type: "citation",
        text: "University of Kansas: hány óra közös idő kell ahhoz, hogy valakiből barát legyen",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      {
        type: "faq",
        items: [
          {
            q: "Tényleg teljesen ingyenesek ezek a programok?",
            a: "Igen, részvételi díj egyiknél sincs. A Szimpozion Klub adományt kér (1500 Ft vagy egy kis közös étel), a sörözőben tartott alkalomnál pedig a saját fogyasztásodat fizeted.",
          },
          {
            q: "Mikor ingyenesek a múzeumok Budapesten?",
            a: "A Magyar Nemzeti Múzeumba és a Természettudományi Múzeumba március 15-én, augusztus 20-án és október 23-án mindenki ingyen mehet be. A Természettudományi Múzeum a hónap első vasárnapján, a Nemzeti Múzeum a hónap 3. szombatján ingyenes a 26 év alattiaknak és a gyerekeket kísérő családtagoknak. A 70 év felettiek és a 6 év alattiak mindkét helyen bármikor ingyen látogathatják az állandó kiállítást.",
          },
          {
            q: "Melyik napon van a legtöbb ingyenes program?",
            a: "Kedden és csütörtökön: ilyenkor futóedzés, társasjáték-est, jóga, tai chi és meditáció közül is választhatsz.",
          },
          {
            q: "Mehetek egyedül?",
            a: "Igen, mindegyik alkalom nyitott az egyedül érkezőkre és a kezdőkre. A strukturált programoknál, például futóedzésen, jógán vagy játékmesteres társasjátékon a legkönnyebb egyedül kezdeni.",
          },
        ],
      },
      {
        type: "p",
        text: "Az összes közösséget, a fizetősöket és a nem heti rendszerességűeket is, kategória szerint a [Budapesti Közösségek listájában](/klubok) találod.",
      },
    ],
  },
  {
    slug: "csendes-kozossegek-introvertaltaknak-budapesten",
    title: "Csendes közösségek introvertáltaknak Budapesten: ahol nem kell folyamatosan beszélgetni",
    metaTitle: "Közösségek introvertáltaknak Budapesten",
    description:
      "Csendes olvasás, meditáció, nordic walking, társasjáték és önkéntes munka: ingyenes budapesti közösségek, ahol a tevékenység van a középpontban, nem a small talk.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-26",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Introvertáltként valószínűleg szívesen vagy emberek között, csak a kötetlen társalgás, a bemutatkozókör és a hangos bár gyorsan lemeríti az energiádat, és a végére már nem is élvezed az estét.",
      },
      {
        type: "p",
        text: "Az alábbi közösségekben a tevékenység adja a keretet: olvasol, meditálsz, sétálsz, játszol vagy dolgozol, és a beszélgetés mellékesen, a saját tempódban alakul. Mindegyik ingyenes, és egyedül is mehetsz.",
      },
      { type: "h2", text: "Hol nem kell sokat beszélni?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Silent Book Club",
            note: "Itt a csend maga a program: mindenki a saját könyvét olvassa nagyjából egy órán át, és csak utána van lehetőség beszélgetni, ha kedved van. A bemutatkozás rövid, senki nem kérdez ki. Magyar és angol alkalmak is vannak, ingyenesen, Meetupos jelentkezéssel.",
            href: "/klub/budapest-silent-book-club",
          },
          {
            name: "Gyémánt Út angol nyelvű meditáció",
            note: "Csütörtökönként 19 órakor 30-40 perc közös, csendes meditáció a Rózsák terén, ahol a jelenléted elég, nem kell megszólalnod. Buddhista központ, de senkitől nem várják, hogy bárhová belépjen. Ingyenes, angol nyelvű.",
            href: "/klub/gyemant-ut-angol-meditacio",
          },
          {
            name: "Óbudai Nordic Walking Klub",
            note: "Séta közben egymás mellett haladtok, és ez sokkal kevésbé megterhelő beszélgetési helyzet, mint szemben ülni. Ha nincs kedved beszélni, egyszerűen csak gyalogolsz, az edző pedig a technikára figyel. Ingyenes, a botokat is adják.",
            href: "/klub/obudai-nordic-walking-klub",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "A játék szabályai megmondják, ki mikor és miről beszél, így nem neked kell témát találnod. A játékmesterek elmagyarázzák a szabályokat, és egy asztalnál négy-öt emberrel ülsz, nem egy tömegben. Csütörtökönként, ingyenes belépéssel.",
            href: "/klub/anduril-tarsasjatek-klub",
          },
          {
            name: "Heti Betevő",
            note: "Vasárnaponként ételt készítesz elő és osztasz egy csapattal, vagyis van konkrét feladatod, a beszélgetés pedig munka közben magától jön. A közös cél miatt nem kell aktívan ismerkedned ahhoz, hogy a végére ismerj embereket. Egy-egy vasárnapra is jelentkezhetsz.",
            href: "/klub/heti-betevo",
          },
          {
            name: "Gradient Hiking",
            note: "Egy egész napos túrán bőven van idő csendben gyalogolni, és ha beszélgetsz, az is jellemzően kettesben, menet közben történik, nem egy asztal körül. A csoport önkéntes alapon szervezi a túrákat, csak a tömegközlekedést fizeted.",
            href: "/klub/gradient-hiking",
          },
          {
            name: "H13 Kultpont jóga és tai chi",
            note: "Egy jógaórán vagy tai chi alkalmon a figyelem befelé irányul, és gyakorlás közben senki nem vár tőled beszélgetést. Ha utána mégis beszélgetnél, a kis létszám miatt erre is van mód. Ingyenes, előzetes regisztrációval.",
            href: "/klub/h13-kultpont-joga-es-tai-chi",
          },
        ],
      },
      { type: "h2", text: "Miért könnyebb ezekben a formátumokban?" },
      {
        type: "p",
        text: "A Harvard Health egyik cikke szerint az introvertáltaknak azok a közösségek valók, amelyek egy közös érdeklődés köré szerveződnek, és kiszámítható, előre rögzített időkeretben zajlanak. Ha tudod, mikor kezdődik és mikor ér véget a program, be tudod osztani az energiádat, és nem kell attól tartanod, hogy egy beszélgetésből nincs kiút.",
      },
      {
        type: "citation",
        text: "Harvard Health: útmutató introvertáltaknak a társas kapcsolatokhoz",
        href: "https://www.health.harvard.edu/health/an-introverts-guide-to-socializing",
      },
      { type: "h2", text: "Hogyan kezdj bele úgy, hogy ne merülj ki?" },
      {
        type: "list",
        items: [
          "Hetente egy alkalommal kezdj, ne próbálj egyszerre több közösségbe beszállni",
          "Érkezz pár perccel a kezdés előtt, ne sokkal korábban, hogy ne kelljen hosszan kötetlenül várakozni",
          "Nyugodtan indulj el a hivatalos rész után, senki nem várja el, hogy maradj",
          "Ha egy közösség túl hangosnak bizonyul, az a formátum hibája: próbálj ki egy csendesebbet",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Introvertáltként is lehet tartós közösségem?",
            a: "Igen. Az introvertáltak jellemzően kevesebb, de mélyebb kapcsolatot keresnek, és egy kis létszámú, rendszeres közösség pont erre való. Csak olyan formátumot válassz, ami nem meríti le az energiádat.",
          },
          {
            q: "Mi a különbség az introvertáltság és aközött, hogy félek egyedül elmenni?",
            a: "Az introvertáltság az energiáról szól: a társas helyzet fáraszt, még akkor is, ha élvezed. A félelem a helyzet előtti szorongás. Ha inkább ez utóbbi a nehézség, a Hogyan csatlakozz egy közösséghez, ha félsz egyedül elmenni? posztunk segít.",
          },
          {
            q: "Kell beszélnem az első alkalmon?",
            a: "A fenti közösségek egyikén sem kötelező. A Silent Book Clubon és a meditáción kifejezetten a csend a program.",
          },
        ],
      },
      {
        type: "p",
        text: "A teljes lista kategóriák szerint böngészhető a Budapesti Közösségek oldalán.",
      },
    ],
  },
  {
    slug: "mi-az-a-silent-book-club-csendes-konyvklub",
    title: "Mi az a Silent Book Club? A csendes könyvklub, ahol nincs kötelező olvasmány",
    metaTitle: "Mi az a Silent Book Club (csendes könyvklub)?",
    description:
      "A Silent Book Clubon mindenki a saját könyvét olvassa egy órán át csendben, utána lehet beszélgetni. Mi ez a formátum, hogyan zajlik Budapesten, és kinek való.",
    kind: "guide",
    category: "Könyvklub",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-29",
    body: [
      {
        type: "p",
        text: "A klasszikus könyvklubnak két dolog szokott útjában állni: a határidő, hogy addigra végig kell olvasni a közös könyvet, és az, hogy rögtön beszélgetni kell vele idegenekkel. A Silent Book Club mindkettőt elveszi. Mindenki a saját könyvét hozza, és az este nagy részében együtt, csendben olvastok.",
      },
      {
        type: "p",
        text: "A formátum 2012-ben indult, és mára világmozgalom lett: a szervezők szerint több mint 2200 helyi csoport működik 70 országban, több mint egymillió taggal. Ők maguk introvert happy hournak, vagyis introvertáltak happy hourjának hívják.",
      },
      { type: "h2", text: "Hogyan zajlik egy alkalom?" },
      {
        type: "list",
        items: [
          "Megérkezel, és röviden bemutatkozol: elmondod a neved és hogy mit olvasol",
          "Nagyjából egy órán át mindenki csendben olvassa a saját könyvét, papíron vagy e-könyv-olvasón",
          "Utána, aki szeretne, beszélget: az olvasmányokról, ajánlásokról vagy bármi másról",
          "Ha a csendes rész után indulnál, azt is nyugodtan megteheted",
        ],
      },
      { type: "h2", text: "Hol van csendes könyvklub Budapesten?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Silent Book Club",
            note: "A budapesti csoport havonta több alkalmat tart, magyarul és angolul is, többek között a Szabó Ervin Könyvtár központi épületében és a Körúti Könyvtárban, emellett havi beszélgetős könyvklubot is szerveznek egy közös könyvről. A részvétel ingyenes, de a helyek száma korlátozott, ezért a Meetupon előre kell jelentkezni.",
            href: "/klub/budapest-silent-book-club",
          },
        ],
      },
      { type: "h2", text: "Miben más, mint egy klasszikus könyvklub?" },
      {
        type: "table",
        headers: ["", "Klasszikus könyvklub", "Silent Book Club"],
        rows: [
          ["Olvasmány", "Közös, előre kijelölt könyv", "Mindenki a sajátját hozza"],
          ["Felkészülés", "Végig kell olvasni a találkozóig", "Nincs, ott olvasol"],
          ["Beszélgetés", "Az este nagy része", "Csak a végén, és nem kötelező"],
          ["Kinek jó", "Aki szeret egy könyvet mélyen kivesézni", "Aki társaságban olvasna, nyomás nélkül"],
        ],
      },
      { type: "h2", text: "Kinek való?" },
      {
        type: "p",
        text: "Azoknak, akik szeretnének rendszeresen olvasni, de otthon mindig közbejön valami, és azoknak, akiket a kötetlen ismerkedés hamar lemerít. Itt a közös csend adja a kapcsolódást, a beszélgetés pedig magától jön, mert mindenkinek van egy könyve, amiről mesélhet. Ha egyedül érkezel, sem leszel kívülálló, mert az alkalom nagy részében amúgy is mindenki a saját könyvében van.",
      },
      {
        type: "citation",
        text: "Silent Book Club: a mozgalom hivatalos oldala",
        href: "https://silentbook.club/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell könyvet vinnem?",
            a: "Igen, a sajátodat: bármilyen könyvet, akár e-könyv-olvasót is. Nincs közös olvasmány, és senki nem kéri számon, mit olvasol.",
          },
          {
            q: "Kell beszélnem a csendes rész után?",
            a: "Nem. A beszélgetés lehetőség, nem elvárás, és ha a csendes olvasás után indulnál, azt is nyugodtan megteheted.",
          },
          {
            q: "Kerül pénzbe a budapesti csendes könyvklub?",
            a: "Nem, a részvétel ingyenes, de a Meetupon előre jelentkezni kell, mert korlátozott a helyek száma. Ha a helyszín kávézó, a saját fogyasztásodat fizeted.",
          },
        ],
      },
      {
        type: "p",
        text: "A többi budapesti könyvklubot, a klasszikus, közös könyves formátumúakat is, a [Könyvklubok Budapesten posztunkban](/blog/konyvklubok-budapesten) és a [Budapesti Közösségek listájában](/klubok/konyvklub) találod.",
      },
    ],
  },
  {
    slug: "hogyan-indits-konyvklubot-budapesten",
    title: "Hogyan indíts könyvklubot Budapesten? Lépésről lépésre",
    metaTitle: "Hogyan indíts könyvklubot Budapesten?",
    description:
      "Hány ember kell, hol találkozzatok, hogyan válasszatok könyvet, és mi kell az első alkalomhoz: gyakorlati útmutató saját könyvklub indításához Budapesten.",
    kind: "guide",
    category: "Könyvklub",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-29",
    body: [
      {
        type: "p",
        text: "A nyilvános budapesti könyvklubok száma kicsi, és a meglévők egy része jegyes vagy hamar betelik. A jó hír, hogy a könyvklub az egyik legkönnyebben elindítható közösség: nem kell hozzá terem, felszerelés vagy pénz, csak néhány ember, egy könyv és egy fix időpont.",
      },
      { type: "h2", text: "1. Döntsd el, milyen klubot szeretnél" },
      {
        type: "list",
        items: [
          "Közös könyves vagy csendes formátum: mindenki ugyanazt olvassa, vagy mindenki a sajátját hozza, mint a Silent Book Clubon",
          "Műfaj: szépirodalom, non-fiction, krimi, sci-fi, vagy vegyesen, ahogy a tagok javasolják",
          "Nyelv: magyar, angol, vagy egy nyelvgyakorló klub, ahol idegen nyelvű könyveket olvastok",
          "Kinek szól: baráti kör, kollégák, vagy nyitott klub ismeretleneknek",
        ],
      },
      { type: "h2", text: "2. Hány ember kell?" },
      {
        type: "p",
        text: "Az Australia Reads útmutatója nagyjából 8-10 tagot javasol: ennyi elég ahhoz, hogy akkor is legyen beszélgetés, ha páran nem érnek rá, de még mindenki szóhoz jut. Indulni kevesebbel is lehet: három-négy elkötelezett ember bőven elég az első alkalomhoz, a többiek jönnek utána.",
      },
      { type: "h2", text: "3. Hol találkozzatok Budapesten?" },
      {
        type: "list",
        items: [
          "Csendesebb kávézó vagy teaház, hétköznap este, amikor van szabad nagy asztal: foglalj előre",
          "Könyvtár: több budapesti könyvtárban működik már könyvklub, érdemes megkérdezni, van-e közösségi terük",
          "Otthon: baráti körnek kényelmes, ismeretleneknek viszont az első néhány alkalomra jobb egy nyilvános hely",
          "Online vagy vegyesen, ha a tagok a város különböző pontjain laknak",
        ],
      },
      { type: "h2", text: "4. Milyen gyakran?" },
      {
        type: "p",
        text: "Havonta egyszer a legelterjedtebb: ennyi idő alatt egy átlagos könyv kényelmesen elolvasható, és mégis elég rendszeres ahhoz, hogy pár hónap alatt összeszokjatok. Válassz fix ritmust, például minden hónap utolsó csütörtökét, így senkinek nem kell minden alkalommal újra egyeztetnie.",
      },
      { type: "h2", text: "5. Az első alkalom" },
      {
        type: "list",
        items: [
          "Kezdj egy rövid bemutatkozó körrel: név, és a legutóbbi könyv, ami tetszett",
          "Beszéljétek meg a játékszabályokat: mit olvastok, milyen gyakran, és hogy félig olvasottan is lehet jönni",
          "Kérj mindenkit, hogy hozzon két könyvjavaslatot, és ebből válasszátok ki a következőt",
          "A végén rögtön rögzítsétek a következő könyvet és időpontot, mielőtt mindenki hazamegy",
        ],
      },
      { type: "h2", text: "6. Hogyan tartsd életben?" },
      {
        type: "list",
        items: [
          "Váltsátok a beszélgetésvezetőt: mindig más hoz három-négy kérdést a könyvről",
          "A könyvet könyvtárból is ki lehet kölcsönözni, így nem kerül pénzbe a részvétel",
          "A kritika a könyvnek szóljon, ne egymásnak: ezt érdemes az elején kimondani",
          "Legyen egy közös csoportchat, ahol a következő időpont és könyv mindig ott van",
        ],
      },
      { type: "h2", text: "Hogyan találj tagokat?" },
      {
        type: "p",
        text: "Ha nyitott klubot indítasz, a legjobb csatornák a Meetup, a kerületi és témakörös Facebook-csoportok, valamint az Instagram. Nyitott, ingyenes klubként a Budapesti Közösségek listájára is beküldheted a klubodat az oldal Regisztráld a klubod gombjával, így azok is rátalálnak, akik pont ilyet keresnek.",
      },
      {
        type: "citation",
        text: "Australia Reads: hogyan indíts és vezess könyvklubot",
        href: "https://australiareads.org.au/?p=10727",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mennyibe kerül egy könyvklub indítása?",
            a: "Gyakorlatilag semmibe. Ha kávézóban találkoztok, mindenki a saját fogyasztását fizeti, a könyvet pedig meg is lehet venni, de könyvtárból is ki lehet kölcsönözni.",
          },
          {
            q: "Mi van, ha az első alkalomra csak két-három ember jön el?",
            a: "Az teljesen normális, és egy kis asztalnál sokszor jobb is a beszélgetés. A legtöbb klub kicsiben indul, és a rendszeresség miatt nő.",
          },
          {
            q: "Ki válassza ki a könyvet?",
            a: "Bevált megoldás, hogy mindenki hoz javaslatot, és szavaztok, vagy hogy havonta más választhat. Ha előre megvan a szabály, nem kell minden alkalommal hosszan vitatkozni róla.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha inkább egy már működő klubhoz csatlakoznál, a [Könyvklubok Budapesten posztunkban](/blog/konyvklubok-budapesten) és a [Budapesti Közösségek listájában](/klubok/konyvklub) találod a nyitott budapesti könyvklubokat.",
      },
    ],
  },
  {
    slug: "hogyan-mukodik-a-nyelvcsere-budapesten",
    title: "Hogyan működik a nyelvcsere Budapesten? Tandempartner, nyelvcsere-estek, tippek",
    metaTitle: "Nyelvcsere Budapesten: így működik, és hol gyakorolhatsz",
    description:
      "Mi a különbség a tandempartner és a nyelvcsere-est között, hogyan találsz partnert, és mire figyelj az első alkalmon: gyakorlati útmutató a budapesti nyelvcseréhez.",
    kind: "guide",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "A nyelvcsere egyszerű: te segítesz valakinek a magyarban vagy egy másik nyelvben, amit jól beszélsz, ő pedig neked abban a nyelvben, amit tanulsz. Tanár és tandíj nem kell hozzá: elég egy partner, vagy egy asztal, ahol mások is gyakorolni jöttek. Budapesten két fő formája van, és mindkettőnek más az előnye.",
      },
      { type: "h2", text: "Tandempartner vagy nyelvcsere-est?" },
      {
        type: "table",
        headers: ["", "Tandempartner", "Nyelvcsere-est, ismerkedős est"],
        rows: [
          ["Hányan vagytok?", "Ketten", "Tíz-ötven ember, kisebb asztaloknál"],
          ["Milyen gyakran?", "Ahogy megbeszélitek, jellemzően hetente", "Fix időpontban, hetente vagy havonta"],
          ["Mire jó?", "Célzott gyakorlás, javítás, saját tempó", "Beszédbátorság, sokféle akcentus, új ismerősök"],
          ["Mennyi szervezés kell?", "Partnert kell találni és időpontot egyeztetni", "Szinte semmi, csak el kell menni"],
          ["Kinek ajánljuk?", "Akinek konkrét célja van, például nyelvvizsga vagy munka", "Akinek elsősorban társaság és beszédgyakorlás kell"],
        ],
      },
      { type: "h2", text: "Hogyan működik egy jó tandem?" },
      {
        type: "p",
        text: "A Münsteri Egyetem nyelvi központjának tandem-útmutatója két alapelvet emel ki: a kölcsönösséget és az önállóságot. Kölcsönösség, mert mindkettőtöknek ugyanannyit kell kapnia a közös időből. Önállóság, mert mindenki maga dönti el, mit és hogyan akar gyakorolni, a partner segít, de nem tanít.",
      },
      {
        type: "list",
        items: [
          "Osszátok fel fele-fele arányban az időt: egy óra esetén fél óra az egyik nyelv, fél óra a másik",
          "Az elején mondd meg, mennyi javítást kérsz: van, aki minden hibát hallani akar, van, aki csak a gyakoriakat",
          "Hozz témát: egy cikk, egy sorozatrész vagy a heted is elég ahhoz, hogy ne akadjon el a beszélgetés",
          "Válasszatok fix időpontot és helyet, mert a rendszeresség többet ér, mint a hosszú alkalmak",
          "Ha nem működik a kémia, nyugodtan keress új partnert, ez teljesen bevett dolog",
        ],
      },
      {
        type: "citation",
        text: "Universität Münster, Sprachenzentrum: tippek tandemhez (angolul)",
        href: "https://www.uni-muenster.de/Sprachenzentrum/en/tandem/tipps.html",
      },
      { type: "h2", text: "Hol találsz tandempartnert Budapesten?" },
      {
        type: "list",
        items: [
          "Nyelvcsere-oldalak és appok, például a My Language Exchange, ahol nyelv és város szerint kereshetsz partnert",
          "Nyelvcsere-estek és ismerkedős estek: sokan itt találják meg a későbbi tandempartnerüket",
          "Egyetemek: a budapesti egyetemeken sok cserediák keres magyar partnert, érdemes figyelni a hallgatói csoportokat",
          "Expat Facebook-csoportok, ahol rendszeresen jelennek meg tandemkereső posztok",
        ],
      },
      { type: "h2", text: "Közösségek, ahol rögtön gyakorolhatsz" },
      {
        type: "clublist",
        items: [
          {
            name: "International Socializing in Budapest",
            href: "/klub/international-socializing-budapest",
            note: "Minden szombaton 20 órától angol nyelvű ismerkedős est a VIII. kerületi Kovász Kultúrbárban. Több ezer tagú Meetup-csoport, jó belépő, ha nemzetközi társaságban gyakorolnád az angolt.",
          },
          {
            name: "Kerek Perec Magyar Klub",
            href: "/klub/kerek-perec-hungarian-club",
            note: "Nyelvtanárok által indított magyar nyelvklub külföldieknek, játékos gyakorlással és közös kirándulásokkal. Ha magyarként segítenél valakinek, vagy külföldi ismerősöd magyart tanul, ez jó irány.",
          },
          {
            name: "unplugged club Budapest",
            href: "/klub/unplugged-club-budapest",
            note: "Telefonmentes közösség helyieknek és expatoknak, hetente változó programokkal. A programok angolul, vegyes társaságban zajlanak, nyelvcsere-asztalok nélkül.",
          },
          {
            name: "Havervagy",
            href: "/klub/havervagy",
            note: "Barátkozós estek kis asztaloknál, ahol 25-30 percenként cserélődnek a beszélgetőtársak. Magyarul zajlik, ezért haladó magyartanulóknak is jó gyakorlóterep.",
          },
        ],
      },
      { type: "h2", text: "Tippek az első nyelvcsere-estre" },
      {
        type: "list",
        items: [
          "Menj korán, amikor még kevesen vannak: kisebb társaságban könnyebb megszólalni",
          "Készíts két-három bemutatkozó mondatot abban a nyelvben, amit gyakorolsz",
          "Ne ragadj le egy asztalnál, a nyelvcsere-esteken teljesen természetes továbbmenni",
          "Ha valakivel jól megy a beszélgetés, kérd el az elérhetőségét: egy állandó tandempartner sokat gyorsít",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell fizetni a nyelvcseréért?",
            a: "A tandem ingyenes, hiszen kölcsönös segítségről van szó. A nyelvcsere-esteken jellemzően a fogyasztásodat fizeted, egyes klubok kis részvételi díjat kérnek.",
          },
          {
            q: "Milyen szinten érdemes elkezdeni?",
            a: "Alapszinttől már érdemes. Kezdőként a tandem jobb, mert a partnered alkalmazkodik a tempódhoz, egy nyüzsgő esten pedig inkább a hallásértést gyakorlod.",
          },
          {
            q: "Lehet nyelvcserén magyart tanulni Budapesten?",
            a: "Igen, a magyart tanuló külföldiek kifejezetten keresik a magyar partnereket. A Kerek Perec Magyar Klub kifejezetten erre épül, tandempartnert pedig nyelvcsere-oldalakon és egyetemi csoportokban is találsz.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha konkrét helyeket keresel, a [Nyelvcsere és networking közösségek Budapesten posztunkban](/blog/nyelvcsere-networking-kozossegek-budapesten) és a Budapesti Közösségek nyelvcsere kategóriájában találod a nyitott budapesti alkalmakat.",
      },
    ],
  },
  {
    slug: "hogyan-lesz-az-ismerosbol-barat",
    title: "Hogyan lesz az ismerősből barát? Mennyi idő kell hozzá, és mit tehetsz érte",
    metaTitle: "Hogyan lesz az ismerősből barát? Ezt mondja a kutatás",
    description:
      "Egy kutatás szerint nagyjából 50 óra közös idő kell egy laza barátsághoz és több mint 200 egy közeli barátsághoz. Így használd ki a rendszeres közösségi alkalmakat.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "Sokan elmennek egy közösségi eseményre, jól elbeszélgetnek valakivel, aztán soha többé nem találkoznak. Ez teljesen átlagos: egy kellemes beszélgetésből ritkán lesz magától barátság. Ahhoz idő és ismétlődés kell, és erre a kutatások elég konkrét számokat adnak.",
      },
      { type: "h2", text: "Hány óra kell egy barátsághoz?" },
      {
        type: "p",
        text: "Jeffrey Hall, a Kansasi Egyetem kommunikációkutatója 2018-ban azt vizsgálta, mennyi közösen töltött idő kell a barátság egyes szintjeihez. Az eredménye szerint nagyjából 50 óra kell ahhoz, hogy egy ismerősből laza barát legyen, körülbelül 90 óra a barátsághoz, és több mint 200 óra ahhoz, hogy valakit közeli barátodnak érezz. A munkában együtt töltött idő ebbe sokkal kevésbé számít bele, mint a közös lazítás, beszélgetés, játék.",
      },
      {
        type: "citation",
        text: "University of Kansas: kutatás arról, hány óra kell egy barátsághoz (angolul)",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      {
        type: "table",
        headers: ["Szint", "Nagyjából ennyi közös idő", "Heti kétórás alkalmakkal"],
        rows: [
          ["Laza barát", "kb. 50 óra", "fél év körül"],
          ["Barát", "kb. 90 óra", "nagyjából egy év"],
          ["Közeli barát", "200 óra felett", "több év, vagy több közös program"],
        ],
      },
      {
        type: "p",
        text: "A táblázat persze csak durva becslés, hiszen egy jó beszélgetés a programon kívül, egy közös kávé vagy kirándulás sokat gyorsít. Egy este viszont mindenképp kevés: ugyanazokkal az emberekkel sokszor kell találkozni.",
      },
      { type: "h2", text: "Miért jobb egy heti klub, mint egy nagy esemény?" },
      {
        type: "list",
        items: [
          "Ugyanazokkal az emberekkel találkozol újra, így nem kell minden alkalommal elölről kezdeni",
          "Van közös téma: a futás, a játék vagy a könyv elviszi a beszélgetés terhét",
          "A rendszeresség miatt nem kell külön szervezni a következő találkozót, az magától megvan",
          "Egy nagy, egyszeri eseményen sok emberrel beszélsz röviden, egy kis klubban kevesebbel, de mélyebben",
        ],
      },
      { type: "h2", text: "Heti közösségek, ahol gyűlhetnek az órák" },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            href: "/klub/garmin-running-club",
            note: "Kedden és csütörtökön este közös edzés a Városligetben, edzőkkel. Heti két alkalom gyorsan összeadja az órákat.",
          },
          {
            name: "Andúril Társasjáték Klub",
            href: "/klub/anduril-tarsasjatek-klub",
            note: "Minden csütörtökön este a XIII. kerületben, játékmesterekkel. Egy hosszabb társasjáték alatt magától megy a beszélgetés.",
          },
          {
            name: "Casual Board Games and Beers",
            href: "/klub/casual-board-games-and-beers",
            note: "Laza, angol nyelvű társasjáték-est minden kedden a VI. kerületben, akkor érkezel, amikor tudsz.",
          },
          {
            name: "Heti Betevő",
            href: "/klub/heti-betevo",
            note: "Önkéntes ételosztás minden vasárnap. A közös munka egy cél érdekében sokszor gyorsabban összehoz, mint egy kötetlen est.",
          },
        ],
      },
      { type: "h2", text: "Hogyan lépj tovább az ismeretségen?" },
      {
        type: "list",
        items: [
          "Járj rendszeresen, legalább két-három hónapig: az első néhány alkalom után kezdenek felismerni",
          "Érkezz pár perccel korábban, vagy maradj ott utána: a legjobb beszélgetések sokszor a program előtt és után vannak",
          "Jegyezd meg a neveket és egy-két részletet, amit mondtak, és legközelebb kérdezz rá",
          "Te is kezdeményezz: egy egyszerű 'megyünk utána egy kávéra?' sokkal ritkábban kínos, mint gondolnád",
          "Ha valakivel jól megy, hívd el valami másra is, mert a programon kívül töltött idő gyorsítja a legjobban a barátságot",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Mennyi idő alatt lehet barátot szerezni egy új közösségben?",
            a: "Jeffrey Hall kutatása szerint nagyjából 50 óra közös idő kell egy laza barátsághoz és körülbelül 90 egy barátsághoz. Heti egy-két alkalommal ez néhány hónaptól egy évig terjedhet, de a programon kívüli közös idő sokat gyorsít rajta.",
          },
          {
            q: "Miért nem lesz barátság abból, akivel egy eseményen jól elbeszélgettem?",
            a: "Mert egy beszélgetés még csak néhány perc vagy óra a szükséges sok tízből. Ha nincs következő alkalom, a kapcsolat megáll. Ezért működnek jobban a rendszeresen találkozó közösségek, mint az egyszeri események.",
          },
          {
            q: "Mi számít jobban: a mennyiség vagy a minőség?",
            a: "Mindkettő. Az órák számítanak, de Hall kutatása szerint a közös lazítás, a beszélgetés és a játék sokkal többet ad hozzá, mint az, ha csak egy irodában ültök egymás mellett.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha még nem tudod, melyik közösség illik hozzád, a [Hol tudok ismerkedni Budapesten? posztunk](/blog/szeretnek-ismerkedni-budapesten-melyik-forma-illik-hozzad) segít választani, a teljes listát pedig a Budapesti Közösségek klubjai között találod.",
      },
    ],
  },
  {
    slug: "baratkozos-appok-es-vacsorak-idegenekkel-budapesten",
    title: "Barátkozós appok és vacsorák idegenekkel Budapesten: mi működik?",
    metaTitle: "Barátkozós appok Budapesten: Timeleft, Bumble For Friends, Meetup",
    description:
      "Timeleft-vacsorák, Bumble For Friends, Meetup és barátkozós estek: mire jók a barátkereső appok és programok Budapesten, és hogyan lesz belőlük tartós ismeretség.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "Az utóbbi években egyre több app és szolgáltatás kifejezetten barátkozásra épül. Budapesten is elérhető több ilyen: van, ahol egy algoritmus ültet le idegenekkel vacsorázni, és van, ahol a társkeresőkhöz hasonlóan lapozod a profilokat, csak barátokat keresel. Megnéztük, melyik mire jó.",
      },
      { type: "h2", text: "A legismertebb lehetőségek" },
      {
        type: "clublist",
        items: [
          {
            name: "Timeleft",
            href: "https://timeleft.com/budapest/",
            note: "Az app személyiség alapján párosít négy-hat idegent, és egy általa választott étterembe ültet le titeket. Budapesten szerdán és pénteken este 8-kor vannak vacsorák, szombat délután kávés találkozók. Az alkalmakat az appban kell lefoglalni.",
          },
          {
            name: "Bumble For Friends",
            href: "https://bumble.com/bff",
            note: "A Bumble külön barátkereső appja: profilokat lapozol, és ha kölcsönös az érdeklődés, írhattok egymásnak. Annak jó, aki szívesebben ismerkedik előbb üzenetben, egy-egy emberrel.",
          },
          {
            name: "Meetup",
            href: "https://www.meetup.com/find/hu--budapest/",
            note: "Csoportoknak szóló oldal: túrák, nyelvcsere, társasjáték, tech. A rendszeresen találkozó csoportokból könnyebben lesz tartós ismeretség, mint egy egyszeri vacsorából.",
          },
          {
            name: "Havervagy",
            href: "/klub/havervagy",
            note: "Magyar barátkozós estek kis asztaloknál, ahol 25-30 percenként cserélődnek a beszélgetőtársak, így egy este alatt sok emberrel beszélhetsz.",
          },
        ],
      },
      { type: "h2", text: "Melyik formát válaszd?" },
      {
        type: "table",
        headers: ["Forma", "Előnye", "Hátránya"],
        rows: [
          ["Vacsora idegenekkel", "Minden meg van szervezve, csak meg kell jelenni", "Minden alkalommal új társaság, ritkán találkozol újra ugyanazokkal"],
          ["Barátkereső app", "Előre megnézheted, kivel találkozol", "Sok üzenetváltás, sok találkozó elmarad"],
          ["Barátkozós est", "Sok ember egy este alatt", "Rövid beszélgetések, a folytatás rajtad múlik"],
          ["Heti hobbiklub", "Ugyanazok az emberek újra és újra, közös téma", "Lassabban indul, néhány alkalom kell, mire beilleszkedsz"],
        ],
      },
      { type: "h2", text: "Hogyan hozd ki belőle a legtöbbet?" },
      {
        type: "p",
        text: "Az appok és az egyszeri események az első lépésben segítenek: kimozdítanak, és ismeretlenekkel ültetnek egy asztalhoz. A barátság viszont az ismétlődő találkozásokon múlik. Egy kutatás szerint nagyjából 50 óra közös idő kell ahhoz, hogy valakiből laza barát legyen, ezt egyetlen vacsora nem adja meg.",
      },
      {
        type: "list",
        items: [
          "Ha valakivel jól elbeszélgettél, még aznap kérd el az elérhetőségét, és javasolj konkrét következő programot",
          "Használd az appot belépőnek, de mellette válassz egy heti klubot is, ahol ugyanazokkal találkozol",
          "Ne értékeld egyetlen alkalom alapján: egy rossz asztaltársaság még nem jelenti, hogy a forma nem neked való",
          "Az első találkozó legyen nyilvános helyen, és mondd el valakinek, hova mész, ez appoknál különösen fontos",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Van Budapesten Timeleft?",
            a: "Igen, a Timeleft Budapesten is szervez vacsorákat, jellemzően szerdán és pénteken este 8-kor, valamint szombat délutáni kávés találkozókat. Az aktuális időpontokat és a foglalást az appban találod.",
          },
          {
            q: "Melyik a legjobb barátkereső app Budapesten?",
            a: "Attól függ, mit keresel. Ha nem akarsz szervezni, a Timeleft-vacsora a legegyszerűbb. Ha előbb üzenetben ismerkednél, a Bumble For Friends. Ha tartós társaságot keresel, a Meetupon vagy a Budapesti Közösségek listáján egy rendszeresen találkozó klub a legbiztosabb.",
          },
          {
            q: "Nem kínos idegenekkel vacsorázni?",
            a: "Az első percek sokszor szokatlanok, de mindenki ugyanazért jött, ezért gyorsan oldódik a hangulat. Ha bizonytalan vagy, kezdd egy rövidebb kávés találkozóval vagy egy olyan klubbal, ahol egy közös tevékenység, például társasjáték vagy futás vezeti a beszélgetést.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha inkább egy rendszeresen találkozó közösséget keresnél, a [Budapesti Közösségek listáján](/klubok) kategóriák szerint böngészhetsz, a [Hogyan lesz az ismerősből barát? posztunkban](/blog/hogyan-lesz-az-ismerosbol-barat) pedig azt is megnézheted, miért éri meg kitartani.",
      },
    ],
  },
  {
    slug: "egyedul-vagy-es-partnert-keresel-igy-ismerkedj-budapesten",
    title: "Egyedül vagy, és partnert keresel? Így ismerkedj Budapesten randiappok nélkül",
    metaTitle: "Partnert keresel? Ismerkedj Budapesten appok nélkül",
    description:
      "Egyedül vagy, és szívesen megismernél valakit? Közösségek Budapesten, ahol ismétlődő alkalmakon, beszélgetve találkozhatsz másokkal. Őszintén, ígéretek nélkül.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-19",
    updatedAt: "2026-11-19",
    body: [
      {
        type: "p",
        text: "Ha egyedül vagy, és szívesen megismernél valakit, a legtöbb tanács randiappot ajánl. Ez az útmutató a másik utat mutatja: olyan budapesti közösségeket, ahol ugyanazok az emberek hetente vagy havonta találkoznak, és a beszélgetés a program része. Ezek nem randi-események, és ezt a lista sem állítja, de a rendszeres, közös időtöltés az, ahol sokan természetesen kerülnek közel egymáshoz.",
      },
      { type: "h2", text: "Őszintén: ezek nem randi-események" },
      {
        type: "p",
        text: "Egyik itt szereplő közösség sem mondja magáról, hogy szinglik találkozóhelye, és nem tudjuk, ki milyen céllal jár oda. Az, hogy valaki partnert is talál közöttük, mellékes lehetőség, nem ígéret. Amit ténylegesen kapsz: ismétlődő alkalmakat, kötetlen beszélgetést, és azt, hogy az ismerkedésnek nem kell egyetlen estén eldőlnie.",
      },
      { type: "h2", text: "Miért érdemes közös program köré építeni az ismerkedést?" },
      {
        type: "p",
        text: "Az amerikai Stanford Egyetem How Couples Meet and Stay Together (HCMST) kutatása évek óta követi, hogyan ismerkednek meg a párok, és a barátokon, közös ismerősökön keresztüli találkozást is külön kategóriaként vizsgálja. A tanulság itt egyszerű: sokan nem célzott keresés közben, hanem közös környezetben találkoznak, ezért érdemes olyan helyre járni, ahol többször is találkozol ugyanazokkal.",
      },
      {
        type: "citation",
        text: "How Couples Meet and Stay Together (Stanford HCMST)",
        href: "https://purl.stanford.edu/ns183dp7831",
      },
      { type: "h2", text: "Ha a beszélgetés a program része" },
      {
        type: "clublist",
        items: [
          {
            name: "International Socializing Budapest",
            note: "Minden szombaton 20 órától ismerkedős est a VIII. kerületi Kovász Kultúrbárban (Krúdy utca 8.), helyieknek, expatoknak és utazóknak, ahol nyelveket is gyakorolhatsz. A Meetup-csoportnak több mint 4000 tagja van, a közönség jellemzően húszas-harmincas. A listán ez az egyetlen közösség, amely kifejezetten az ismerkedésről szól.",
            href: "/klub/international-socializing-budapest",
          },
          {
            name: "Unplugged Club Budapest",
            note: "Offline közösség helyieknek és expatoknak, ahol a telefon a zsebben marad. A programok változnak (futás, filmest beszélgetéssel, tag rugby, reggeli), a cél pedig az, hogy közös élményeken át mélyebb beszélgetések és ismeretségek jöjjenek létre. A következő alkalmakat a Meetupon találod.",
            href: "/klub/unplugged-club-budapest",
          },
        ],
      },
      { type: "h2", text: "Ha játék közben ismerkednél" },
      {
        type: "p",
        text: "Az asztal köré ülve nem neked kell beszélgetést indítanod, a játék ad témát és struktúrát. Ez különösen jó, ha nem szereted az ismerkedős estéket.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Casual Board Games and Beers",
            note: "Kedden 17 órától a VI. kerületi Beer Peopleben (Lázár utca 7.), angolul, fix kezdési idő nélkül: akkor jössz, amikor tudsz. Catan, Carcassonne, kártya- és kockajátékok is vannak.",
            href: "/klub/casual-board-games-and-beers",
          },
          {
            name: "Board Games in English",
            note: "Nemzetközi, angol nyelvű társasjáték-közösség, amely hetente többször, jellemzően 18 órától játszik, változó helyszíneken. Az aktuális időpontot és helyszínt a Meetup-oldalukon találod, indulás előtt mindig nézd meg.",
            href: "/klub/board-games-in-english",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "Csütörtökönként 18 és 23 óra között a XIII. kerületi Visegrádi utcában, havonta egyszer szombaton is. Játékmesterek magyarázzák el a szabályokat, magyar közönséggel, így kezdőként is beülhetsz egy asztalhoz.",
            href: "/klub/anduril-tarsasjatek-klub",
          },
        ],
      },
      { type: "h2", text: "Ha mozgás vagy tánc közben ismerkednél" },
      {
        type: "clublist",
        items: [
          {
            name: "Latinfo naptár",
            note: "A budapesti latin táncélet eseményei egy helyen: salsa, bachata, kizomba és zouk bulik, gyakorlások és táncórák, minden héten több alkalommal. Social dance alkalmakon nem párban kell érkezni, a partnerváltás maga a közösségi forma.",
            href: "/klub/latinfo",
          },
          {
            name: "Running Latte Club",
            note: "Szerda esténként és hétvégén reggel futnak, egy-egy közös futáson 80-120 ember, a végén kávéval. Sokan és laza hangulatban, ezért könnyű beszélgetésbe elegyedni.",
            href: "/klub/running-latte-club",
          },
        ],
      },
      { type: "h2", text: "LMBTQ+ közösségek" },
      {
        type: "p",
        text: "Ha nem a többségi ismerkedési terekben érzed otthon magad, két közösséget érdemes külön megnézni. A Szimpozion Klub 2002 óta működő LMBTQ+ társasági klub, amely minden második szombaton 19:30-tól tart klubestet beszélgetéssel, zenével és társasjátékkal. Nyáron és ünnepeken szünetel, a helyszínt a saját oldalukon nézd meg. A Dykes on Hikes Budapest leszbikus túraközösség, amely rendszeres kirándulásokat szervez Budapest környékén.",
      },
      { type: "h2", text: "Hogyan használd ezt a listát?" },
      {
        type: "list",
        items: [
          "Menj el háromszor ugyanarra az alkalomra, mielőtt eldöntöd, hogy neked való-e. Az első este csak a terepet ismered meg.",
          "Próbálj ki két különböző formát, például egy beszélgetős estet és egy játékestet.",
          "Ne a partnerkeresés legyen az egyetlen cél. Aki jól érzi magát egy közösségben, a beszélgetésekben is nyitottabb, és ha nem jön ki belőle párkapcsolat, legalább új ismerőseid lesznek.",
          "Indulás előtt nézd meg a közösség saját oldalát, mert az időpontok és a helyszínek változhatnak.",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol ismerkedhetek Budapesten, ha egyedül vagyok?",
            a: "Olyan alkalmakon, amelyek rendszeresen ismétlődnek: ismerkedős estén (például szombatonként az International Socializing Budapest), társasjáték-esteken keddtől csütörtökig, vagy táncos estéken a Latinfo naptárából.",
          },
          {
            q: "Van olyan klub Budapesten, ahová szinglik járnak?",
            a: "A listán egyik közösség sem szinglik találkozójaként működik. Az International Socializing Budapest kifejezetten ismerkedős est, jellemzően húszas-harmincas közönséggel, de ez nem randi-esemény.",
          },
          {
            q: "Egyedül is elmehetek ezekre az alkalmakra?",
            a: "Igen, ez a formájuk lényege, és a legtöbbnél senki nem vár tőled előzetes tapasztalatot. A pontos feltételeket mindig a közösség saját oldalán nézd meg.",
          },
        ],
      },
      {
        type: "p",
        text: "Ha inkább barátokat és rendszeres társaságot keresnél, nézd meg a Hol találhatsz új társaságot Budapesten? posztunkat is, a Hogyan lesz az ismerősből barát? pedig azt mutatja meg, miért éri meg kitartani.",
      },
    ],
  },
  {
    slug: "karacsonyi-onkentesseg-budapesten",
    title: "Karácsonyi önkéntesség Budapesten: decemberi akciók és alkalmak, ahova egyszer is beállhatsz",
    metaTitle: "Karácsonyi önkéntesség Budapesten 2026: hol segíthetsz decemberben?",
    description:
      "Cipősdoboz-akció, adománykupon, ételosztás és állatmenhely: decemberi önkéntes és adományozási lehetőségek Budapesten, határidőkkel és jelentkezési módokkal.",
    kind: "guide",
    category: "Önkéntesség / Közösségi akció",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Decemberben sokan szeretnének segíteni, a nagy országos gyűjtések egy része viszont már novemberben lezajlik. Az Élelmiszerbank tartós élelmiszer-gyűjtése 2026-ban november 13. és 15. között volt, a Vöröskereszt téli gyűjtése november 6-án és 7-én. Ebben a posztban azokat a lehetőségeket gyűjtöttük össze, amelyekbe decemberben is be lehet kapcsolódni, többségükbe egyetlen alkalomra is.",
      },
      { type: "h2", text: "Decemberi akciók határidővel" },
      {
        type: "clublist",
        items: [
          {
            name: "Cipősdoboz-akció (Baptista Szeretetszolgálat)",
            href: "https://www.ciposdoboz.hu/gyujtopontok/",
            note: "Egy cipősdobozba csomagolt ajándékot készítesz egy 0-18 éves gyereknek, és leadod egy gyűjtőponton. Előzetes jelentkezés nem kell. A hivatalos oldal szerint legkésőbb december 20-ig lehet leadni. A határidőről, a tiltott tárgyakról és a budapesti gyűjtőpontokról kerületenként külön posztban írtunk: Cipősdoboz-akció 2026 Budapesten.",
          },
          {
            name: "Szeretet éhség kampány (Ökumenikus Segélyszervezet)",
            href: "https://segelyszervezet.hu/kampanyok/szeretet-ehseg/",
            note: "A szervezet 31. adventi kampánya. A Tesco pénztáraiban november 16. és december 31. között 300 forintos adománykupont lehet venni, emellett az 1353-as adományvonalon és online is lehet adni. A Szent István téri Advent Bazilikánál adománypontjuk is van.",
          },
          {
            name: "Állatok Mikulása (Rex Állatsziget)",
            href: "https://allatsziget.hu/programok/allatok-mikulasa-az-allatszigeten/",
            note: "December 5-én, szombaton családi program a Rex Állatszigeten 11 órai Mikulással és kézműveskedéssel. Ilyenkor kutya- és macskaeledelt, valamint macskaalmot gyűjtenek a menhely lakóinak.",
          },
          {
            name: "Csillagszóró (Magyar Máltai Szeretetszolgálat)",
            href: "https://www.maltai.hu/",
            note: "Névre szóló ajándékot állíthatsz össze egy gyereknek a szervezet által támogatott 113 hátrányos helyzetű település egyikéről, a gyerek kívánsága alapján. A részleteket és a jelentkezést a Máltai oldalán találod.",
          },
        ],
      },
      { type: "h2", text: "Ahova decemberben is beállhatsz egy alkalomra" },
      {
        type: "p",
        text: "Ezek a közösségek egész évben dolgoznak, és december sem kivétel. Decemberben viszont többen jelentkeznek, ezért érdemes egy-két héttel korábban írni nekik.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Heti Betevő",
            href: "/klub/heti-betevo",
            note: "Minden vasárnap meleg ételt főznek és osztanak. A VII. kerületi Kisüzemben 11 óra körül kezdik a főzést, 13 és 15:30 között osztanak. Ide az onkentesek@hetibetevo.hu címen lehet jelentkezni, a VIII. kerületi Gólyába a Facebook-csoportjukon keresztül.",
          },
          {
            name: "Budapest Bike Maffia: Vitamin Kommandó",
            href: "/klub/budapest-bike-maffia",
            note: "Minden kedden és csütörtökön 18 órától szendvicset készítenek és kerékpárral kiszállítják a rászorulóknak a XIII. kerületi Budapest Schoolban (Pozsonyi út 10.). Egy alkalomra is be lehet állni, de a helyek gyorsan betelnek, ezért nagyjából két héttel előre érdemes jelentkezni.",
          },
          {
            name: "Magyar Élelmiszerbank Egyesület",
            href: "/klub/magyar-elelmiszerbank",
            note: "A novemberi gyűjtésen túl eseti raktári munkára (válogatás, dobozolás) a XVII. kerületi raktárba és rendezvények utáni ételmentésre is lehet jelentkezni az oldalukon lévő űrlapon. A jelentkezés után keresnek meg az aktuális lehetőségekkel.",
          },
          {
            name: "Rex Kutyaotthon",
            href: "https://rex.hu/hu/onkentesseg/onkenteseknek/onkentes-jelentkezes/",
            note: "Önkéntesként kutyát sétáltathatsz a menhelyen, a sétáltatási időpontokat naptárban teszik közzé. 16 éves kortól lehet jelentkezni, 18 év alatt szülői hozzájárulással.",
          },
        ],
      },
      { type: "h2", text: "Karácsonyi ebédek rászorulóknak" },
      {
        type: "p",
        text: "A Krisna-tudatú közösséghez kötődő Ételt az Életért Alapítvány évek óta karácsonyi szeretetlakomát tart a Népligetben. 2025-ben ez már a 35. alkalom volt: december 24. és 26. között nagyjából tízezer embert láttak vendégül, sok önkéntes segítségével. A 2026-os időpontot még nem hirdették meg.",
      },
      {
        type: "p",
        text: "A Sant'Egidio Közösség világszerte karácsonyi ebédet rendez szegényekkel, és a budapesti csoport is ezt tartja az év egyik fő alkalmának. A közösség a IX. kerületi Kaniziusz Szent Péter-templomban gyűlik. Ha ezen szeretnél segíteni, a szerdai vagy pénteki esti alkalmukon kérdezd meg őket a templomban.",
      },
      {
        type: "citation",
        text: "Economx: karácsonyi ételosztás a Népligetben (2025)",
        href: "https://www.economx.hu/befektetes/2025/12/23/nyugdijas-karacsony-etelosztas-raszorulo-821398/",
      },
      { type: "h2", text: "Tippek decemberre" },
      {
        type: "list",
        items: [
          "Jelentkezz minél előbb: decemberben több önkéntes jelentkezik, ezért a népszerű alkalmak hetekkel előre betelnek",
          "Ha egy időpont betelt, kérdezd meg, mikor van legközelebb hely: a Heti Betevő januárban is minden vasárnap főz",
          "Ünnepi alkalmakra öltözz rétegesen, mert az ételosztás sokszor szabadtéren zajlik",
          "Ha nem érsz rá, a cipősdoboz és az adománykupon idő nélkül is segít",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol lehet karácsonykor önkénteskedni Budapesten?",
            a: "Decemberben vasárnaponként a Heti Betevőnél, kedden és csütörtökön a Bike Maffia Vitamin Kommandójánál, eseti műszakokban az Élelmiszerbanknál, valamint a Rex Kutyaotthonban. Az ünnepi ebédek közül a népligeti karácsonyi szeretetlakoma 2025-ben december 24. és 26. között volt.",
          },
          {
            q: "Meddig lehet leadni a cipősdobozt?",
            a: "A hivatalos oldal szerint legkésőbb december 20-ig. A budapesti Millenáris AdományPark december 1. és 20. között fogad dobozokat.",
          },
          {
            q: "Lehet egyetlen alkalomra jelentkezni?",
            a: "Igen. A Heti Betevőnél egy-egy vasárnapra, a Bike Maffiánál egy-egy estére, az Élelmiszerbanknál eseti raktári műszakra is lehet jelentkezni, tagság nélkül.",
          },
        ],
      },
      {
        type: "p",
        text: "Az egész évben elérhető lehetőségeket az [Önkéntes lehetőségek Budapesten posztunkban](/blog/onkentes-lehetosegek-budapesten) és a Budapesti Közösségek önkéntes kategóriájában találod.",
      },
    ],
  },
  {
    slug: "egyedul-az-unnepekre-budapesten",
    title: "Egyedül az ünnepekre Budapesten? Közösségi programok decemberben",
    metaTitle: "Egyedül karácsonykor Budapesten: decemberi közösségi programok",
    description:
      "Ha az ünnepeket Budapesten töltöd egyedül: meghirdetett decemberi klubalkalmak, vásárok nyitvatartása karácsonykor és szilveszterkor, és hol tudsz segíteni.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-23",
    body: [
      {
        type: "p",
        text: "Sokan töltik az ünnepeket Budapesten egyedül: külföldiek, akik nem utaznak haza, egyetemisták, vagy bárki, akinek idén így alakult. A közösségek egy része december végén szünetel, néhány alkalmat viszont már meghirdettek az ünnepek idejére is. Ezeket gyűjtöttük össze, a szervezők saját oldalai alapján.",
      },
      { type: "h2", text: "Meghirdetett decemberi alkalmak" },
      {
        type: "table",
        headers: ["Mikor", "Mi", "Hol", "Nyelv"],
        rows: [
          ["December 4., péntek 18:00", "Budapest Silent Book Club, decemberi magyar könyvklub", "Helyszín a Meetupon", "Magyar"],
          ["December 6., vasárnap 13:00", "unplugged club: közös nevezés a PENNY Mikulásfutásra", "Kinizsi utca, IX. kerület", "Angol"],
          ["December 18-ig, szerda és péntek 20:00", "Timeleft: vacsora idegenekkel", "Az app által választott étterem", "Angol"],
          ["Minden kedd 17:00, december 22-én és 29-én is", "Casual Board Games and Beers", "Beer People, VI. kerület", "Angol"],
          ["Minden szombat 20:00, december 26-án is", "International Socializing in Budapest", "Kovász Kultúrbár, VIII. kerület", "Angol"],
        ],
      },
      {
        type: "p",
        text: "A december 26-i és a december végi Meetup-alkalmak a csoportok ismétlődő eseményei, ezeket a szervezők az ünnepek előtt még módosíthatják. Indulás előtt nézd meg az eseményoldalt.",
      },
      { type: "h2", text: "Karácsony napjai: mi van nyitva?" },
      {
        type: "p",
        text: "A két nagy belvárosi karácsonyi vásár az ünnepek alatt is nyitva tart, és jó találkozópont, ha valakivel csak egy forralt borra futnál össze. A Vörösmarty téri vásár december 24-én 10 és 14 óra között, 25-én és 26-án 11 és 18 óra között van nyitva. Az Advent Bazilika a Szent István téren december 24-én 11 és 15 óra között, 25-én és 26-án 11 és 20 óra között tart nyitva.",
      },
      {
        type: "p",
        text: "Angol nyelvű istentiszteletet minden vasárnap 11 órakor tartanak a VI. kerületi Szent Kolumba skót református templomban (Vörösmarty utca 51.).",
      },
      { type: "h2", text: "Szilveszter" },
      {
        type: "p",
        text: "Szilveszterkor mindkét vásár hajnali 3-ig nyitva tart. A Vörösmarty téri vásár saját oldala szerint ilyenkor hajnalig tartó szilveszteri buli is van a téren, így egyedül érkezve is társaságba kerülhetsz.",
      },
      {
        type: "citation",
        text: "Vörösmarty Classic Xmas: nyitvatartás",
        href: "https://vorosmartyclassicxmas.hu/nyitvatartas",
      },
      {
        type: "citation",
        text: "Advent Bazilika: nyitvatartás",
        href: "http://adventbazilika.hu/",
      },
      { type: "h2", text: "Ha inkább segítenél" },
      {
        type: "p",
        text: "Az önkénteskedés jó megoldás, ha nem szeretnéd egyedül tölteni az ünnepeket: közös a feladat, és könnyű szóba elegyedni a többiekkel. A Heti Betevő vasárnaponként főz és oszt ételt, és a népligeti karácsonyi szeretetlakomán is sok önkéntes dolgozik minden évben. A részleteket a [Karácsonyi önkéntesség Budapesten posztunkban](/blog/karacsonyi-onkentesseg-budapesten) gyűjtöttük össze.",
      },
      { type: "h2", text: "Tippek, ha egyedül vagy az ünnepekre" },
      {
        type: "list",
        items: [
          "Írd be előre a naptáradba a december 24. és 31. közötti alkalmakat",
          "Csatlakozz a klubok csoportchatjeihez, például az International Socializing WhatsApp-csoportjához: az ünnepek alatt sokszor ott szerveződnek spontán programok",
          "Írj a szervezőnek, ha egyedül jönnél, mert a legtöbben szívesen bemutatnak valakinek",
          "Ha valakivel jól elbeszélgettél decemberben, januárban hívd el egy következő alkalomra",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Mit csinálhatok egyedül karácsonykor Budapesten?",
            a: "December 26-án, szombaton az International Socializing Meetup-listáján szerepel ismerkedős est a Kovász Kultúrbárban, a karácsonyi vásárok pedig 24-én délelőtt, 25-én és 26-án napközben is nyitva vannak. Ha segítenél, a karácsonyi önkéntes alkalmak is jó társaságot jelentenek.",
          },
          {
            q: "Nyitva vannak a karácsonyi vásárok december 24-én?",
            a: "Igen, rövidített nyitvatartással: a Vörösmarty téri vásár 10 és 14 óra között, az Advent Bazilika 11 és 15 óra között.",
          },
          {
            q: "Hol tartanak angol nyelvű istentiszteletet Budapesten?",
            a: "A Szent Kolumba skót református templomban (VI. kerület, Vörösmarty utca 51.) minden vasárnap 11 órakor angol nyelvű istentisztelet van.",
          },
        ],
      },
      {
        type: "p",
        text: "Januártól a klubok újra rendes ritmusban találkoznak. A teljes listát kategóriák szerint a Budapesti Közösségek oldalán találod.",
      },
    ],
  },
  {
    slug: "ciposdoboz-akcio-2026-budapest",
    title: "Cipősdoboz-akció 2026 Budapesten: határidő, gyűjtőpontok kerületenként, mit tegyél bele",
    metaTitle: "Cipősdoboz-akció 2026: határidő és budapesti gyűjtőpontok",
    description:
      "Meddig lehet leadni a cipősdobozt 2026-ban, mit szabad és mit nem szabad beletenni, hogyan csomagold, és hol vannak a gyűjtőpontok Budapesten, kerületenként.",
    kind: "guide",
    category: "Önkéntesség / Közösségi akció",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-27",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "A Baptista Szeretetszolgálat Cipősdoboz-akciója 2026-ban 23. alkalommal indult, november 24-én. Egy cipősdobozba csomagolt ajándékot készítesz egy 0 és 18 év közötti gyereknek, és leadod az ország több mint négyszáz gyűjtőpontjának egyikén. Tavaly 62 450 doboz gyűlt össze. Előzetes jelentkezés nem kell.",
      },
      { type: "h2", text: "Meddig lehet leadni a cipősdobozt?" },
      {
        type: "p",
        text: "Legkésőbb december 20-ig, ezt írja az idei indulásról szóló hivatalos hír, a GYIK és a Hogyan készüljön oldal is. Az utolsó napokban a gyűjtőpontok egy része rövidebben vagy hétvégén egyáltalán nincs nyitva, ezért ne hagyd az utolsó pillanatra. A budapesti Millenáris AdományPark december 1. és 20. között fogad dobozokat.",
      },
      {
        type: "citation",
        text: "Cipősdoboz: Áll az ajándék, elindult az idei Cipősdoboz-akció (2026)",
        href: "https://ciposdoboz.hu/hirek/all-az-ajandek-elindult-az-idei-ciposdoboz-akcio/",
      },
      { type: "h2", text: "Mit tegyél a dobozba?" },
      {
        type: "list",
        items: [
          "Mesekönyv, ifjúsági könyv vagy kifestő",
          "Játék: társasjáték, kártya, építőjáték, baba, kisautó, labda, ugrálókötél",
          "Tisztálkodószer, például fogkefe, fogkrém, sampon, tusfürdő, fésű vagy kézkrém, mindegyik külön zárható tasakban, hogy ne folyjon ki",
          "Édesség: cukorka, nyalóka, csoki, keksz",
          "Írószer és iskolaszer: füzet, toll, filctoll, zsírkréta, színes ceruza, vízfesték, radír, hegyező",
          "Egy üdvözlőkártya vagy családi fotó pár kedves sorral; a postai vagy e-mail címedet viszont jobb nem beleírni",
        ],
      },
      { type: "h2", text: "Mit ne tegyél bele?" },
      {
        type: "list",
        items: [
          "Agresszióra ösztönző játékot vagy képet, például játékfegyvert, kést vagy számítógépes játékot",
          "Konzervet, romlandó élelmiszert vagy gyümölcsöt",
          "Törékeny tárgyat, például tükröt vagy porcelánbabát",
          "Gyógyszert",
          "Törött vagy használhatatlan játékot",
        ],
      },
      { type: "h2", text: "Hogyan csomagold?" },
      {
        type: "list",
        items: [
          "Használj ép, üres cipősdobozt, vagy az ajándék méretének megfelelő dobozt",
          "Színes papírral csomagold be, lehetőleg külön a tetejét és külön az alját, mert a dobozokat biztonsági okból átnézik",
          "Átlátszó ragasztószalaggal vagy madzaggal zárd le, hogy szállításkor ne nyíljon ki",
          "Írd rá jól láthatóan, kinek szól, például: fiú 12 vagy lány 8",
        ],
      },
      { type: "h2", text: "Gyűjtőpontok Budapesten" },
      {
        type: "p",
        text: "A hivatalos listán 115 budapesti gyűjtőpont szerepel, mind a 23 kerületben. Az alábbi táblázat mindet felsorolja kerületenként, a Cipősdoboz oldala alapján (állapot: 2026. december 9.). A nyitvatartás változhat, indulás előtt érdemes a hivatalos listán ellenőrizni. A nap rövidítései: H hétfő, K kedd, Sze szerda, Cs csütörtök, P péntek, Szo szombat, V vasárnap.",
      },
      {
        type: "table",
        headers: ["Kerület", "Gyűjtőpont", "Cím", "Nyitva"],
        rows: [
          ["I.", "Buda Center", "Hegyalja út 7-13.", "H-P 07-18"],
          ["I.", "Czakó utcai Sport- és Szabadidőközpont", "Czakó u. 2-4", "H-V 08-20"],
          ["I.", "Márai Sándor Művelődési Ház", "Krisztina tér 1.", "H-P 09-18"],
          ["I.", "Oxygen Wellness Naphegy", "Naphegy utca 67.", "H-P 06-22:30, Szo-V 08-20"],
          ["II.", "BKK Ügyfélközpont Széll Kálmán tér", "Metróállomás", "H-V 07-19"],
          ["II.", "Budagyöngye Gyógyszertár (Budagyöngye Üzletház Földszintjén)", "Szilágyi Erzsébet Fasor 121", "H-P 08-19, Szo 08-15"],
          ["II.", "Klebelsberg Kastély Budapest", "Templom utca 12.", "H-V 07-21"],
          ["II.", "Millenáris AdományPark 2026.12.01.-12.20.", "Kis Rókus utca 16-20. C épület/porta", "H-Cs 13-17, P-Szo 11-19, V 11-15"],
          ["II.", "Óbuda Gate Regus", "Árpád Fejedelem útja 26-28., 5. emelet", "H-P 09:30-17:30"],
          ["III.", "BGSZC Varga István Közgazdasági Technikum", "iii. Hatvany Lajos utca 7", "H-P 08-19, Szo-V 09-16"],
          ["III.", "BKK Ügyfélközpont Szentlélek tér", "HÉV megálló", "H-V 07-19"],
          ["III.", "Hipp-Hopp Ház", "iii. Tavasz utca 5.", "H 08-18, K 09-19, Sze 08-18, Cs 13-19, P 09-17"],
          ["III.", "Közös képviseleti iroda", "iii. Szérűskert u. 7.", "H-Sze 10-16, Cs 10-18, P 10-14"],
          ["III.", "Magyar Kereskedelmi és Vendéglátóipari Múzeum", "Korona tér 1", "K-V 10-17:30"],
          ["III.", "Szépvölgyi Business Park", "Szépvölgyi út 35-37.", "H-P 07-17"],
          ["III.", "fless! Buda mászóterem", "Áldomás utca 2.", "H-Sze 08-22, Cs 14-22, P 08-22, Szo-V 10-20"],
          ["IV.", "Megyeri Klub - Újpesti Kulturális Központ", "Megyeri út 207/D", "H-Cs 08-18, P 08-17"],
          ["V.", "24FitClub Budapest", "Szemere utca 19.", "H 10-19, K-Sze 09-19, Cs 10-19, P 09-19"],
          ["V.", "Belvárosi Közösségi Tér", "Mérleg utca 9.", "H-P 08-20"],
          ["V.", "Cipősdoboz Központ", "Városháza Park", "H-V 10-20"],
          ["V.", "Rododendron Art&Design Shop", "Semmelweis utca 19", "H-V 10-17:30"],
          ["V.", "Silverline Cruises Kikötő", "Jane Haining Rakpart, Dokk 11", "H-V 10-22"],
          ["VI.", "Andrássy Palota", "Andrássy út 9.", "H-P 08-18"],
          ["VI.", "Baptista Ház", "Munkácsy Mihály u. 1.", "H-P 09-18"],
          ["VI.", "Illúziók Múzeuma", "Bajcsy-Zsilinszky út 3", "H-Cs 10-19, P-Szo 10-20, V 10-19"],
          ["VI.", "Life1 Fitness Nyugati", "vi. Nyugati tér 1-2. 2. em.", "H-P 06-22, Szo-V 08-22"],
          ["VI.", "Madhouse Budapest", "Anker köz 1-3.", "H-K 12-01, Sze-Cs 12-02, P-Szo 12-04, V 12-01"],
          ["VI.", "Omorovicza üzlet", "Andrássy út 45.", "H-P 10-19, Szo 10-18"],
          ["VI.", "Pódium", "Nagymező utca 44.", "a honlapon"],
          ["VI.", "Vegan Garden Kft", "vi. Király utca 8-10", "H-Sze 12-22, Cs 12-23, P-Szo 11-23, V 11-22"],
          ["VI.", "Zaj Café", "Jókai utca 11", "H-P 08-20, Szo-V 09-20"],
          ["VII.", "EduSmart Hungary Kft.", "Dembinszky utca 34. 1/4.", "H-K 10-17:30, Cs 10-17:30"],
          ["VII.", "Hari Kebap István utca", "vii. kerület István utca 6.", "H-V 11-21"],
          ["VII.", "Ivy Coffee", "vii. Péterfy Sándor utca 42", "H-P 08-18, Szo 09-17"],
          ["VII.", "Mind-Diák Szövetkezet / Humán Centrum Kft. - Budapest", "Dohány utca 27", "H-Sze 09-17, Cs 09-17:30, P 09-15:30"],
          ["VII.", "Varázsdoboz Fejlesztő Központ és Játszóház", "Dob utca 27.", "H-Cs 09-18, P 11-19"],
          ["VII.", "myhive Greenpoint 7", "Kéthly Anna tér 1.", "H-Cs 07:30-17:30, P 07:30-15:30"],
          ["VIII.", "Arena Corner", "Hungária körút 40-44.", "H-P 07-19"],
          ["VIII.", "BKK Ügyfélközpont Keleti Pályaudvar", "Kerepesi út 2-4.", "H-V 07-19"],
          ["VIII.", "Europeum Bevásárlóközpont", "Blaha Lujza tér 3.", "H-Szo 09-20, V 09-18"],
          ["VIII.", "Józsefvárosi Óvodák", "viii. Tolnai Lajos u. 7-9", "H-P 07-17"],
          ["VIII.", "Life1 Fitness Corvin", "viii. Futó u. 48-50.", "H-P 06-22, Szo-V 08-22"],
          ["VIII.", "Plazma Pont Corvin", "Kisfaludy u. 38. IV. em.", "H-P 08-18, Szo 08-13"],
          ["VIII.", "Szent Péter Benu Gyógyszertár", "Német U. 2.", "H-P 07-20, Szo 08-13"],
          ["VIII.", "Spaces Corvin Towers", "Futó utca 35-37. 6. emelet", "H-P 09:30-17:30"],
          ["IX.", "BREDEX Hungary Kft.", "ix Tinódi u. 1-3-B. épület, 4 em, 1 ajtó, kapucsengő: 167", "H-Cs 10-17, P 09-17"],
          ["IX.", "Biolife Budapest - Lurdy Ház", "Könyves Kálmán krt. 12-14.", "H-K 09-19, Cs-P 09-19"],
          ["IX.", "Park KoriPark", "Fábián Juli tér 1", "H-Cs 16-20:30, P 16-21:30, Szo-V 10-21:30"],
          ["IX.", "LilyMed termékenységi és nőgyógyászati magánrendelő", "Tinódi utca 1-3. C ép. fsz. 4.", "H 08-16, K-Cs 08-18, P 08-17:30"],
          ["IX.", "Little Grandma Fotóstúdió", "Üllői út 121., II. emelet 6", "P-Szo 09-19, V 09-18"],
          ["IX.", "Plazma Pont Studium", "Czuczor u. 10. III. em.", "H-P 08-18, Szo 08-13"],
          ["IX.", "myhive Haller Gardens", "Soroksári út 30-34.", "H-P 07-18:30"],
          ["X.", "Fitness 5 Kőbánya", "Liget tér 1.", "H-P 06-23, Szo-V 08-20"],
          ["X.", "PP Kozmetika-Pál Petra", "10 Nagyicce utca 35.", "H-P 18-20, Szo 08-11"],
          ["X.", "Plazma Pont Árkád", "Örs vezér tere 25/B", "H-P 08-18, Szo 08-13"],
          ["X.", "Utcafront Menedék Hajléktalan Személyek és Szenvedélybetegek Integrált Intézménye", "Bánya utca 1.", "H-V 08-20"],
          ["XI.", "BKK Ügyfélközpont Kelenföld", "Metróállomás aluljáró szint, őrmezői kijárat", "H-V 07-19"],
          ["XI.", "BudaPart Gate", "Buda-part tér 2.", "H-V 07-19"],
          ["XI.", "Gazdagréti Összefogás Egyesület", "xi. Pecz Samu utca 2/A", "H-P 08-16:30"],
          ["XI.", "Hari Kebap Móricz", "11. kerület Móricz Zsigmond körtér 16. fsz. 10", "H-V 11-21"],
          ["XI.", "Life1 Fitness Allee", "xi. Október Huszonharmadika u. 8-10. 2.em.", "H-P 06-22, Szo-V 08-22"],
          ["XI.", "Life1 Fitness Etele", "xi. Etele út 68. 3. em", "H-P 06-22, Szo-V 08-22"],
          ["XI.", "Montázs Art Café", "Etele út 55", "H-P 08:30-19:30"],
          ["XI.", "Pannon-Work Zrt.", "Villányi út 91.", "H-P 09-17"],
          ["XI.", "Plazma Pont Kelenföld", "Boldizsár u. 2.", "H-P 08-18, Szo 08-13"],
          ["XII.", "F&M fitness and more", "Csörsz utca 14-16.", "H-P 06-22, Szo-V 08-20"],
          ["XII.", "Magyar Testnevelési és Sporttudományi Egyetem", "Alkotás utca 42-48", "H-V 08-20"],
          ["XII.", "Valentina Cipőbolt Outlet", "Magyar Jakobinusok tere 6/a.", "H-P 10-18, Szo 09-13"],
          ["XIII.", "Aesthetica Orvosi Központ", "Váci út 76. 2. Torony 2. emelet (jobbra)", "H 07-19, K-Sze 08-19:30, Cs 07-19, P 08:30-18, Szo 08-15"],
          ["XIII.", "Agora Budapest", "Esztergomi út 31-39 HUB 3 ép.", "H-P 07-19"],
          ["XIII.", "BLUE iroda", "Váci út 135-139. A. épület 6.emelet", "H 09-17, K-P 09-16"],
          ["XIII.", "Balance Building", "Váci út 99-105.", "H-P 07-17"],
          ["XIII.", "Balance Building - Trenkwalder", "Váci út 99-105.", "H-Cs 08-16:30, P 08-16"],
          ["XIII.", "Balance Hall", "Váci út 99-105.", "H-P 07-17"],
          ["XIII.", "Balance Loft", "Váci út 99-105.", "a honlapon"],
          ["XIII.", "Blue Cube", "Váci út 182.", "H-P 06-20"],
          ["XIII.", "BrosCafé", "xiii Csanády u. 4/b", "H-P 07:30-18, Szo 07:30-17"],
          ["XIII.", "FLOORBYBLUE iroda", "Váci út 135-139. A. épület 6.emelet", "H 09-17, K-P 09-16"],
          ["XIII.", "Gateway Office Park", "Dunavirág utca 2-6.", "H-P 07-19"],
          ["XIII.", "Life1 Fitness Prestige", "Fáy utca 45.", "H-P 06-22:30, Szo-V 08-20"],
          ["XIII.", "Life1 Fitness Váci35", "Váci út 35", "H-P 06-22, Szo-V 08-20"],
          ["XIII.", "Meló-Diák Iroda Budapest (Északi Szomszédok Közérdekű Nyugdíjas Szövetkezet)", "Kassák Lajos utca 50.", "H-P 08-16"],
          ["XIII.", "Quadra", "Váci út 30.", "H-P 08-18"],
          ["XIII.", "River Estates", "Váci út 35.", "H-P 06-20"],
          ["XIII.", "Spaces White House", "Váci út 47 E", "H-P 09:30-17:30"],
          ["XIII.", "Valentina Cipőbolt - Szent István krt.", "Szent István kőrút.6.", "H-P 10-18, Szo 10-14"],
          ["XIII.", "Valentina Cipőbolt - Váci út 46/b", "Váci út 46/B", "H-P 10-18, Szo 08:30-12:30"],
          ["XIII.", "myhive Thirteen | Globe", "Teve utca 1.", "H-P 07-19"],
          ["XIII.", "myhive Átrium Park", "Váci út 45.", "H-P 07-18:30"],
          ["XIV.", "A Profitakarítók raktár", "Egressy út 110.", "H-V 18-21"],
          ["XIV.", "Baptista Szeretetszolgálat Központi Iroda", "Hungária körút 69.", "H-Cs 09-16:30, P 09-14"],
          ["XIV.", "IKEA Örs vezér tere", "Örs vezér tere 22.", "H-Szo 10-19, V 10-18"],
          ["XIV.", "RundO", "Mimóza domb 1", "H-Cs 08:30-18, P-Szo 08:30-20, V 08:30-18"],
          ["XIV.", "Sugár Játszóház", "Örs vezér tere 24. Sugár Üzletközpont 1. emelet", "H-V 10-19"],
          ["XIV.", "Sxl Fitness Fogarasi", "Fogarasi út 47-51 b", "H-P 06-22, Szo-V 08-21"],
          ["XIV.", "Viktória-Med Benu Gyógyszertár", "Telepes U. 119.", "H-P 08-19, Szo 08-13"],
          ["XIV.", "Valentina Cipőbolt - Sugár Üzletközpont", "Örs Vezér tere 24.", "H-P 09-20, Szo 10-20, V 10-18"],
          ["XIV.", "Városligeti Műjégpálya", "Olof Palme sétány 5.", "H-V 06-23:30"],
          ["XIV.", "Zuglói Ifjúsági Centrum", "Uzsoki utca 57. tetőtér", "H-P 09-18:30"],
          ["XIV.", "fless! mászóterem", "Kövér Lajos utca 23.", "H 08-22, K 14-22, Sze-P 08-22, Szo-V 10-20"],
          ["XV.", "Borhy Kertészet", "xv. kerület Régi Fóti út 77.", "H-Szo 09-16:30, V 09-15"],
          ["XV.", "Borhy Kertészet", "xv. Régi Fóti út 77", "H-Szo 09-16:30, V 09-15"],
          ["XV.", "Pólus Bevásárlóközpont", "Szentmihályi út 131.", "H-V 10-20"],
          ["XVI.", "Corvin Művelődési Ház", "Hunyadvár u. 43/c", "H-K 09-20:30, Sze 09-21, Cs-P 09-20"],
          ["XVII.", "Fitness 5 KÖKI", "Flamingó köz 6.", "H-V 06-23"],
          ["XVII.", "Fitness5 Home Center", "Pesti út 237f 1.em.", "H-P 06-22, Szo-V 08-20"],
          ["XVII.", "Napkelet Állatorvosi Rendelő", "Széchenyi utca 36.", "H-P 08-20, Szo 08-13, V 09-13"],
          ["XVIII.", "Fitness 5 Sallai", "Cziffra György utca 15/b", "H-P 06-23, Szo-V 08-20"],
          ["XIX.", "Lantos Johnny Fitness", "xix. ker üllői út 243", "H-P 06-22, Szo-V 08-20"],
          ["XX.", "Csili Művelődési Központ", "Baross u. 55.", "H-V 07-20"],
          ["XXI.", "LaGuna Étterem & Mori Sushi", "xxi. Bajcsy-Zsilinszky Endre utca 47", "H-Cs 11-22, P-Szo 11-23, V 11-22"],
          ["XXII.", "Campona Bevásárló- és Szórakoztatóközpont", "Nagytétényi út 37-43.", "H-Szo 10-20, V 10-19"],
          ["XXII.", "Klauzál Gábor Budafok-Tétényi Művelődési Központ", "Nagytétényi út 31-33.", "H-P 08-20"],
          ["XXIII.", "Eperfa Családi Bölcsőde", "Templom utca 117", "H-P 07:30-15:30"],
          ["XXIII.", "IKEA Soroksár", "Vecsési út", "H-Szo 10-19, V 10-18"],
        ],
      },
      {
        type: "citation",
        text: "Cipősdoboz: a gyűjtőpontok teljes listája",
        href: "https://ciposdoboz.hu/gyujtopontok/",
      },
      { type: "h2", text: "Ajándékötletek korosztály szerint" },
      {
        type: "table",
        headers: ["Korosztály", "Mit tehetsz bele"],
        rows: [
          ["0-2 év", "Lapozó vagy textilkönyv, puha játék, nagy építőkocka, babakrém vagy babasampon zárható tasakban"],
          ["3-5 év", "Mesekönyv, kifestő és vastag zsírkréta, kisautó vagy baba, labda, gyerekfogkefe és fogkrém"],
          ["6-8 év", "Kifestő vagy foglalkoztató, színes ceruza, füzet, egyszerű kártya- vagy társasjáték, ugrálókötél, édesség"],
          ["9-12 év", "Ifjúsági könyv, írószer, radír és hegyező, kártyajáték, labda, tusfürdő, édesség"],
          ["13-18 év", "Ifjúsági regény, füzet és jó toll, sampon vagy dezodor, kockajáték vagy kártya, édesség, egy kedves üzenet"],
        ],
      },
      {
        type: "p",
        text: "A tiltott tárgyakra figyelj: játékfegyver, romlandó étel, gyümölcs, konzerv, gyógyszer és törékeny holmi nem kerülhet a dobozba. A tisztálkodószereket tedd külön zárható tasakba, hogy szállításkor ne folyjanak ki.",
      },
      { type: "h2", text: "Cipősdoboz igénylése családoknak és szervezeteknek" },
      {
        type: "p",
        text: "Ha te vagy egy szervezet cipősdobozt szeretne kérni rászoruló gyerekeknek, azt a Cipősdoboz oldal Igénylőknek felületén lehetett megtenni. 2026-ban az igénylés december 6-án éjfélig volt nyitva, és a hivatalos oldal szerint a regisztráció nem jelenti az ajándék garantált átadását. Ha lemaradtál, érdemes jövő ősszel figyelni az oldalt.",
      },
      { type: "h2", text: "Ha nincs időd dobozt készíteni" },
      {
        type: "p",
        text: "A Cipősdoboz főoldalán online is lehet dobozt készíteni: kiválasztod, fiúnak vagy lánynak és melyik korosztálynak szól, majd 2000, 5000, 10 000 vagy 25 000 forintot, illetve tetszőleges összeget adsz bankkártyával. A dobozt postán is el lehet küldeni a Baptista Szeretetszolgálat Alapítvány címére: 1143 Budapest, Hungária körút 69.",
      },
      {
        type: "p",
        text: "Ha önkéntesként is segítenél, a Baptista Szeretetszolgálat önkéntes oldalán lehet regisztrálni, a Cipősdoboz-akció decemberben önkéntesek bevonásával zajlik. Más decemberi lehetőségeket a [Karácsonyi önkéntesség Budapesten posztunkban](/blog/karacsonyi-onkentesseg-budapesten) gyűjtöttünk össze.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Meddig lehet leadni a cipősdobozt 2026-ban?",
            a: "Legkésőbb december 20-ig, ezt írja a hivatalos 2026-os bejelentés és a GYIK is. A Millenáris AdományPark december 1. és 20. között fogad dobozokat.",
          },
          {
            q: "Hol adhatom le a cipősdobozt Budapesten?",
            a: "Több mint száz budapesti gyűjtőponton, például a Városháza Parkban lévő Cipősdoboz Központban (V. kerület, minden nap 10-20), a BKK ügyfélközpontokban, az IKEA áruházakban és a Baptista Szeretetszolgálat Hungária körúti irodájában. A teljes lista a ciposdoboz.hu oldalon van.",
          },
          {
            q: "Mit nem szabad a cipősdobozba tenni?",
            a: "Játékfegyvert és más agresszióra ösztönző játékot, konzervet, romlandó ételt, gyümölcsöt, törékeny tárgyat, gyógyszert és törött játékot.",
          },
          {
            q: "Le lehet adni a cipősdobozt az IKEA-ban?",
            a: "Igen, Budapesten az IKEA Örs vezér tere és az IKEA Soroksár is gyűjtőpont, mindkettő hétfőtől szombatig 10 és 19 óra között, vasárnap 10 és 18 óra között van nyitva.",
          },
          {
            q: "Hogyan lehet cipősdobozt igényelni?",
            a: "A Cipősdoboz oldal Igénylőknek felületén. 2026-ban az igénylés december 6-án éjfélig volt nyitva, a regisztráció nem jelent garantált ajándékot.",
          },
          {
            q: "Mit tegyek a cipősdobozba?",
            a: "Könyvet, játékot, írószert, tisztálkodószert zárható tasakban és édességet, a gyerek korához illően. Fenti táblázatunkban korosztályonként adunk ötleteket.",
          },
          {
            q: "Lehet online cipősdobozt készíteni?",
            a: "Igen, a ciposdoboz.hu főoldalán kiválaszthatod a gyerek nemét és korosztályát, és bankkártyával adhatsz 2000 forinttól.",
          },
        ],
      },
    ],
  },
  {
    slug: "angol-nyelvu-kozossegek-budapesten",
    title: "Angol nyelvű közösségek Budapesten: hova járhatsz a hét minden napján?",
    metaTitle: "Angol nyelvű közösségek Budapesten, napokra bontva",
    description:
      "Társasjáték, futás, könyvklub, meditáció, túra és ismerkedős estek angolul: budapesti közösségek expatoknak és angolt gyakorlóknak, a hét napjai szerint.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Budapesten több tucat közösség működik angolul, de a legtöbbjüket nehéz megtalálni, mert Facebook-csoportokban, Meetupon és Instagramon szóródnak szét. Ebben a posztban összegyűjtöttük azokat, amelyek a [Budapesti Közösségek listáján](/klubok) szerepelnek, és rendszeresen találkoznak. Jó kiindulópont, ha most költöztél ide, vagy ha magyarként gyakorolnád az angolt társaságban.",
      },
      { type: "h2", text: "Melyik napon hova mehetsz?" },
      {
        type: "table",
        headers: ["Nap", "Közösség", "Mi történik", "Hol"],
        rows: [
          ["Hétfő vagy szerda", "Board Games in English", "Társasjáték-est, 18 órától", "Változó társasjáték-bárok"],
          ["Kedd", "Casual Board Games and Beers", "Laza társasjátékozás, 17 órától", "Beer People, VI. kerület"],
          ["Szerda", "Budapest Ex-Pat & English Language Meetup", "Ismerkedős est sörkóstolással, 19 órától", "Beer People, VI. kerület"],
          ["Szerda", "Running Latte Club", "Közös futás, utána kávé", "Változó helyszín"],
          ["Csütörtök", "Gyémánt Út angol nyelvű meditáció", "Vezetett meditáció, 19 órától", "Rózsák tere, VII. kerület"],
          ["Szombat", "International Socializing in Budapest", "Ismerkedős est, 20 órától", "Kovász Kultúrbár, VIII. kerület"],
          ["Vasárnap", "Okūma csendes meditáció", "Teaszertartás és csendes ülés, 19 órától", "Okūma teaház, VI. kerület"],
        ],
      },
      { type: "h2", text: "Havonta egyszer" },
      {
        type: "clublist",
        items: [
          {
            name: "Közkincs English Book Club",
            href: "/klub/kozkincs-english-book-club",
            note: "Angol nyelvű könyvklub a Közkincs Könyvtárban, jellemzően a hónap utolsó szerdáján 19 órától. Nem kell végigolvasni a könyvet ahhoz, hogy csatlakozz.",
          },
          {
            name: "Budapest Silent Book Club",
            href: "/klub/budapest-silent-book-club",
            note: "Csendes könyvklub kötelező olvasmány nélkül: mindenki a saját könyvét hozza, és együtt olvastok, havonta több alkalommal.",
          },
          {
            name: "Budapest Hikers",
            href: "/klub/budapest-hikers",
            note: "Nemzetközi, angol nyelvű túraközösség havonta egy szervezett túrával Budapest környékére, néha távolabbra is.",
          },
          {
            name: "Startup Hungary: First Monday",
            href: "/klub/startup-hungary",
            note: "Havi est alapítóknak, befektetőknek és érdeklődőknek a VI. kerületi Create26-ban, 18 órától, jegyes.",
          },
          {
            name: "DevBP és GDG Budapest",
            href: "/klub/devbp",
            note: "Ingyenes, angol nyelvű fejlesztői meetupok előadásokkal, nagyjából havonta. A GDG Budapest alkalmai többnyire a BME-n vannak.",
          },
        ],
      },
      { type: "h2", text: "Sport angolul" },
      {
        type: "p",
        text: "A WeMove Budapest (BAIS) önkéntesekből álló sportegyesület, amely főleg a Budapesten élő külföldieknek szervez programokat: szerdánként reggel 8-kor ingyenes futást a Margitszigeten, emellett teniszt és bowlingot. A Running Latte Club szerdánként és hétvégén fut, utána kávézik, egy-egy alkalmon 80-120 ember vesz részt. A teljes listát a [Futóklubok Budapesten posztunkban](/blog/legjobb-futoklubok-budapesten) találod.",
      },
      { type: "h2", text: "Tippek, ha most érkeztél" },
      {
        type: "list",
        items: [
          "Válassz egy heti alkalmat, és járj el legalább háromszor egymás után: a harmadik alkalomra már ismerős arcok fogadnak",
          "A Meetup-eseményeknél jelezd, hogy jössz, mert a szervezők ez alapján foglalnak asztalt",
          "Ha elmész egy estére, csatlakozz a csoport chatjéhez is, sok spontán program ott szerveződik",
          "Pár magyar szó, például a köszönés és a köszönöm, sokat segít a helyiekkel",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol ismerkedhetek angolul Budapesten?",
            a: "Szerdán 19 órától a Budapest Ex-Pat & English Language Meetupon a Beer Peopleben, szombaton 20 órától az International Socializing in Budapest estjén a Kovász Kultúrbárban. Mindkettőre a Meetupon lehet jelentkezni.",
          },
          {
            q: "Van angol nyelvű könyvklub Budapesten?",
            a: "Igen, a Közkincs English Book Club havonta tart angol nyelvű könyvklubot a Közkincs Könyvtárban, a Budapest Silent Book Clubon pedig mindenki a saját könyvét olvassa.",
          },
          {
            q: "Milyen sportot űzhetek angolul Budapesten?",
            a: "Futni a Running Latte Clubbal vagy a WeMove Budapest (BAIS) szerda reggeli futásán, teniszezni és bowlingozni a WeMove-val, túrázni a Budapest Hikersszel.",
          },
        ],
      },
      {
        type: "p",
        text: "Minden közösséget kategóriák szerint a [Budapesti Közösségek listáján](/klubok) találsz, a klubok adatlapján a saját linkjükkel együtt.",
      },
    ],
  },
  {
    slug: "sporttars-futotars-kereses-budapesten",
    title: "Sporttárs és futótárs keresés Budapesten: 5 módszer, ami tényleg működik",
    metaTitle: "Futótárs és edzőtárs keresés Budapesten: 5 módszer",
    description:
      "Hogyan találj futótársat, túratársat vagy edzőtársat Budapesten: klubok, Strava és Meetup, csapattag-kereső csoportok, barátkozós appok és a Társat keresek program.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    body: [
      {
        type: "p",
        text: "Egyedül nehezebb rendszeresen mozogni: a rossz idő, a fáradtság vagy egy hosszú munkanap után könnyű kihagyni az edzést, ha senki nem vár. Egy 2024-es tanulmány szerint azok az idősebb felnőttek, akik társaikkal beszéltek az edzésükről, jobban növelték és tovább tartották a mozgásukat, mint akik csak magukat próbálták motiválni. Budapesten több módja is van, hogy társat találj, az alábbiakat a legkönnyebbtől a legtöbb szervezést igénylőig soroltuk.",
      },
      {
        type: "citation",
        text: "Harvard Health Publishing: miért segít jobban a motivációban, ha nem egyedül sportolsz",
        href: "https://www.health.harvard.edu/heart-health/need-more-inspiration-to-exercise-dont-go-it-alone",
      },
      { type: "h2", text: "1. Járj egy rendszeres klubba, a társak ott vannak" },
      {
        type: "p",
        text: "A legegyszerűbb, ha nem egy konkrét embert keresel, hanem egy alkalmat, ahol mindig ott vannak a többiek. Pár hét után ugyanazokkal futsz, és onnan már könnyű megbeszélni egy közös hétvégi kört is.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            href: "/klub/garmin-running-club",
            note: "Kedden és csütörtökön 18 órától edzőkkel a Városligetben, lassabb és gyorsabb csoporttal.",
          },
          {
            name: "Mozaik Med közösségi futás",
            href: "/klub/mozaik-med-futas",
            note: "Minden kedden 18 órától, általában a Margitszigeten, több tempócsoportban.",
          },
          {
            name: "Running Latte Club",
            href: "/klub/running-latte-club",
            note: "Szerda este és hétvégén reggel, utána közös kávé, egy-egy alkalommal 80-120 emberrel.",
          },
          {
            name: "Budapest Hikers",
            href: "/klub/budapest-hikers",
            note: "Havonta egy szervezett, angol nyelvű túra, ha túratársat keresel.",
          },
        ],
      },
      { type: "h2", text: "2. Strava-klubok és Meetup-csoportok" },
      {
        type: "p",
        text: "Sok budapesti futóközösség a Stravára vagy a Meetupra teszi ki a közös futásokat, például a Pace & Pour a Stravát használja. Ha csatlakozol egy klubhoz, látod, ki fut hasonló tempóban és környéken, és az eseményeknél azt is, kik mennek el.",
      },
      { type: "h2", text: "3. Csapattag-kereső Facebook-csoportok" },
      {
        type: "p",
        text: "Focihoz, kosárhoz, röplabdához vagy teniszhez sokan a hobbi csapattag-kereső Facebook-csoportokban keresnek embert, ha valakinek kiesett a csapatából. Ez gyors, de rendszertelen: jó egy-egy meccsre, kevésbé jó tartós edzőtársnak.",
      },
      { type: "h2", text: "4. Barátkozós appok" },
      {
        type: "p",
        text: "A Bumble For Friends és hasonló appok profilok alapján hoznak össze, és ott sokan írják be a sportot érdeklődési körnek. Az előnye, hogy előre látod, kivel találkozol, a hátránya, hogy sok üzenetváltásból lesz kevés találkozó. Részletesen a [barátkozós appokról szóló posztunkban](/blog/baratkozos-appok-es-vacsorak-idegenekkel-budapesten) írtunk róluk.",
      },
      { type: "h2", text: "5. Társat keresek: összekötünk valakivel, aki ugyanazt keresi" },
      {
        type: "p",
        text: "Ha nem egy klubba mennél, hanem egy konkrét futótársat, túratársat vagy barátot keresel, a Budapesti Közösségek [Társat keresek programjában](/tarsat-keresek) feliratkozhatsz arra, amit csinálnál. A jelentkezéseket kézzel nézzük át, és ha találunk valakit, aki hasonlót keres, hasonló időpontban és környéken, mindkettőtöknek írunk egy bemutatkozó emailt. Az elérhetőségeteket csak akkor adjuk át egymásnak, ha mindketten igent mondtatok. A program ingyenes, a jelentkezés a Társat keresek oldalon van.",
      },
      { type: "h2", text: "Tippek az első közös edzéshez" },
      {
        type: "list",
        items: [
          "Az első alkalom legyen nyilvános helyen, például egy klubedzésen vagy egy forgalmas futókörön",
          "Beszéljétek meg előre a tempót és a távot, hogy senki ne érezze magát kényelmetlenül",
          "Fix időpont jobban működik, mint az, hogy majd írunk egymásnak",
          "Ha nem illetek össze, az nem kudarc: a klubokban mindig akad más is",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol találok futótársat Budapesten?",
            a: "A legegyszerűbb egy rendszeres futóklub, például a Garmin Running Club, a Mozaik Med közösségi futás vagy a Running Latte Club, ahol több tempócsoport van. Ha inkább egy konkrét futótársat keresel, a Társat keresek programban összekötünk valakivel, aki ugyanezt keresi.",
          },
          {
            q: "Van ingyenes edzőtárs-kereső Budapesten?",
            a: "Igen, a Budapesti Közösségek Társat keresek programja ingyenes: feliratkozol, és ha találunk valakit, aki hasonlót keres, bemutatunk egymásnak emailben.",
          },
          {
            q: "Biztonságos idegenekkel együtt sportolni?",
            a: "Akkor a legbiztonságosabb, ha az első találkozó nyilvános, forgalmas helyen van, például egy klubedzésen vagy egy népszerű futókörön, és szólsz valakinek, hova mész. A Társat keresek programban is ezt javasoljuk.",
          },
        ],
      },
    ],
  },
  {
    slug: "uj-ev-uj-kozosseg-budapesten",
    title: "Új év, új közösség: hova csatlakozz januárban Budapesten?",
    metaTitle: "Új év, új közösség: januári kezdés Budapesten",
    description:
      "Újévi fogadalom, ami meg is marad: rendszeres budapesti közösségek futáshoz, túrához, táncházhoz, társasjátékhoz, könyvklubhoz és meditációhoz, ahova januárban is beállhatsz.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    body: [
      {
        type: "p",
        text: "Január az az időszak, amikor a legtöbben elhatározzák, hogy többet mozognak, kevesebbet ülnek otthon, vagy végre új emberekkel ismerkednek. Egy közösséghez csatlakozni azért jó fogadalom, mert nem csak akaraterő kell hozzá: egy fix időpont és pár ismerős arc a hét közepén is elvisz, amikor kedved nincs.",
      },
      { type: "h2", text: "Mit mond a kutatás az újévi fogadalmakról?" },
      {
        type: "p",
        text: "Egy 2020-as, több mint ezer résztvevős svéd kísérletben egy év után a fogadalomtevők 55 százaléka mondta, hogy sikerült megtartania a fogadalmát. Akik valami felé haladó célt fogalmaztak meg, például hogy rendszeresen futni fognak, sikeresebbek voltak (58,9 százalék), mint akik valamit el akartak kerülni (47,1 százalék). Azok is jobban teljesítettek, akik némi támogatást kaptak.",
      },
      {
        type: "citation",
        text: "PLOS ONE: nagyszabású kísérlet az újévi fogadalmakról (angolul)",
        href: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0234097",
      },
      {
        type: "p",
        text: "A gyakorlatban ez azt jelenti, hogy a 'nem leszek annyit egyedül' helyett jobban működik egy konkrét cél, például: 'minden csütörtökön elmegyek társasjátékozni' egy [társasjáték klubba](/klubok/tarsasjatek). Egy rendszeresen találkozó közösség pedig pont azt a támogatást adja, ami a kutatás szerint segít.",
      },
      { type: "h2", text: "Közösségek, ahova januárban is beállhatsz" },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            href: "/klub/garmin-running-club",
            note: "Futás: kedden és csütörtökön 18 órától a Városligetben, edzőkkel, lassabb és gyorsabb csoporttal.",
          },
          {
            name: "Mozaik Med közösségi futás",
            href: "/klub/mozaik-med-futas",
            note: "Futás: minden kedden 18 órától, általában a Margitszigeten, több tempócsoportban.",
          },
          {
            name: "Túrázók Baráti Köre",
            href: "/klub/turazok-baratikore",
            note: "Túra: havonta több vezetett hétvégi túra a Budai-hegységben és távolabb.",
          },
          {
            name: "Hagyományok Háza beavató táncház",
            href: "/klub/hagyomanyok-haza-tanchaz",
            note: "Tánc: szombat esténként kezdő tánctanítás élőzenével. Decemberi szünet után 2027. január 23-án indul újra, ez jó alkalom a kezdésre.",
          },
          {
            name: "Fonó Szerda táncház",
            href: "/klub/fono-szerda-tanchaz",
            note: "Tánc: minden szerdán 19 órától, kezdő tánctanítással, párcserével, így egyedül is lehet jönni.",
          },
          {
            name: "Andúril Társasjáték Klub",
            href: "/klub/anduril-tarsasjatek-klub",
            note: "Társasjáték: minden csütörtökön 18 órától, játékmesterekkel, akik elmagyarázzák a szabályokat.",
          },
          {
            name: "Kortárs és Kedvelt Könyvklub (FSZEK)",
            href: "/klub/fszek-kortars-es-kedvelt-konyvklub",
            note: "Könyvklub: havonta kedd este, a januári alkalom január 12-én lesz. Ingyenes, de e-mailben előre regisztrálni kell.",
          },
          {
            name: "Okūma vasárnapi csendes meditáció",
            href: "/klub/okuma-csendes-meditacio",
            note: "Meditáció: vasárnap esténként teaszertartás és 30 perc csendes ülés, tapasztalat nélkül is.",
          },
          {
            name: "Heti Betevő",
            href: "/klub/heti-betevo",
            note: "Önkéntesség: minden vasárnap főzés és ételosztás, egy-egy alkalomra is be lehet állni.",
          },
        ],
      },
      { type: "h2", text: "Hogyan maradj benne februárban is?" },
      {
        type: "list",
        items: [
          "Válassz egyetlen közösséget, ne ötöt: egy heti alkalom többet ér, mint öt félbehagyott",
          "Írd be a naptáradba az első három alkalmat, mert az első néhány után már ismerős arcok várnak",
          "Fogalmazd meg konkrétan: nem 'többet mozgok', hanem 'kedden 18 órakor futok a Margitszigeten'",
          "Ha egyedül nem mennél el, a Társat keresek oldalon összekötünk valakivel, aki ugyanezt keresi",
          "A heti programokat napokra bontva az Ezen a héten oldalon találod",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Milyen újévi fogadalmat érdemes tenni, ha új embereket szeretnék megismerni?",
            a: "Egy konkrét, rendszeres programot, például hogy minden héten ugyanarra a futásra, társasjáték-estre vagy táncházba jársz. A kutatások szerint a valami felé haladó, konkrét célokat tartják meg nagyobb arányban, és egy közösség a támogatást is megadja hozzá.",
          },
          {
            q: "Lehet januárban kezdőként csatlakozni?",
            a: "Igen. Az itt felsorolt közösségek nagy része egész évben fogad kezdőket, a Hagyományok Háza beavató táncháza pedig január 23-án indul újra kifejezetten kezdőknek.",
          },
          {
            q: "Mi van, ha egyedül nem merek elmenni?",
            a: "A legtöbb klubban sokan egyedül érkeznek. Ha mégis társsal mennél, a Társat keresek oldalon feliratkozhatsz, és összekötünk valakivel, aki ugyanazt szeretné csinálni.",
          },
        ],
      },
    ],
  },
  {
    slug: "nincs-kivel-elmenni-koncertre-szinhazba-budapesten",
    title: "Nincs kivel elmenned koncertre, színházba vagy kiállításra? Így találsz programtársat Budapesten",
    metaTitle: "Nincs kivel elmenni koncertre vagy színházba? Programtárs Budapesten",
    description:
      "Mit tehetsz, ha nincs kivel elmenned koncertre, kiállításra vagy előadásra Budapesten: egyedül menni, kulturális közösségek, ahol rendszeresen találkozol emberekkel, és a Társat keresek.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    body: [
      {
        type: "p",
        text: "Megjelenik egy koncert, egy kiállítás vagy egy stand-up est, ami érdekelne, de a barátaid épp nem érnek rá, vagy nem érdekli őket. Ilyenkor a legtöbben inkább otthon maradnak. Pedig három megoldás is van: elmenni egyedül, járni egy kulturális közösségbe, ahol mindig van társaság, vagy keresni valakit, aki pont ugyanezt szeretné.",
      },
      { type: "h2", text: "1. Menj el egyedül, ez gyakoribb, mint gondolnád" },
      {
        type: "list",
        items: [
          "Kiállításra és moziba egyedül menni teljesen átlagos, sokszor jobb is, mert a saját tempódban nézel mindent",
          "Koncerten állj a pult vagy a színpad közelébe, ott a legkönnyebb szóba elegyedni a mellette állókkal",
          "Stand-up esten és nyílt mikrofonon a szünetben mindenki kint beszélget, ilyenkor egy egyszerű kérdés az előadásról elég",
          "Válassz kisebb helyszínt: egy kis klubban könnyebb ismerkedni, mint egy aréna nézőterén",
        ],
      },
      { type: "h2", text: "2. Járj kulturális közösségbe, ahol mindig van társaság" },
      {
        type: "p",
        text: "Ha rendszeresen szeretnél ilyen programokra járni, egy közösség a legegyszerűbb: ugyanazokkal találkozol, és a közös érdeklődés miatt könnyű a beszélgetés. Néhány a listánkról:",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Hot Paprika Comedy",
            href: "/klub/hot-paprika-comedy",
            note: "Angol nyelvű stand-up közösség heti három estével, nyílt mikrofonnal és comedy estekkel a belvárosban.",
          },
          {
            name: "Budapest Philosophy Group",
            href: "/klub/budapest-philosophy-group",
            note: "Angol nyelvű filozófiai beszélgetőkör csütörtök esténként egy kávézóban, előzetes tudás nélkül.",
          },
          {
            name: "Sketch Circle Budapest",
            href: "/klub/sketch-circle-budapest",
            note: "Közös rajzolás havonta egy szombaton, például a Millenárison vagy a Margitszigeten, kezdőknek is.",
          },
          {
            name: "Take a Photo Walk Budapest",
            href: "/klub/take-a-photo-walk-budapest",
            note: "Fotós séták néhány havonta változó helyszíneken, telefonnal is lehet jönni.",
          },
          {
            name: "Budapest Writers Circle",
            href: "/klub/budapest-writers-circle",
            note: "Havi írós est egy belvárosi kávéházban, rövid írási blokkokkal és felolvasással.",
          },
          {
            name: "Fonó Szerda táncház",
            href: "/klub/fono-szerda-tanchaz",
            note: "Élőzenés táncház minden szerdán, kezdő tánctanítással és párcserével, így egyedül is lehet jönni.",
          },
        ],
      },
      { type: "h2", text: "3. Keress valakit, aki ugyanoda menne" },
      {
        type: "p",
        text: "Ha konkrét programtársat keresel, például valakit, akivel havonta elmentek egy koncertre vagy kiállításra, a Budapesti Közösségek [Társat keresek oldalán](/tarsat-keresek) feliratkozhatsz. Megadod, mi érdekel és mikor érsz rá, mi pedig összekötünk valakivel, aki hasonlót keres. Az elérhetőségeteket csak akkor adjuk át egymásnak, ha mindketten igent mondtatok. A program ingyenes, és nem társkereső.",
      },
      {
        type: "p",
        text: "Ha inkább kisebb társaságban ismerkednél, a vacsorák idegenekkel is jó belépők: erről a [barátkozós appokról szóló posztunkban](/blog/baratkozos-appok-es-vacsorak-idegenekkel-budapesten) írtunk részletesen.",
      },
      { type: "h2", text: "Tippek, ha egy idegennel mész programra" },
      {
        type: "list",
        items: [
          "Az első alkalom legyen nyilvános, forgalmas helyen, és szólj valakinek, hova mész",
          "Előre beszéljétek meg, ki veszi a jegyet, hogy ne legyen kínos a pénztárnál",
          "Ha jól sikerült, rögtön ott beszéljétek meg a következőt",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Kínos egyedül elmenni koncertre vagy színházba?",
            a: "Nem, sokan járnak egyedül, főleg kiállításra, moziba és kisebb koncertekre. Egy kisebb helyszínen vagy egy stand-up esten ráadásul könnyebb a szünetben szóba elegyedni másokkal.",
          },
          {
            q: "Hol találok programtársat Budapesten?",
            a: "Egy kulturális közösségben, például stand-up, filozófiai kör, rajzolós vagy írós csoport, ahol rendszeresen ugyanazokkal találkozol. Ha konkrét társat keresel, a Társat keresek oldalon összekötünk valakivel, aki hasonló programokra járna.",
          },
          {
            q: "A Társat keresek társkereső?",
            a: "Nem. A cél, hogy programtársat vagy barátot találj, akivel közös dolgokat szerettek. Az elérhetőségeket csak kölcsönös igen után adjuk át.",
          },
        ],
      },
    ],
  },
  {
    slug: "kozossegek-keruletenkent-budapesten",
    title: "Közösségek kerületenként Budapesten: mi van a közeledben?",
    metaTitle: "Közösségek és klubok kerületenként Budapesten",
    description:
      "Budapesti közösségek kerületek szerint: futás, társasjáték, táncház, könyvklub, meditáció és ismerkedős estek az I., III., VI., VII., VIII., IX., XI., XIII. és XIV. kerületben.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Egy közösséghez könnyebb rendszeresen eljárni, ha nincs messze. Ebben a posztban kerületek szerint gyűjtöttük össze a [Budapesti Közösségek listáján](/klubok/sport) szereplő, állandó helyszínen találkozó csoportokat. A sok helyszínen vagy a szabadban mozgó közösségeket, például a futóklubok egy részét és a túracsoportokat, a poszt végén külön említjük.",
      },
      { type: "h2", text: "I. kerület (Budavár, Krisztinaváros)" },
      {
        type: "clublist",
        items: [
          { name: "Hagyományok Háza beavató táncház", href: "/klub/hagyomanyok-haza-tanchaz", note: "Szombat este kezdő tánctanítás élőzenével a Corvin téren, januártól újra." },
          { name: "Budapest Hash House Harriers", href: "/klub/budapest-hash-house-harriers", note: "Vasárnapi közösségi futás, gyülekező a Batthyány téren." },
          { name: "International Meeting Point Budapest", href: "/klub/international-meeting-point-budapest", note: "Ismerkedős est külföldieknek és helyieknek, jellemzően szombat este." },
          { name: "Budavári Baba-Mama Klub", href: "/klub/budavari-baba-mama-klub", note: "Szerda délelőtti találkozó kisgyerekes szülőknek." },
        ],
      },
      { type: "h2", text: "III. kerület (Óbuda)" },
      {
        type: "clublist",
        items: [
          { name: "Óbudai Nordic Walking Klub", href: "/klub/obudai-nordic-walking-klub", note: "Edzővezetett nordic walking hetente többször, ingyenes, a botokat is adják." },
          { name: "Óbudai közösségi futóedzés", href: "/klub/obudai-futoedzes", note: "Ingyenes futóedzés edzővel kedd esténként." },
          { name: "Applied AI Budapest", href: "/klub/applied-ai-budapest", note: "Ingyenes AI-meetup előadásokkal néhány havonta, a Lajos utcában." },
          { name: "Cseppecskék Baba-Mama Klub", href: "/klub/cseppecskek-baba-mama-klub", note: "Kéthetente hétfő délelőtt kisgyerekes szülőknek." },
        ],
      },
      { type: "h2", text: "VI. kerület (Terézváros)" },
      {
        type: "clublist",
        items: [
          { name: "Budapest Ex-Pat & English Language Meetup", href: "/klub/budapest-expat-english-language-meetup", note: "Angol nyelvű ismerkedős est minden szerdán 19 órától a Beer Peopleben." },
          { name: "Casual Board Games and Beers", href: "/klub/casual-board-games-and-beers", note: "Laza társasjátékozás angolul minden kedden 17 órától." },
          { name: "Board Games in English", href: "/klub/board-games-in-english", note: "Angol nyelvű társasjáték-estek hetente többször, változó bárokban." },
          { name: "Okūma vasárnapi csendes meditáció", href: "/klub/okuma-csendes-meditacio", note: "Teaszertartás és csendes ülés vasárnap este a Vörösmarty utcában." },
          { name: "Hot Paprika Comedy", href: "/klub/hot-paprika-comedy", note: "Angol nyelvű stand-up estek és nyílt mikrofon hetente háromszor." },
        ],
      },
      { type: "h2", text: "VII. kerület (Erzsébetváros)" },
      {
        type: "clublist",
        items: [
          { name: "Közkincs English Book Club", href: "/klub/kozkincs-english-book-club", note: "Havi angol nyelvű könyvklub a Közkincs Könyvtárban." },
          { name: "Gyémánt Út angol nyelvű meditáció", href: "/klub/gyemant-ut-angol-meditacio", note: "Vezetett meditáció minden csütörtökön 19 órától a Rózsák terén." },
          { name: "Heti Betevő", href: "/klub/heti-betevo", note: "Önkéntes főzés és ételosztás minden vasárnap." },
          { name: "Szimpozion Klub", href: "/klub/szimpozion-klub", note: "LMBTQ+ társasági klubest kéthetente szombaton." },
        ],
      },
      { type: "h2", text: "VIII. kerület (Józsefváros)" },
      {
        type: "clublist",
        items: [
          { name: "International Socializing in Budapest", href: "/klub/international-socializing-budapest", note: "Angol nyelvű ismerkedős est minden szombaton 20 órától a Kovász Kultúrbárban." },
          { name: "Kortárs és Kedvelt Könyvklub (FSZEK)", href: "/klub/fszek-kortars-es-kedvelt-konyvklub", note: "Ingyenes havi könyvklub kedd este az Ötpacsirta Szalonban." },
          { name: "Milonga del Angel", href: "/klub/milonga-del-angel", note: "Tangó milonga élőzenével kedd esténként." },
          { name: "H13 Kultpont jóga és tai chi", href: "/klub/h13-kultpont-joga-es-tai-chi", note: "Jóga és tai chi hétfő, kedd és csütörtök este." },
          { name: "weMove Budapest (BAIS)", href: "/klub/wemove-budapest-bais", note: "Sport és közösségi programok angolul, a Víg utcai közösségi térrel." },
        ],
      },
      { type: "h2", text: "IX. kerület (Ferencváros)" },
      {
        type: "clublist",
        items: [
          { name: "TIA Game Cave", href: "/klub/tia-game-cave", note: "Ingyenes társasjáték-est a hónap utolsó péntekjén." },
          { name: "Sant'Egidio Közösség", href: "/klub/sant-egidio-kozosseg-budapest", note: "Imaest és közös vacsora rászorulókkal szerdán és pénteken." },
          { name: "Saturday Dance Class (women)", href: "/klub/saturday-dance-class-women-leticia", note: "Brazil tánc és fitdance nőknek szombatonként." },
        ],
      },
      { type: "h2", text: "XI. kerület (Újbuda)" },
      {
        type: "clublist",
        items: [
          { name: "Fonó Szerda táncház", href: "/klub/fono-szerda-tanchaz", note: "Élőzenés táncház kezdő tánctanítással minden szerdán." },
          { name: "Budapest Philosophy Group", href: "/klub/budapest-philosophy-group", note: "Angol nyelvű filozófiai beszélgetőkör csütörtökönként a Bartók Béla úton." },
          { name: "Budapest Badminton Group", href: "/klub/budapest-badminton-group", note: "Badminton hét közben és hétvégén a Tüskecsarnokban." },
          { name: "Bikás Park Streetball", href: "/klub/bikas-park-streetball", note: "Kötetlen kosárlabda a Bikás parkban." },
          { name: "GDG Budapest", href: "/klub/gdg-budapest", note: "Ingyenes fejlesztői meetupok, többnyire a BME-n." },
        ],
      },
      { type: "h2", text: "XIII. kerület (Angyalföld, Újlipótváros)" },
      {
        type: "clublist",
        items: [
          { name: "Andúril Társasjáték Klub", href: "/klub/anduril-tarsasjatek-klub", note: "Társasjáték-klubest minden csütörtökön 18 órától a Visegrádi utcában." },
          { name: "Angyalföldi Futóklub", href: "/klub/angyalfoldi-futoklub", note: "Kerületi futóklub hétfő és kedd este, szombat reggel." },
          { name: "Ingyenes reggeli csikung", href: "/klub/ingyenes-reggeli-csikung", note: "Csikung hétfőn és szerdán reggel a Váci út 99. tornatermében." },
          { name: "PyLadies Budapest", href: "/klub/pyladies-budapest", note: "Python-alkalmak nőknek egy-két havonta." },
        ],
      },
      { type: "h2", text: "XIV. kerület (Zugló)" },
      {
        type: "clublist",
        items: [
          { name: "Garmin Running Club", href: "/klub/garmin-running-club", note: "Ingyenes futóedzés edzőkkel kedden és csütörtökön a Városligetben." },
          { name: "Budapest Bike Polo", href: "/klub/budapest-bike-polo", note: "Kerékpáros póló szerda este és vasárnap délelőtt a Puskás Aréna parkjában." },
          { name: "Kvan Um Zen Iskola", href: "/klub/kvan-um-zen-budapest", note: "Zen gyakorlás hétfőn és csütörtökön este, havi nyílt nappal kezdőknek." },
        ],
      },
      { type: "h2", text: "Kerülettől függetlenül" },
      {
        type: "p",
        text: "Sok közösség nem egy kerülethez kötődik: a futóklubok egy része a Margitszigeten vagy változó helyszíneken fut (Mozaik Med, Running Latte Club, Runners High), a túracsoportok a hegyekbe indulnak (Gradient Hiking, Budapest Hikers, Túrázók Baráti Köre), és sok társasjáték- és ismerkedős est is helyszínt vált. A II. kerületben a Creative Writing Budapest írókör, a XVII. kerületben a Magyar Élelmiszerbank raktára fogad önkénteseket. A teljes listát kategóriák szerint a [klubok oldalon](/klubok/sport) találod, a következő 7 nap programjait pedig az [Ezen a héten oldalon](/ezen-a-heten).",
      },
      {
        type: "faq",
        items: [
          {
            q: "Melyik kerületben van a legtöbb közösség Budapesten?",
            a: "A listánkon a belső kerületekben, főleg a VI., VIII., XI. és XIII. kerületben van a legtöbb állandó helyszínen találkozó közösség, társasjátéktól a táncházig.",
          },
          {
            q: "Mit csináljak, ha a kerületemben nincs közösség a listán?",
            a: "Nézd meg a kerülettől független közösségeket, például a futó- és túracsoportokat, vagy a kerületi közösségi házak és könyvtárak programjait. Ha ismersz egy helyi közösséget, küldd be nekünk, és felvesszük a listára.",
          },
        ],
      },
    ],
  },
  {
    slug: "hobbi-otletek-felnotteknek-kozosseggel-budapesten",
    title: "Hobbi ötletek felnőtteknek, amihez társaság is jár: 15 ötlet budapesti közösségekkel",
    metaTitle: "Hobbi ötletek felnőtteknek Budapesten, közösséggel",
    description:
      "Új hobbit keresel, és jó lenne, ha új embereket is megismernél? 15 hobbi ötlet felnőtteknek a futástól a táncházig, mindegyikhez egy budapesti közösséggel, ahol kezdőként is elkezdheted.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Felnőttként nehéz új hobbit kezdeni: nincs rá idő, nem tudod, hol kezdd, és egyedül kevésbé motivál. Ha viszont egy közösséggel kezded, a hobbi egyben társaság is lesz, és sokkal valószínűbb, hogy pár hónap múlva is csinálod. Az alábbi ötletekhez mind tartozik egy budapesti közösség, ahol kezdőként is szívesen látnak.",
      },
      { type: "h2", text: "Mozgás" },
      {
        type: "clublist",
        items: [
          { name: "Futás: Garmin Running Club", href: "/klub/garmin-running-club", note: "Ingyenes edzés edzőkkel kedden és csütörtökön, lassabb csoporttal is." },
          { name: "Nordic walking: Óbudai Nordic Walking Klub", href: "/klub/obudai-nordic-walking-klub", note: "Ingyenes, edzővezetett, a botokat is adják, így felszerelés nélkül is kipróbálhatod." },
          { name: "Túrázás: Gradient Hiking", href: "/klub/gradient-hiking", note: "Önkéntesek szervezte túrák 1-2 hetente a Pilisbe, a Börzsönybe vagy a Budai-hegységbe." },
          { name: "Kerékpáros póló: Budapest Bike Polo", href: "/klub/budapest-bike-polo", note: "Vasárnap délelőtt kezdőknek is ideális közösségi játék, felszerelést kölcsön is kérhetsz." },
          { name: "Badminton: Budapest Badminton Group", href: "/klub/budapest-badminton-group", note: "Játékalkalmak hét közben és hétvégén a Tüskecsarnokban." },
        ],
      },
      { type: "h2", text: "Tánc" },
      {
        type: "clublist",
        items: [
          { name: "Néptánc: Fonó Szerda táncház", href: "/klub/fono-szerda-tanchaz", note: "Kezdő tánctanítás élőzenével, párcserével, így egyedül is mehetsz." },
          { name: "Swing: PepitaKlub hétfői swing est", href: "/klub/pepitaklub-swing-party", note: "Lindy hop, balboa és charleston, kezdőbarát estekkel." },
          { name: "Tangó: Milonga del Angel", href: "/klub/milonga-del-angel", note: "Élőzenés milonga kedd esténként, ha már tanultál alapokat." },
        ],
      },
      { type: "h2", text: "Kreatív hobbik" },
      {
        type: "clublist",
        items: [
          { name: "Rajzolás: Sketch Circle", href: "/klub/sketch-circle-budapest", note: "Havi közös rajzolás teljesen kezdőknek is." },
          { name: "Fotózás: Take a Photo Walk Budapest", href: "/klub/take-a-photo-walk-budapest", note: "Fotós séták, telefonnal is lehet jönni." },
          { name: "Kreatív írás: Creative Writing Budapest", href: "/klub/creative-writing-budapest", note: "Angol nyelvű írókör kéthetente hétfőn." },
        ],
      },
      { type: "h2", text: "Gondolkodós és nyugodt hobbik" },
      {
        type: "clublist",
        items: [
          { name: "Olvasás: Kortárs és Kedvelt Könyvklub (FSZEK)", href: "/klub/fszek-kortars-es-kedvelt-konyvklub", note: "Ingyenes havi könyvklub egy könyvtáros vezetésével." },
          { name: "Társasjáték: Andúril Társasjáték Klub", href: "/klub/anduril-tarsasjatek-klub", note: "Csütörtök esténként, közel ezer játékkal és játékmesterekkel." },
          { name: "Filozófia: Budapest Philosophy Group", href: "/klub/budapest-philosophy-group", note: "Angol nyelvű beszélgetőkör csütörtökönként, előzetes tudás nélkül." },
          { name: "Meditáció: Okūma vasárnapi csendes meditáció", href: "/klub/okuma-csendes-meditacio", note: "Teaszertartás és 30 perc csendes ülés, tapasztalat nem kell." },
        ],
      },
      { type: "h2", text: "Hogyan válassz?" },
      {
        type: "list",
        items: [
          "Gondold végig, mi hiányzik: mozgás, kreativitás vagy nyugalom, és abból a csoportból válassz",
          "Nézd meg, mikor és hol van, mert a közeli, hét közbeni alkalom többet ér egy távolinál",
          "Menj el legalább háromszor, mielőtt eldöntöd, hogy neked való-e",
          "Ha nem akarsz egyedül menni, a Társat keresek oldalon összekötünk valakivel, aki ugyanazt a hobbit kezdené",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Milyen hobbit kezdjek felnőttként, ha új embereket is szeretnék megismerni?",
            a: "Olyat, amit csoportban csinálnak, és rendszeresen találkoznak: futóklub, táncház, társasjáték-klub vagy könyvklub. Ezeken ugyanazokkal találkozol hétről hétre, ezért könnyebb ismerkedni.",
          },
          {
            q: "Van ingyenes hobbi Budapesten?",
            a: "Igen, a listán több ingyenes alkalom is van, például a Garmin Running Club futóedzései, az Óbudai Nordic Walking Klub, a Gradient Hiking túrái és az FSZEK könyvklubja.",
          },
        ],
      },
    ],
  },
  {
    slug: "turatars-kereses-budapesten",
    title: "Túratárs keresés Budapesten: hol találsz társat a kiránduláshoz?",
    metaTitle: "Túratárs keresés Budapesten: klubok, csoportok, tippek",
    description:
      "Hol találsz túratársat Budapesten: ingyenes és vezetett túracsoportok, esti séták, nordic walking, a Kéktúrázás Napja és a Társat keresek, plusz biztonsági tippek az első közös túrához.",
    kind: "guide",
    category: "Túra / Természetjárás",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Egyedül is lehet túrázni, de sokan azért maradnak otthon, mert nincs kivel menni, vagy nem merik egyedül az ismeretlen útvonalat. Budapesten több túracsoport is működik, ahova egyedül érkezve is csatlakozhatsz, és ha konkrét túratársat keresel, abban is tudunk segíteni.",
      },
      { type: "h2", text: "Túracsoportok, ahova egyedül is mehetsz" },
      {
        type: "clublist",
        items: [
          { name: "Gradient Hiking", href: "/klub/gradient-hiking", note: "Önkéntesek szervezik, 1-2 hetente hétvégén, a könnyebb sétától a 20 km feletti túrákig. Ingyenes, csak az utazást fizeted." },
          { name: "Budapest Hikers", href: "/klub/budapest-hikers", note: "Havonta egy vezetett, angol nyelvű túra 30-70 résztvevővel. Fizetős, az ár tartalmazza az utazást és a túravezetést." },
          { name: "Túrázók Baráti Köre", href: "/klub/turazok-baratikore", note: "Természetjáró egyesület havonta több vezetett hétvégi túrával." },
          { name: "Budapest Outdoor Lovers", href: "/klub/budapest-outdoor-lovers", note: "Esti városi séták hét közben, túrák hétvégén, ingyenesen, több nyelven." },
          { name: "Óbudai Nordic Walking Klub", href: "/klub/obudai-nordic-walking-klub", note: "Ha előbb a kondíciódat építenéd: ingyenes, edzővezetett nordic walking hetente többször." },
        ],
      },
      { type: "h2", text: "Egy nagy közös túranap: a Kéktúrázás Napja" },
      {
        type: "p",
        text: "A Magyar Természetjáró Szövetség évente megrendezi a Kéktúrázás Napját, amikor az ország sok pontján indulnak ingyenes, vezetett túrák az Országos Kéktúra szakaszain. 2026-ban körülbelül 3800-an regisztráltak a 143 vezetett szakaszra. Jó alkalom kipróbálni a csoportos túrázást, és sokan ilyenkor találnak rendszeres túratársat.",
      },
      {
        type: "citation",
        text: "MTSZ: egy nap alatt 50 ezer kilométert gyalogoltak a Kéktúrázás Napjának résztvevői",
        href: "https://www.mtsz.org/hir/egy-nap-alatt-50-ezer-km-t-gyalogoltak-a-kekturazas-napjanak-resztvevoi",
      },
      { type: "h2", text: "Ha egy konkrét túratársat keresel" },
      {
        type: "p",
        text: "Ha nem csoportban, hanem egy-két emberrel túráznál rendszeresen, a Budapesti Közösségek [Társat keresek oldalán](/tarsat-keresek) feliratkozhatsz. Megadod, milyen túrákat szeretsz és mikor érsz rá, mi pedig összekötünk valakivel, aki hasonlót keres. Az elérhetőségeteket csak akkor adjuk át egymásnak, ha mindketten igent mondtatok. Ingyenes, és nem társkereső.",
      },
      { type: "h2", text: "Biztonsági tippek az első közös túrához" },
      {
        type: "list",
        items: [
          "Az első túra legyen ismert, forgalmas útvonalon, például a Budai-hegységben, ne egy eldugott, hosszú szakaszon",
          "Mondd el valakinek, hova mentek és mikorra érsz vissza",
          "Előre beszéljétek meg a táv hosszát és a tempót",
          "Töltsd le az útvonalat offline is, a Magyar Természetjáró Szövetség térképes adatbázisában előre megnézheted",
        ],
      },
      {
        type: "citation",
        text: "Természetjáró: a Magyar Természetjáró Szövetség túraútvonal-adatbázisa",
        href: "https://www.termeszetjaro.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol találok túratársat Budapesten?",
            a: "Egy rendszeres túracsoportban, például a Gradient Hiking ingyenes túráin vagy a Túrázók Baráti Köre vezetett túráin. Ha konkrét túratársat keresel, a Társat keresek oldalon összekötünk valakivel, aki hasonló túrákra járna.",
          },
          {
            q: "Van ingyenes túracsoport Budapesten?",
            a: "Igen, a Gradient Hiking túrái ingyenesek, csak a tömegközlekedést fizeted, a Budapest Outdoor Lovers sétái és túrái is ingyenesek.",
          },
          {
            q: "Biztonságos idegenekkel túrázni?",
            a: "Akkor a legbiztonságosabb, ha szervezett csoporttal vagy forgalmas útvonalon mentek, és szólsz valakinek az útvonalról. Egy ismeretlennel az első túra ne legyen hosszú és eldugott.",
          },
        ],
      },
    ],
  },
  {
    slug: "egyedul-elsz-budapesten-tarsasag-minden-heten",
    title: "Egyedül élsz Budapesten? Így legyen társaságod a hét minden napján",
    metaTitle: "Egyedül élsz Budapesten? Heti program társasággal",
    description:
      "Ha egyedül élsz Budapesten, egy heti rutin a legjobb a magány ellen: minden napra egy-egy közösségi alkalom, futástól a társasjátékig, plusz a Társat keresek, ha programtársat keresel.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Egyedül élni sok szempontból jó, de könnyen eltelik egy hét úgy, hogy a munkán kívül senkivel nem beszéltél igazán. A legtöbbet egy heti rutin segít: ha a hét egy-két estéjén fixen van hova menned, nem kell minden alkalommal újra eldönteni, hogy elmozdulsz-e otthonról.",
      },
      { type: "h2", text: "Miért a rendszeresség a kulcs?" },
      {
        type: "p",
        text: "A Kansasi Egyetem egyik kutatója szerint nagyjából 50 óra közös idő kell ahhoz, hogy valakiből laza barát legyen, és körülbelül 90 óra a barátsághoz. Ezt egy-egy egyszeri esemény nem adja meg, egy heti alkalom viszont pár hónap alatt összegyűjti.",
      },
      {
        type: "citation",
        text: "University of Kansas: kutatás arról, hány óra kell egy barátsághoz (angolul)",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      { type: "h2", text: "Egy minta hét: minden napra egy közösség" },
      {
        type: "table",
        headers: ["Nap", "Közösség", "Mi történik"],
        rows: [
          ["Hétfő", "PepitaKlub swing est", "Swing táncest 19:30-tól, kezdőbarát estekkel"],
          ["Kedd", "Mozaik Med vagy Garmin Running Club", "Közösségi futás 18 órától"],
          ["Szerda", "Fonó Szerda táncház", "Táncház kezdő tánctanítással 19 órától"],
          ["Csütörtök", "Andúril Társasjáték Klub", "Társasjáték-klubest 18 órától"],
          ["Szombat", "International Socializing in Budapest", "Ismerkedős est 20 órától"],
          ["Vasárnap", "Heti Betevő vagy Okūma", "Önkéntes ételosztás délben, vagy csendes meditáció este"],
        ],
      },
      {
        type: "p",
        text: "Nem kell mindegyikre elmenni. Válassz ki egyet vagy kettőt, ami közel van hozzád és érdekel, és járj el legalább egy hónapig. A következő 7 nap pontos programjait az [Ezen a héten oldalon](/ezen-a-heten) találod.",
      },
      { type: "h2", text: "Ha programtársat keresel" },
      {
        type: "p",
        text: "Ha inkább egy-egy emberrel mennél el moziba, kiállításra, futni vagy kirándulni, iratkozz fel a Budapesti Közösségek [Társat keresek oldalán](/tarsat-keresek). Megadod, mi érdekel és mikor érsz rá, mi pedig összekötünk valakivel, aki ugyanezt keresi. Az elérhetőségeket csak kölcsönös igen után adjuk át, és nem társkereső.",
      },
      { type: "h2", text: "Apró szokások, amik sokat számítanak" },
      {
        type: "list",
        items: [
          "Írd be a közösségi alkalmakat a naptáradba, mint egy fontos találkozót",
          "Érkezz pár perccel korábban, mert akkor még kevesen vannak, és könnyebb szóba elegyedni",
          "Ha valakivel jól elbeszélgettél, javasolj egy kávét vagy egy következő közös programot",
          "Hétvégére is tervezz legalább egy dolgot, mert a hosszú, üres hétvégék a legnehezebbek",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Hogyan ne legyek magányos, ha egyedül élek Budapesten?",
            a: "A legjobban egy heti rutin segít: egy-két rendszeres közösségi alkalom, ahol ugyanazokkal találkozol, például egy futóklub, táncház vagy társasjáték-est. Ha programtársat keresel, a Társat keresek oldalon összekötünk valakivel.",
          },
          {
            q: "Hol ismerkedhetek, ha egyedül költöztem Budapestre?",
            a: "Az angol nyelvű ismerkedős esteken, például szerdán a Beer Peopleben vagy szombaton a Kovász Kultúrbárban, és bármelyik rendszeres hobbiklubban. A teljes listát kategóriák szerint a klubok oldalon találod.",
          },
        ],
      },
    ],
  },
  {
    slug: "kozossegek-50-felett-es-nyugdijasoknak-budapesten",
    title: "Közösségek és klubok 50 felett és nyugdíjasoknak Budapesten",
    metaTitle: "Nyugdíjas klubok és közösségek 50 felett Budapesten",
    description:
      "Közösségek 50 felett és nyugdíjasoknak Budapesten: ingyenes nordic walking, túrák, táncház, könyvtári könyvklubok, meditáció és önkéntesség, ahol új embereket is megismerhetsz.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Nyugdíj után vagy ötven felett, amikor a gyerekek kirepültek, sokan érzik, hogy összement a társasági életük. Budapesten viszont sok olyan közösség van, ahol nincs korhatár, és vegyes korosztállyal lehet együtt mozogni, olvasni, táncolni vagy segíteni. Az alábbiakat a Budapesti Közösségek listájáról válogattuk.",
      },
      { type: "h2", text: "Mozgás nyugodt tempóban" },
      {
        type: "clublist",
        items: [
          { name: "Óbudai Nordic Walking Klub", href: "/klub/obudai-nordic-walking-klub", note: "Edzővezetett nordic walking hetente többször, egész évben. Ingyenes, a botokat is adják, és kezdőknek technikai bevezetőt tartanak." },
          { name: "Túrázók Baráti Köre", href: "/klub/turazok-baratikore", note: "Természetjáró egyesület vezetett hétvégi túrákkal, városi sétákkal és többnapos utakkal, vegyes korosztállyal." },
          { name: "Ingyenes reggeli csikung", href: "/klub/ingyenes-reggeli-csikung", note: "Ingyenes csikung hétfőn és szerdán reggel, minden korosztálynak és edzettségi szintnek." },
          { name: "Mozaik Med közösségi futás", href: "/klub/mozaik-med-futas", note: "Kedd esti közösségi futás több tempócsoportban, kezdőknek is." },
        ],
      },
      { type: "h2", text: "Tánc és kultúra" },
      {
        type: "clublist",
        items: [
          { name: "Hagyományok Háza beavató táncház", href: "/klub/hagyomanyok-haza-tanchaz", note: "Kezdő tánctanítás élőzenével szombat este, kifejezetten kezdőknek és újrakezdőknek. Januártól újra." },
          { name: "Fonó Szerda táncház", href: "/klub/fono-szerda-tanchaz", note: "Heti táncház párcserével, így egyedül is lehet jönni." },
          { name: "Kortárs és Kedvelt Könyvklub (FSZEK)", href: "/klub/fszek-kortars-es-kedvelt-konyvklub", note: "Ingyenes havi könyvklub egy könyvtáros vezetésével, előzetes e-mailes regisztrációval." },
          { name: "Sketch Circle", href: "/klub/sketch-circle-budapest", note: "Havi közös rajzolás, teljesen kezdőknek is." },
        ],
      },
      { type: "h2", text: "Csend és elmélyülés" },
      {
        type: "clublist",
        items: [
          { name: "Brahma Kumaris: Meditáció a világunkért", href: "/klub/brahma-kumaris-kozos-meditacio", note: "Egyórás közös meditáció minden hónap harmadik vasárnapján." },
          { name: "Kvan Um Zen Iskola", href: "/klub/kvan-um-zen-budapest", note: "Zen gyakorlás hetente többször, havi nyílt nappal az újonnan érkezőknek." },
        ],
      },
      { type: "h2", text: "Segíteni másoknak" },
      {
        type: "clublist",
        items: [
          { name: "Heti Betevő", href: "/klub/heti-betevo", note: "Vasárnaponként főzés és ételosztás rászorulóknak, egy-egy alkalomra is be lehet állni." },
          { name: "Sant'Egidio Közösség", href: "/klub/sant-egidio-kozosseg-budapest", note: "Imaest és közös vacsora rászorulókkal szerdán és pénteken, folyamatosan lehet csatlakozni." },
        ],
      },
      { type: "h2", text: "Kerületi nyugdíjasklubok" },
      {
        type: "p",
        text: "Sok kerületi önkormányzat, közösségi ház és könyvtár tart saját nyugdíjasklubot vagy idősebbeknek szóló programot, ezeket érdemes a kerület vagy a közösségi ház honlapján megnézni. A fenti közösségek abban mások, hogy vegyes korosztállyal találkozol, és egy közös tevékenység köré épülnek.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol ismerkedhetek 50 felett Budapesten?",
            a: "Olyan közösségekben, ahol nincs korhatár és rendszeresen találkoztok: nordic walking, túra, táncház, könyvklub vagy önkéntesség. A listánkon több ilyen ingyenes alkalom is van.",
          },
          {
            q: "Van ingyenes program nyugdíjasoknak Budapesten?",
            a: "Igen, például az Óbudai Nordic Walking Klub, a reggeli csikung a Váci úton és az FSZEK könyvklubja ingyenes. Ha programtársat keresel, a Társat keresek oldalon összekötünk valakivel.",
          },
        ],
      },
    ],
  },
  {
    slug: "angol-speaking-club-budapesten",
    title: "Angol speaking club Budapesten: hol gyakorolhatod élőben az angolt?",
    metaTitle: "Angol speaking club Budapesten: ingyenes beszélgetős estek",
    description:
      "Hol gyakorolhatod az angol beszédet Budapesten tanfolyam nélkül? Angol nyelvű ismerkedős estek, beszélgetőkörök, könyvklub és nyilvános beszéd klub, időpontokkal.",
    kind: "listicle",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Sokan évekig tanulnak angolul, mégis megakadnak, amikor élőben kell megszólalni. Ehhez nem újabb tanfolyam kell, hanem beszédhelyzet: olyan alkalmak, ahol angolul beszélgetsz, és senki nem javít ki minden mondat után. Budapesten több ingyenes vagy olcsó speaking club jellegű közösség is van, ahol külföldiekkel és angolt gyakorló magyarokkal beszélgethetsz.",
      },
      { type: "h2", text: "Heti angol beszélgetős estek" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Ex-Pat & English Language Meetup",
            href: "/klub/budapest-expat-english-language-meetup",
            note: "Minden szerdán 19 órától a VI. kerületi Beer Peopleben (Lázár utca 7.). Expatok és angolt gyakorló helyiek, alkalmanként 10-20 fő. A legegyszerűbb belépő, ha hétköznap este gyakorolnál.",
          },
          {
            name: "International Socializing in Budapest",
            href: "/klub/international-socializing-budapest",
            note: "Minden szombaton 20 órától a VIII. kerületi Kovász Kultúrbárban. Nagy, nemzetközi társaság, több ezer tagú Meetup-csoport.",
          },
          {
            name: "International Meeting Point Budapest",
            href: "/klub/international-meeting-point-budapest",
            note: "Jellemzően szombat este a Hunyadi János úton, angol, francia és más nyelvek gyakorlására. Ingyenes.",
          },
        ],
      },
      { type: "h2", text: "Ha témáról beszélgetnél, nem small talkot" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Philosophy Group",
            href: "/klub/budapest-philosophy-group",
            note: "Angol nyelvű filozófiai beszélgetőkör csütörtökönként 18 órától a Bartók Béla úton. Minden alkalomnak van egy témája, filozófiai előtudás nem kell. Alkalmanként 1000 forint.",
          },
          {
            name: "Közkincs English Book Club",
            href: "/klub/kozkincs-english-book-club",
            note: "Havi angol nyelvű könyvklub a Közkincs Könyvtárban, jellemzően a hónap utolsó szerdáján. Előre tudod, miről lesz szó, így könnyebb megszólalni.",
          },
          {
            name: "Curiosity Connection Club",
            href: "/klub/curiosity-connection-club",
            note: "Hétvégi, small talk nélküli beszélgetős délutánok angolul, helyiekkel és expatokkal. Jegyes.",
          },
        ],
      },
      { type: "h2", text: "Ha a nyilvános beszédet is gyakorolnád" },
      {
        type: "p",
        text: "A [Toastmasters](/klub/toastmasters-magyarorszag) klubokban strukturáltan gyakorolhatod a beszédet: rövid felszólalások, értékelés, és több budapesti klub angolul működik. Ez akkor jó, ha munkához, prezentációhoz kell a magabiztosság. Részletesen a [Nyilvános beszéd klubok Budapesten](/blog/nyilvanos-beszed-klubok-budapesten) posztunkban írtunk róluk.",
      },
      { type: "h2", text: "Tippek, ha még bizonytalan az angolod" },
      {
        type: "list",
        items: [
          "Kezdd egy kisebb, témás alkalommal, például a könyvklubbal, mert ott előre tudsz készülni",
          "Készíts két-három bemutatkozó mondatot, és kérdezz sokat: a kérdés a legkönnyebb módja, hogy beszélgetésben maradj",
          "A legtöbb résztvevő maga sem anyanyelvi, senki nem a hibáidat figyeli",
          "Ha célzottan gyakorolnál egy emberrel, keress tandempartnert: erről a [Hogyan működik a nyelvcsere Budapesten?](/blog/hogyan-mukodik-a-nyelvcsere-budapesten) posztunkban írtunk",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Van ingyenes angol speaking club Budapesten?",
            a: "Igen. A szerdai Budapest Ex-Pat & English Language Meetup, a szombati International Socializing in Budapest és az International Meeting Point Budapest ingyenes, csak a fogyasztásodat fizeted.",
          },
          {
            q: "Milyen szinten érdemes elmenni?",
            a: "Alapfok fölött már érdemes. Kezdőként a kisebb, témás alkalmak (könyvklub, filozófiai kör) könnyebbek, mint egy nagy, zajos ismerkedős est.",
          },
          {
            q: "Mi a különbség a speaking club és a Toastmasters között?",
            a: "A speaking club kötetlen beszélgetés, a Toastmasters strukturált beszédgyakorlás értékeléssel. Az előbbi a folyékonysághoz, az utóbbi a nyilvános beszédhez jobb.",
          },
        ],
      },
    ],
  },
  {
    slug: "budapesti-kozossegek-2026-szamokban",
    title: "Budapesti közösségek 2026 számokban: mit mutat 95 klub adata?",
    metaTitle: "Budapesti közösségek 2026 számokban: 95 klub adatai",
    description:
      "Melyik a legnépszerűbb klubtípus Budapesten, hány közösség működik angolul, melyik kerületben van a legtöbb, és melyik nap a legsűrűbb? Éves összesítő a listánk 95 klubja alapján.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    body: [
      {
        type: "p",
        text: "Az év végén megszámoltuk, mi van a listánkon. 2026 decemberében 95 budapesti klubot és közösséget tartunk nyilván 20 kategóriában, mindegyiket kézzel gyűjtve és a klub saját oldala alapján. Az alábbi számok erre a 95 klubra vonatkoznak, nem Budapest összes közösségére, de jól mutatják, merre érdemes elindulni, ha új embereket ismernél meg.",
      },
      { type: "h2", text: "A legnépszerűbb klubtípusok" },
      {
        type: "p",
        text: "Toronymagasan a sport vezet: minden negyedik klub a listán futó-, kerékpáros-, labdajáték- vagy más sportközösség. Utána a [nyelvcsere és networking](/klubok/nyelvcsere-networking) estek és a [könyvklubok](/klubok/konyvklub) jönnek, holtversenyben.",
      },
      {
        type: "table",
        headers: ["Kategória", "Klubok száma", "Arány"],
        rows: [
          ["Sport", "23", "24%"],
          ["Nyelvcsere / Networking", "9", "9%"],
          ["Könyvklub", "9", "9%"],
          ["Tánc", "6", "6%"],
          ["Meditáció / Spiritualitás", "6", "6%"],
          ["Startup / Tech", "6", "6%"],
          ["Túra / Természetjárás", "5", "5%"],
          ["Társasjáték", "5", "5%"],
          ["Többi 12 kategória", "26", "27%"],
        ],
      },
      { type: "h2", text: "Minden harmadik-negyedik klub angolul működik" },
      {
        type: "p",
        text: "28 klub (29%) leírása szerint angol nyelvű vagy nemzetközi közösség. Ez jó hír azoknak, akik nemrég költöztek Budapestre, és azoknak is, akik élőben gyakorolnák az angolt. Az angol nyelvű klubok főleg a társasjáték, a könyvklub, az írás és az ismerkedős estek között vannak. A klubok oldalán mostantól egy kattintással kiszűrheted őket az „Angol nyelvű” címkével.",
      },
      {
        type: "list",
        items: [
          "28 klub angol nyelvű vagy nemzetközi",
          "22 klub leírása kifejezetten kezdőbarátnak mondja magát",
          "7 klub kifejezetten nőknek szól",
        ],
      },
      { type: "h2", text: "A VIII. és a XI. kerület a legsűrűbb" },
      {
        type: "p",
        text: "A klubok fele (50) nem köthető egy kerülethez: változó helyszínen, a Margitszigeten vagy a budai hegyekben találkoznak. A fix helyszínű 45 klub közül a legtöbb a VIII. és a XI. kerületben van (7-7), utána a VI. (6) és a XIII. (5) következik. Kerületenkénti bontásban a [közösségek kerületenként](/blog/kozossegek-keruletenkent-budapesten) posztban nézheted meg őket.",
      },
      {
        type: "table",
        headers: ["Kerület", "Klubok száma"],
        rows: [
          ["VIII. kerület", "7"],
          ["XI. kerület", "7"],
          ["VI. kerület", "6"],
          ["XIII. kerület", "5"],
          ["VII. kerület", "4"],
          ["I. kerület", "4"],
          ["III. kerület", "4"],
          ["Változó helyszín", "50"],
        ],
      },
      { type: "h2", text: "A kedd a legsűrűbb nap, a péntek a legüresebb" },
      {
        type: "p",
        text: "18 klubnak van olyan rendszeres heti alkalma, amelynek az időpontját ellenőriztük. Ezek összesen heti 23 alkalmat jelentenek. Kedden van a legtöbb (6), csütörtökön 5, hétfőn és szerdán 4-4. Pénteken egyetlen rendszeres alkalom sincs a listánkon: a péntek este úgy tűnik, a baráti társaságoké. Hogy a következő hét napban pontosan mi lesz, az [Ezen a héten](/ezen-a-heten) oldalon látod.",
      },
      {
        type: "table",
        headers: ["Nap", "Rendszeres heti alkalmak"],
        rows: [
          ["Hétfő", "4"],
          ["Kedd", "6"],
          ["Szerda", "4"],
          ["Csütörtök", "5"],
          ["Péntek", "0"],
          ["Szombat", "2"],
          ["Vasárnap", "2"],
        ],
      },
      { type: "h2", text: "Hol vannak fent a klubok?" },
      {
        type: "p",
        text: "80 klubnak van saját weboldala vagy Meetup-, Facebook- illetve Linktree-oldala, 31-nek Instagramja. A legtöbb klub tehát még mindig weboldalon vagy eseményoldalon hirdeti az alkalmait, nem csak közösségi médiában, ami a csatlakozni vágyóknak jó hír: időpontot ott könnyebb találni.",
      },
      { type: "h2", text: "Hogyan készült az összesítő?" },
      {
        type: "p",
        text: "A számok a listánk 2026. december 15-i állapotából készültek. A címkéket (angol nyelvű, kezdőbarát, nőknek) csak akkor adtuk meg, ha a klub saját leírása ezt kimondja, ezért a valós szám ennél magasabb is lehet. Ha szervezőként hiányzó vagy pontatlan adatot látsz, a klub adatlapján az „Ez a te klubod?” résznél írhatsz nekünk. Az adatokat szabadon idézheted, a forrásra hivatkozva.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hány közösségi klub van Budapesten?",
            a: "Pontos szám nincs, mert sok közösség csak Facebook-csoportként vagy Meetupon működik. A mi kézzel gyűjtött listánkon 2026 decemberében 95 nyitott klub szerepel 20 kategóriában.",
          },
          {
            q: "Melyik a legnépszerűbb klubtípus Budapesten?",
            a: "A listánkon a sport: 23 klub, vagyis minden negyedik. Utána a nyelvcsere és networking estek, valamint a könyvklubok jönnek 9-9 klubbal.",
          },
          {
            q: "Melyik napon van a legtöbb közösségi program?",
            a: "Kedden, heti 6 rendszeres alkalommal. Pénteken nincs rendszeres alkalom a listánkon.",
          },
        ],
      },
    ],
  },
  {
    slug: "tanchaz-kezdoknek-budapesten",
    title: "Táncház kezdőknek Budapesten: hova menj először, és mire számíts?",
    metaTitle: "Táncház kezdőknek Budapesten: hova menj először?",
    description:
      "Sosem voltál táncházban? Elmondjuk, hogyan zajlik egy este, mit vegyél fel, kell-e párral menni, és melyik budapesti táncházban van külön kezdő tánctanítás.",
    kind: "guide",
    category: "Tánc",
    author: DEFAULT_AUTHOR,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "A táncház az egyik legbarátságosabb közösségi program Budapesten, mégis sokan azért nem mennek el, mert azt hiszik, tudni kell hozzá táncolni. Nem kell. A jó táncházakban minden este tánctanítással kezdődik, a kezdőket külön csoportban tanítják, és a tanítás alatt folyamatosan cserélődnek a párok, így egyedül is nyugodtan mehetsz.",
      },
      {
        type: "p",
        text: "A magyar táncházmódszert 2011-ben az UNESCO a szellemi kulturális örökség megőrzésének jó gyakorlatai közé vette fel. A lényege, hogy a népzenét és a néptáncot nem színpadról nézed, hanem élőzenére, közösségben tanulod meg.",
      },
      { type: "h2", text: "Hogyan zajlik egy táncházas este?" },
      {
        type: "list",
        items: [
          "Tánctanítás: az este elején egy táncoktató pár lépésről lépésre tanít egy tájegység táncaiból. Ugyanazt a táncot általában néhány hétig tanulják, így ha többször mész, érezhetően fejlődsz.",
          "Énektanítás: sok helyen a tánc után népdalokat is tanítanak, ez a legkönnyebb része az estének.",
          "Mulatság: utána élőzenére szabad tánc van, ilyenkor már bárkit felkérhetsz, és téged is felkérhetnek. Ha elfáradtál, nyugodtan ülj le és nézd.",
        ],
      },
      { type: "h2", text: "Két budapesti táncház, ahol külön tanítják a kezdőket" },
      {
        type: "clublist",
        items: [
          {
            name: "Fonó szerdai táncház",
            note: "A Fonó Budai Zeneházban (Sztregova utca 3.) szerdánként 19 órától van táncház élőzenével, külön kezdő és haladó tánctanítással és énektanítással. A tanítás alatt folyamatos a párcsere, ezért egyedül is érdemes eljönni. Egy-egy tájegység táncait több héten át tanulják, a belépő jegyes.",
            href: "/klub/fono-szerda-tanchaz",
          },
          {
            name: "Hagyományok Háza beavató táncház",
            note: "A Hagyományok Házában (Corvin tér 8.) szombat esténként tartják, kifejezetten teljesen kezdőknek és újrakezdőknek. 19 órától tánctanítás, utána énektanítás, majd élőzenés mulatság. Decemberben szünetelt, 2027. január 23-án indul újra.",
            href: "/klub/hagyomanyok-haza-tanchaz",
          },
        ],
      },
      { type: "h2", text: "Mit vegyél fel, és mit vigyél?" },
      {
        type: "list",
        items: [
          "Kényelmes, réteges ruhát: a tánc tényleg megizzaszt, a terem pedig gyorsan felmelegszik.",
          "Stabil, zárt cipőt, amiben tudsz forogni. A csúszós talpú cipő jobb, mint a gumitalpú, mert az megfogja a parkettát.",
          "Vizet, és egy póló cserét, ha sokáig maradnál.",
        ],
      },
      { type: "h2", text: "Ha egyedül nem mennél" },
      {
        type: "p",
        text: "Az első alkalom a legnehezebb. Ha szívesebben mennél valakivel, a [Társat keresek](/tarsat-keresek) oldalon összekötünk valakivel, aki szintén táncházba menne. A többi táncos közösséget, a swingtől a tangóig, a [táncos közösségekről szóló posztban](/blog/tancos-kozossegek-budapesten) találod.",
      },
      {
        type: "citation",
        text: "UNESCO: a táncházmódszer a szellemi kulturális örökség jó gyakorlatai között",
        href: "https://ich.unesco.org/en/BSP/tanchaz-method-a-hungarian-model-for-the-transmission-of-intangible-cultural-heritage-00515",
      },
      {
        type: "faq",
        items: [
          {
            q: "Kell tudnom táncolni, ha táncházba megyek?",
            a: "Nem. A Fonó szerdai táncházában és a Hagyományok Háza beavató táncházában is külön tanítják a kezdőket, az este elején, lépésről lépésre.",
          },
          {
            q: "Mehetek táncházba pár nélkül?",
            a: "Igen. A tánctanítás alatt folyamatosan cserélődnek a párok, így mindenki táncol mindenkivel. A legtöbben egyedül vagy barátokkal jönnek, nem párral.",
          },
          {
            q: "Melyik budapesti táncház a legjobb kezdőknek?",
            a: "A Hagyományok Háza szombati beavató táncháza kifejezetten kezdőknek szól. A Fonó szerdai táncházában kezdő és haladó csoport is van, ezért ott később is tovább tudsz lépni.",
          },
        ],
      },
    ],
  },
  {
    slug: "hol-gyakorolhatnak-magyarul-a-kulfoldiek-budapesten",
    title: "Hol gyakorolhatnak magyarul a külföldiek Budapesten?",
    metaTitle: "Magyar nyelvgyakorlás külföldieknek Budapesten",
    description:
      "Külföldi barátod, párod vagy kollégád tanul magyarul? Ezek a budapesti közösségek segítenek élőben gyakorolni: magyar nyelvklub, nyelvcsere-estek és nemzetközi programok.",
    kind: "guide",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "Aki magyarul tanul, általában nem a nyelvtannal küzd a legtöbbet, hanem azzal, hogy nincs kivel beszélnie. Budapesten sokan azonnal angolra váltanak, ha meghallják az akcentust. Ezért aranyat érnek azok a közösségek, ahol kifejezetten az a cél, hogy magyarul szólalj meg. Ha van külföldi barátod, párod vagy kollégád, küldd el neki ezt a listát, vagy menjetek el együtt.",
      },
      { type: "h2", text: "Magyar nyelvklub" },
      {
        type: "clublist",
        items: [
          {
            name: "Kerek Perec Magyar Klub",
            note: "Nyelvtanárok alapították külföldieknek, akik játékosan, társaságban gyakorolnák a magyart. Kezdőtől haladóig mindenki jöhet, a beszélgetős esteken túl közös programok is vannak, például túra vagy piknik a Margitszigeten. Az alkalmakat a Meetupon hirdetik, a részvételért kis hozzájárulást kérnek. Magyarként is jó hely, ha szívesen segítenél valakinek.",
            href: "/klub/kerek-perec-hungarian-club",
          },
        ],
      },
      { type: "h2", text: "Nyelvcsere-estek, ahol magyarok is vannak" },
      {
        type: "p",
        text: "A nemzetközi ismerkedős estekre sok magyar is jár, aki angolt vagy más nyelvet gyakorolna. Ez jó alkalom cserére: fél órát angolul, fél órát magyarul. Érdemes az elején kimondani, hogy magyarul is szívesen beszélgetnél.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "International Meeting Point Budapest",
            note: "Ismerkedős est külföldieknek és helyieknek, akik új embereket ismernének meg, vagy angolt, franciát és más nyelveket gyakorolnának. Jellemzően szombat este van a Hunyadi János úton, a részvétel ingyenes.",
            href: "/klub/international-meeting-point-budapest",
          },
          {
            name: "Budapest Ex-Pat & English Language Meetup",
            note: "Szerdánként 19 órától a VI. kerületi Beer People sörözőben (Lázár utca 7.). Expatok és angolt gyakorló helyiek járnak ide, alkalmanként 10-20 fő, így könnyű magyar beszélgetőtársat is találni.",
            href: "/klub/budapest-expat-english-language-meetup",
          },
          {
            name: "International Socializing in Budapest",
            note: "Szombatonként 20 órától a Kovász Kultúrbárban (Krúdy utca 8.), helyieknek, expatoknak és utazóknak. Nagy, pörgős est, a közönség jellemzően húszas-harmincas.",
            href: "/klub/international-socializing-budapest",
          },
        ],
      },
      { type: "h2", text: "Tippek, hogy tényleg magyarul beszélgess" },
      {
        type: "list",
        items: [
          "Kérd meg a beszélgetőtársad, hogy ne váltson angolra, akkor sem, ha elakadsz.",
          "Válassz olyan programot, ahol van közös tevékenység (túra, társasjáték, táncház), mert ott rövid, egyszerű mondatokkal is részt tudsz venni.",
          "Járj ugyanoda rendszeresen: ugyanazokkal az emberekkel sokkal bátrabban beszélsz.",
        ],
      },
      {
        type: "p",
        text: "Nyelvcseréről általában a [nyelvcsere Budapesten oldalon](/klubok/nyelvcsere-networking) és a [hogyan működik a nyelvcsere](/blog/hogyan-mukodik-a-nyelvcsere-budapesten) posztban olvashatsz többet.",
      },
      {
        type: "citation",
        text: "Kerek Perec Magyar Klub a Meetupon",
        href: "https://www.meetup.com/kerek-perec-magyar-klub/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Van magyar nyelvklub külföldieknek Budapesten?",
            a: "Igen, a Kerek Perec Magyar Klub kifejezetten külföldieknek szól, nyelvtanárok alapították, és kezdőtől haladóig mindenki jöhet. Az alkalmakat a Meetupon hirdetik.",
          },
          {
            q: "Hol találok magyar nyelvcsere-partnert?",
            a: "A nemzetközi ismerkedős estéken, például az International Meeting Pointon vagy a szerdai Ex-Pat & English Language Meetupon sok magyar van, aki angolt gyakorolna, és szívesen beszélget cserébe magyarul.",
          },
        ],
      },
    ],
  },
  {
    slug: "beszelgetos-klubok-budapesten-small-talk-nelkul",
    title: "Beszélgetős klubok Budapesten: ahol small talk helyett tényleg beszélgetnek",
    metaTitle: "Beszélgetős klubok Budapesten: small talk nélkül",
    description:
      "Unod a „mivel foglalkozol?” kérdéseket? Filozófiai kör, small talk nélküli beszélgetős délutánok és telefonmentes közösség Budapesten, időponttal és helyszínnel.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "Sokan azért nem szeretnek ismerkedős estekre járni, mert ott ugyanaz a három kérdés megy körbe: honnan jöttél, mit dolgozol, mióta vagy Budapesten. Vannak viszont közösségek, ahol a beszélgetés maga a program: egy témával, egy kérdéssel vagy egyszerűen azzal a szabállyal, hogy a telefon a zsebben marad. Ezeket gyűjtöttük össze.",
      },
      {
        type: "p",
        text: "Egy barátsághoz idő kell: a Kansasi Egyetem kutatása szerint nagyjából 50 óra közös idő után lesz valakiből laza barát, és körülbelül 200 óra után közeli barát. Egy rendszeres beszélgetős kör pont ezt az időt adja meg, úgy, hogy közben érdekes is.",
      },
      { type: "h2", text: "Beszélgetős közösségek Budapesten" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Philosophy Group",
            note: "Angol nyelvű filozófiai beszélgetőkör csütörtök esténként 18 órától, legfeljebb kétórás alkalmakkal, jellemzően a Művház Kávézóban (Bartók Béla út). Minden alkalomnak van egy témája, előzetes filozófiai tudás nem kell. A részvétel alkalmanként 1000 forint.",
            href: "/klub/budapest-philosophy-group",
          },
          {
            name: "Curiosity Connection Club",
            note: "Angol nyelvű közösség, amely hétvégente játékos, kötetlen programokat szervez, például small talk nélküli beszélgetős délutánokat. Helyiek, expatok és újonnan érkezők egyaránt járnak, a részvételhez jegyet kell foglalni.",
            href: "/klub/curiosity-connection-club",
          },
          {
            name: "Unplugged Club Budapest",
            note: "Offline közösség helyieknek és expatoknak, ahol a telefon a zsebben marad. Hetente több program van: filmklub beszélgetéssel, olvasós estek, túrák és közös co-work reggelik. Egyes alkalmak ingyenesek, másoknál kis részvételi díj van, a jelentkezés a Meetupon megy.",
            href: "/klub/unplugged-club-budapest",
          },
          {
            name: "Szimpozion Klub",
            note: "2002 óta működő LMBTQ+ társasági klub a bárok alternatívájaként, minden második szombaton 19:30-tól, zenével, beszélgetéssel, filmvetítéssel és társasjátékkal. Bárkit szívesen látnak, belépő nincs, adományt kérnek.",
            href: "/klub/szimpozion-klub",
          },
        ],
      },
      { type: "h2", text: "Ha magyarul beszélgetnél" },
      {
        type: "p",
        text: "A fenti körök többsége angol nyelvű. Magyarul a könyvklubok a legjobb beszélgetős közösségek, mert ott mindig van egy közös téma. A [könyvklubok Budapesten](/klubok/konyvklub) oldalon könyvtári, csendes olvasós és kortárs irodalmi klubokat is találsz.",
      },
      {
        type: "citation",
        text: "University of Kansas: hány óra közös idő kell ahhoz, hogy valakiből barát legyen",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      {
        type: "faq",
        items: [
          {
            q: "Van filozófiai beszélgetőkör Budapesten?",
            a: "Igen, a Budapest Philosophy Group csütörtök esténként 18 órától tart angol nyelvű, témás beszélgetéseket, jellemzően a Művház Kávézóban. Előzetes tudás nem kell.",
          },
          {
            q: "Hol lehet small talk nélkül ismerkedni Budapesten?",
            a: "A Curiosity Connection Club hétvégi beszélgetős délutánjain és az Unplugged Club telefonmentes programjain. Mindkettő angol nyelvű, és új embereknek is nyitott.",
          },
        ],
      },
    ],
  },
  {
    slug: "valentin-nap-egyedul-budapesten-kozossegi-programok",
    title: "Valentin-nap egyedül Budapesten: közösségi programok randi nélkül",
    metaTitle: "Valentin-nap egyedül Budapesten: programok randi nélkül",
    description:
      "Nincs párod Valentin-napra, vagy egyszerűen nem randiznál? Heti közösségi programok Budapesten, ahová egyedül vagy barátokkal is mehetsz: swing, táncház, társasjáték, meditáció.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "Február közepén minden a párokról szól, és ha egyedül vagy, könnyű úgy érezni, hogy kimaradsz valamiből. Pedig Valentin-nap hete ugyanolyan hét, mint a többi: a budapesti közösségek ugyanúgy tartják a heti alkalmaikat, és ezekre egyedül is nyugodtan mehetsz. Ez a lista nem randiprogramokról szól, hanem olyan estékről, ahol társaságban leszel, akár ismersz ott valakit, akár nem.",
      },
      { type: "h2", text: "Táncos esték, ahová pár nélkül is mehetsz" },
      {
        type: "clublist",
        items: [
          {
            name: "Pepita swing táncest",
            note: "A Pepita Tánc Egyesület minden hétfőn 19:30 és 22:30 között tart swing táncestet, lindy hoppal, balboával és solo jazz-zel. Egyes estek lassabb, kezdőbarát bulik. A swingben a partnercsere természetes, senki nem pároktól várja, hogy együtt érkezzenek.",
            href: "/klub/pepitaklub-swing-party",
          },
          {
            name: "Fonó szerdai táncház",
            note: "Szerdánként 19 órától élőzenés táncház a Fonóban, külön kezdő tánctanítással. A tanítás alatt folyamatos a párcsere, így egyedül is könnyű bekapcsolódni. A belépő jegyes.",
            href: "/klub/fono-szerda-tanchaz",
          },
        ],
      },
      { type: "h2", text: "Ha inkább beszélgetnél vagy játszanál" },
      {
        type: "clublist",
        items: [
          {
            name: "Casual Board Games & Beers",
            note: "Kedden 17 órától laza, angol nyelvű társasjáték-est a Beer People sörözőben a Lázár utcában, fix kezdés nélkül: akkor érkezel, amikor tudsz. A játék jó ürügy, hogy beszélgetés nélkül is legyen közös téma.",
            href: "/klub/casual-board-games-and-beers",
          },
          {
            name: "International Socializing in Budapest",
            note: "Szombatonként 20 órától angol nyelvű ismerkedős est a Kovász Kultúrbárban (Krúdy utca 8.), helyieknek, expatoknak és utazóknak. Nagy, pörgős társaság, ahol mindenki azért jön, hogy új embereket ismerjen meg.",
            href: "/klub/international-socializing-budapest",
          },
        ],
      },
      { type: "h2", text: "Ha csendesebb estére vágysz" },
      {
        type: "clublist",
        items: [
          {
            name: "Okūma csendes meditáció",
            note: "Vasárnap esténként 19 órától az Okūma teaházban (Vörösmarty utca 19.): teaszertartás, 30 perc csendes ülés, utána kötetlen beszélgetés tea mellett. Tapasztalat nem kell, javasolt adomány 1500 Ft, a nyelv főleg angol.",
            href: "/klub/okuma-csendes-meditacio",
          },
          {
            name: "Heti Betevő",
            note: "Vasárnaponként meleg ételt főznek és osztanak rászorulóknak a VII. kerületi Kisüzemben, ahová alkalmanként is beállhatsz önkéntesnek. Ha a nap arról szólna, hogy adj valamit, ez jó választás.",
            href: "/klub/heti-betevo",
          },
        ],
      },
      { type: "h2", text: "Ha mégis ismerkednél" },
      {
        type: "p",
        text: "Ha szívesen megismernél valakit, de nem appon keresztül, a [partnerkeresésről szóló posztban](/blog/egyedul-vagy-es-partnert-keresel-igy-ismerkedj-budapesten) összegyűjtöttük, melyik közösségi forma illik ehhez a legjobban. Ha pedig egyszerűen nem akarsz egyedül elmenni sehova, a [Társat keresek](/tarsat-keresek) oldalon összekötünk valakivel, aki ugyanarra a programra menne. A következő hét összes alkalmát az [Ezen a héten](/ezen-a-heten) oldalon látod.",
      },
      {
        type: "citation",
        text: "Pepita Tánc Egyesület: swing táncestek",
        href: "https://pepitaklub.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mit csináljak Valentin-napon egyedül Budapesten?",
            a: "Menj el egy heti közösségi programra: hétfőn swing táncestre a Pepitához, szerdán táncházba a Fonóba, kedden társasjáték-estre vagy szombaton ismerkedős estre. Mindegyikre egyedül is lehet menni.",
          },
          {
            q: "Vannak Valentin-napi programok szingliknek Budapesten?",
            a: "Vannak jegyes szingli estek is, de ha nem randira vágysz, a rendszeres közösségi programok jobb választás: ott a társaság a lényeg, nem a párkeresés, így kevesebb a nyomás.",
          },
        ],
      },
    ],
  },
  {
    slug: "boulder-termek-budapesten-kezdoknek",
    title: "Bouldertermek Budapesten kezdőknek: hol kezdj el mászni?",
    metaTitle: "Bouldertermek Budapesten kezdőknek",
    description:
      "Melyik budapesti boulderteremben kezdj? Öt mászóterem kezdő kurzussal, bevezetéssel vagy közösségi estekkel, címmel és kerülettel, a termek saját oldalai alapján.",
    kind: "listicle",
    category: "Sport",
    author: DEFAULT_AUTHOR,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "A boulder a mászás legegyszerűbb formája: alacsony falakon, kötél nélkül mászol, alattad vastag szivacs van. Nem kell hozzá társ, felszerelés vagy előzetes tapasztalat, ezért jó sport annak is, aki egyedül kezdene valamit. A termekben ráadásul hamar szóba elegyedsz másokkal, mert ugyanazon az úton próbálkoztok.",
      },
      {
        type: "p",
        text: "Az alábbi termeket a saját honlapjuk alapján gyűjtöttük össze (állapot: 2027. január). Árakat szándékosan nem írunk, mert gyakran változnak: indulás előtt nézd meg a terem oldalán. Ha a szabadtéri sziklák érdekelnek, arról a [kültéri boulderről szóló posztban](/blog/van-outdoor-boulder-lehetoseg-budapesten) írtunk.",
      },
      { type: "h2", text: "Öt budapesti mászóterem, ahol kezdőként is elindulhatsz" },
      {
        type: "clublist",
        items: [
          {
            name: "Flow Boulder (XI. és XIII. kerület)",
            note: "Két terem: az Újbuda Centerben (Hengermalom út 19-21.) és a Váci út 95.-ben. Kezdő kurzusuk korábbi mászótapasztalattól függetlenül indul, és a honlapjuk szerint arra is jó, hogy hasonló érdeklődésű emberekkel ismerkedj meg. Hetente sok új boulderút kerül fel.",
            href: "https://www.flowboulder.hu/hu/kurzusaink",
          },
          {
            name: "Boulder Academy Budapest (IX. kerület)",
            note: "A Lurdy Ház első emeletén (Könyves Kálmán körút 12-14.), több mint 200 úttal. Közösségi programjaik is vannak: Color Night mászással, zenével és színes fényekkel, JAM események és lépéstechnika workshop kezdőknek és haladóknak. Kezdőként magánedzésen is kérhetsz bevezetést.",
            href: "https://www.boulderacademy.hu/programok",
          },
          {
            name: "Monkey Boulder (III. kerület)",
            note: "Óbudán, a Szentendrei út 89-95. alatt, több mint 100 úttal kezdőknek és haladóknak. Mászócipőt bérelhetsz, és felnőtt edzéseket is tartanak. Versenyeket is szerveznek.",
            href: "https://monkeyboulder.hu/arak/",
          },
          {
            name: "Big Wall (IV. kerület)",
            note: "Újpesten, a Károlyi István utca 10. alatt, főleg kötelesmászásra, de boulderfal is van. A honlapjuk szerint teljesen kezdőként is jöhetsz: van kezdő tanfolyam és oktatós próbaalkalom, a cipő és a beülő a recepción bérelhető, automata biztosítóval pedig egyedül is mászhatsz. Szerdánként felnőtt edzés van.",
            href: "http://bw2.bigwall.hu/",
          },
          {
            name: "MAG47 (X. kerület)",
            note: "A Kada utca 144. alatt, 17 méteres csarnokkal, kötelesmászásra, boulderre és speedre. Érkezéskor felmérik a szintedet, és ha kell, rövid biztonsági bevezetést tartanak. Egész napos alapozó tanfolyamuk is van azoknak, akik most ismerkednek a mászással.",
            href: "https://mag47.hu/",
          },
        ],
      },
      { type: "h2", text: "Mire figyelj az első alkalommal?" },
      {
        type: "list",
        items: [
          "Kérdezd meg a recepción, melyik színű vagy jelölésű utak a kezdőknek valók.",
          "Ugorj le helyesen: hajlított térddel érkezz, és gurulj hátra, ne kézzel támaszkodj.",
          "Ne mássz órákig az első nap: az alkar hamar elfárad, egy óra bőven elég kezdésnek.",
          "Ha egyedül mennél, a kezdő kurzus vagy egy közösségi est a legjobb belépő, mert ott eleve mindenki új.",
        ],
      },
      {
        type: "p",
        text: "Ha mászótársat keresel, a [Társat keresek](/tarsat-keresek) oldalon összekötünk valakivel, aki szintén sportolna. További kezdőbarát sportokat az [egyedül is látogatható sportokról szóló posztban](/blog/egyedul-is-latogathato-sportok-budapesten) találsz.",
      },
      {
        type: "citation",
        text: "Flow Boulder: kurzusok kezdőknek",
        href: "https://www.flowboulder.hu/hu/kurzusaink",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hol kezdjek el boulderezni Budapesten?",
            a: "A legegyszerűbb egy kezdő kurzussal vagy bevezetéssel indulni. A Flow Boulderben tapasztalat nélkül indul kezdő kurzus, a MAG47-ben és a Big Wallban bevezetés és kezdő tanfolyam is van.",
          },
          {
            q: "Kell saját felszerelés a boulderhez?",
            a: "Nem. A boulderhez csak mászócipő kell, ezt több teremben, például a Monkey Boulderben és a Big Wallban is bérelhetsz.",
          },
          {
            q: "Mehetek egyedül boulderezni?",
            a: "Igen, a boulderhez nem kell társ, mert kötél nélkül, alacsony falon mászol. A Big Wallban automata biztosítóval kötéllel is mászhatsz egyedül.",
          },
        ],
      },
    ],
  },
];
export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
