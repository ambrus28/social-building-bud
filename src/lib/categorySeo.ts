export type CategorySeo = {
  /** Oldal H1-e: arra a kifejezésre írva, amit tényleg keresnek. */
  h1: string;
  /** Meta title (a template hozzáteszi a márkanevet). */
  title: string;
  /** Meta description. */
  description: string;
  /** Bevezető bekezdések a lista fölé. */
  intro: string[];
  /** Kategóriára szabott GYIK, az általános kérdések elé kerül. */
  faq?: { q: string; a: string }[];
};

const SEO: Record<string, CategorySeo> = {
  Sport: {
    h1: "Sportközösségek és sportklubok Budapesten",
    title: "Sportklubok Budapesten: futóklubok és hobbicsapatok listája",
    description:
      "Budapesti sportklubok listája: futóklubok, hobbi foci, kerékpár, pickleball és tenisz. Kezdőket is fogadó közösségek időpontokkal és linkekkel, regisztráció nélkül.",
    intro: [
      "Budapesten a sportközösségek nagy része nem egyesület, hanem baráti társaság, ami hetente egyszer ugyanott találkozik. Pont ezért nehéz rájuk találni: nincs honlapjuk, csak egy Instagram-oldaluk, és jellemzően nem hirdetik magukat sehol.",
      "Az itt szereplő csapatok mind valódi, aktív közösségek, és a többségük nyitott arra, hogy egyedül állj be. Ha még sosem csináltad, a futóklubok és a szabadtéri kosárlabda a legkönnyebb belépő, mert ott senki nem várja el, hogy előre bejelentkezz. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Nyelvcsere / Networking": {
    h1: "Nyelvcsere és networking közösségek Budapesten",
    title: "Nyelvcsere Budapesten: language exchange estek hetente",
    description:
      "Hol gyakorolhatsz nyelvet Budapesten? Heti nyelvcsere- és ismerkedős estek, magyar nyelvklub külföldieknek, időpontokkal, helyszínekkel és linkekkel.",
    intro: [
      "A nyelvcsere alkalmak azért működnek jól első közösségként, mert ott mindenki azzal a szándékkal érkezik, hogy ismeretlenekkel beszélgessen. Nem kell csoportba beépülni, mert a formátum maga oldja fel a helyzetet.",
      "Hetente két biztos alkalom van: szerdán 19 órától a VI. kerületi Beer Peopleben, szombaton 20 órától a VIII. kerületi Kovász Kultúrbárban, mindkettő angol nyelvű ismerkedős est. Ha magyart tanulsz, a Kerek Perec Magyar Klub nyelvtanárok vezetésével gyakoroltat. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
    faq: [
      {
        q: "Hol van nyelvcsere Budapesten ezen a héten?",
        a: "Szerdán 19 órától a Budapest Ex-Pat & English Language Meetup a Beer Peopleben (VI. kerület, Lázár utca 7.), szombaton 20 órától az International Socializing in Budapest a Kovász Kultúrbárban (VIII. kerület, Krúdy utca 8.). Mindkettőre a Meetupon lehet jelentkezni.",
      },
      {
        q: "Hogyan működik egy nyelvcsere-est?",
        a: "Megérkezel, kérsz egy italt, és leülsz vagy beállsz egy csoporthoz. A budapesti estek többsége angol nyelvű, kötetlen ismerkedés, külön nyelvasztalok nélkül. Ha célzottan gyakorolnál, keress egy tandempartnert: erről a Hogyan működik a nyelvcsere Budapesten? posztunkban írtunk.",
      },
    ],
  },
  "Túra / Természetjárás": {
    h1: "Túracsoportok és túraklubok Budapesten",
    title: "Túracsoportok és túraklubok Budapesten: közös túrák kezdőknek",
    description:
      "Budapesti túracsoportok és túraklubok: ingyenes és vezetett közös túrák a Budai-hegységben, a Pilisben és a Börzsönyben, esti séták és nordic walking, minden szinten.",
    intro: [
      "A túrázás az egyik legkönnyebb módja annak, hogy egyedül csatlakozz egy csoporthoz. Órákig tart, közben végig van min menni és miről beszélni, és senkinek nem tűnik fel, ha az első félórát csendben töltöd.",
      "Az itt szereplő közösségek Budapestről indulnak, jellemzően tömegközlekedéssel elérhető helyszínekre, és a többségük külön jelzi, ha egy túra kezdőknek is ajánlott. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Női közösség": {
    h1: "Női közösségek és klubok Budapesten",
    title: "Női közösségek Budapesten",
    description:
      "Közösségek nőknek Budapesten: közös séták, beszélgetős találkozók és programok. Ingyenes lista, ahol új barátságokat is köthetsz.",
    intro: [
      "A felnőttkori barátkozás nehezebb, mint bárki bevallaná, és a női közösségek pont erre a hiányra épültek: nem valamilyen tevékenység köré szerveződnek elsősorban, hanem a kapcsolódás köré.",
      "Az itt listázott csoportok különböző formátumokban működnek, a közös sétától a szervezett beszélgetős estekig. Ha bizonytalan vagy, a séták a legjobb kiindulópont, mert nincs bemutatkozókör, csak elindultok együtt. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  Társasjáték: {
    h1: "Társasjáték-klubok és játékestek Budapesten",
    title: "Társasjáték klub Budapesten: heti játékestek és board game klubok",
    description:
      "Hol lehet társasjátékozni Budapesten? Heti társasjáték-estek keddtől péntekig, magyarul és angolul, kezdőknek is, időpontokkal és helyszínekkel.",
    intro: [
      "Melyik este van társasjáték Budapesten? Kedden 17 órától a Beer People sörözőben (VI. kerület, Lázár utca, angolul), a Board Games in English hetente többször, jellemzően 18 órától, változó helyszíneken (az aktuális időpontot a Meetup-oldalukon találod, angolul), csütörtökön 18 és 23 óra között az Andúril klubban (XIII. kerület, Visegrádi utca, magyarul), és minden hónap utolsó péntekén 18 órától a Tia Game Cave-ben (IX. kerület, online jelentkezéssel).",
      "A társasjáték-esték azért kivételesen jó belépők, mert a játék adja a struktúrát: nem neked kell beszélgetést kezdeményezned, elég leülnöd egy asztalhoz. Egy kör alatt óhatatlanul megismersz három-négy embert.",
      "Az itt szereplő közösségek nagy része ingyenes vagy csak a helyszín fogyasztását kéri, és szinte mindenhol van, aki elmagyarázza a szabályokat. Saját játékot nem kell vinni. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  Könyvklub: {
    h1: "Könyvklubok és olvasókörök Budapesten",
    title: "Könyvklub Budapesten: 9 olvasókör magyarul és angolul",
    description:
      "Könyvklubok és olvasókörök Budapesten: könyvtári klubok, csendes olvasós estek és angol nyelvű könyvklubok, időponttal és helyszínnel. Havi alkalmak, kezdőknek is.",
    intro: [
      "A könyvklub abban különbözik a legtöbb közösségtől, hogy előre tudod, miről lesz szó. Ez sokaknak pont az a biztonsági háló, ami miatt egyáltalán el mernek menni először.",
      "Az itt listázott klubok jellemzően havonta egyszer találkoznak, és a következő könyvet előre kihirdetik. Ha lemaradtál az olvasással, attól még mehetsz: ezt a legtöbb helyen külön jelzik is. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Jóga / Wellness": {
    h1: "Jóga és wellness közösségek Budapesten",
    title: "Jóga és wellness közösségek Budapesten",
    description:
      "Szabadtéri jógaórák, légzőgyakorlatok és wellness-közösségek Budapesten, kezdőknek is. Ingyenes lista valódi közösségekről.",
    intro: [
      "A stúdiós jógaóra és a jógaközösség nem ugyanaz. Az elsőn kifizeted a bérletet és hazamész, a másodikon utána maradtok beszélgetni. Ez a lista az utóbbiakra fókuszál.",
      "Az itt szereplő közösségeknél nem kell előzetes tapasztalat, és a szabadtéri alkalmakon jellemzően saját matracon kívül semmit nem kell hozni. Több helyen alkoholmentes társasági programok is kapcsolódnak hozzá. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Meditáció / Spiritualitás": {
    h1: "Meditáció Budapesten: közös meditáció és csoportok kezdőknek",
    title: "Meditáció Budapesten: közös meditáció kezdőknek, heti időpontokkal",
    description:
      "Hol meditálhatsz Budapesten kezdőként? Vezetett meditáció minden este a VII. kerületben, zen gyakorlás Zuglóban, vasárnapi csendes ülés teaházban és havi közös meditáció, időpontokkal.",
    intro: [
      "Hol tudok meditálni Budapesten, ha még sosem csináltam? A Gyémánt Út Buddhista Központ vezetett meditációja a VII. kerületi Rózsák terén van: angolul csütörtökön 19 órakor, magyarul minden este 19 órakor. Az angol alkalmon rövid bevezető után 30-40 percig meditáltok együtt, az újonnan érkezőknek 18:30-tól rövid ismertetőt tartanak.",
      "Ezen az oldalon a jelenleg aktív, nyitott budapesti meditációs és önismereti közösségeket gyűjtöttük össze, azoknak, akik egy konkrét csoportot keresnek, nem elméleti háttéranyagot.",
      "A formátumok eltérőek, a rövid csoportos üléstől a természetben tartott egész napos programokig. Előzetes gyakorlat sehol nem feltétel. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
      "Heti áttekintés: a Kvan Um Zen Iskola hétfőn és csütörtökön 18 órától tart közös zen gyakorlást a XIV. kerületben, havonta nyílt nappal kezdőknek. Vasárnap este az Okūma teaházban teaszertartás után 30 percet ültök csendben, vezetés nélkül. A Brahma Kumaris minden hónap harmadik vasárnapján tart nyitott közös meditációt a XI. kerületben.",
    ],
    faq: [
      {
        q: "Hol meditálhatok Budapesten kezdőként?",
        a: "A Gyémánt Út Buddhista Központ vezetett meditációján a Rózsák terén (magyarul minden este, angolul csütörtökön 19 órakor), a Kvan Um Zen Iskola havi nyílt napján, vagy vasárnap este az Okūma teaházban. Egyikhez sem kell előzetes gyakorlat.",
      },
      {
        q: "Kell vallásosnak lennem, hogy elmenjek egy meditációs csoportba?",
        a: "Nem. Több csoport buddhista hagyományhoz kötődik, de a nyitott alkalmakon senkitől nem várják, hogy bárhová belépjen. Az Okūma vasárnapi csendes ülése kifejezetten nem tanítás, csak közös csend és beszélgetés.",
      },
      {
        q: "Van ingyenes közös meditáció Budapesten?",
        a: "A legtöbb nyitott alkalom ingyenes vagy adományalapú, az Okūmánál például 1500 forintos adományt javasolnak. A pontos feltételeket a csoport saját oldalán érdemes megnézni.",
      },
    ],
  },
  "Startup / Tech": {
    h1: "Startup és tech közösségek Budapesten",
    title: "Startup és tech közösségek Budapesten",
    description:
      "Startup meetupok, alapítói közösségek és AI-találkozók Budapesten. Ingyenes lista rendszeresen működő szakmai közösségekről.",
    intro: [
      "A budapesti startup és tech színtér kicsi annyira, hogy pár rendszeres eseményen keresztül gyakorlatilag az egészet meg lehet ismerni. A nehézség inkább az, hogy tudd, melyek ezek.",
      "Az itt szereplő közösségek havi vagy annál sűrűbb rendszerességgel találkoznak, és a legtöbbjük nyitott arra, hogy érdeklődőként is beülj, nem csak alapítóként vagy fejlesztőként. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  Tánc: {
    h1: "Táncos közösségek és social dance Budapesten",
    title: "Táncos közösségek Budapesten: táncház, swing, salsa, latin",
    description:
      "Hol táncolhatsz Budapesten partner nélkül is? Heti táncház a Fonóban, swing est hétfőnként, tangó milonga keddenként, salsa- és bachatabulik a Latinfón.",
    intro: [
      "A social dance formátum lényege, hogy nem párban kell érkezni: a helyszínen cserélgetitek a partnereket, és pont ez teszi közösséggé. Egyedül menni nemhogy furcsa, hanem a szokásos.",
      "A legtöbb esemény előtt van kezdő órakezdés, ahol az alaplépéseket megtanítják, tehát előzetes tudás nélkül is be lehet esni. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Networking / Digitális Nomád": {
    h1: "Digitális nomád és networking közösségek Budapesten",
    title: "Digitális nomád közösségek Budapesten",
    description:
      "Közösségek digitális nomádoknak és távmunkásoknak Budapesten: események, szállás, kapcsolatépítés. Ingyenes lista.",
    intro: [
      "Aki néhány hónapra érkezik Budapestre dolgozni, annak nincs ideje lassan beépülni valahová. Ezek a közösségek pont erre a helyzetre vannak kitalálva: gyors belépés, sűrű események.",
      "A gyakorlati rész is megvan bennük, a szállástól az álláslehetőségekig, tehát nem csak társaságot adnak, hanem a beköltözés első heteit is megkönnyítik. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "LMBTQ+ Közösség": {
    h1: "LMBTQ+ közösségek és programok Budapesten",
    title: "LMBTQ+ közösségek Budapesten",
    description:
      "LMBTQ+ közösségek és közös programok Budapesten, biztonságos és befogadó légkörben. Ingyenes lista.",
    intro: [
      "Az itt szereplő közösségek célja, hogy legyen olyan tér, ahol nem kell magyarázkodni, és ahol a közös program a lényeg, nem a bemutatkozás.",
      "A formátumok a közös túráktól a kötetlen összejövetelekig terjednek, és mindegyik nyitott új résztvevőkre. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Önkéntesség / Közösségi akció": {
    h1: "Önkéntes közösségek és közösségi akciók Budapesten",
    title: "Önkéntesség Budapesten: közösségek és egyszeri akciók",
    description:
      "Önkéntes kezdeményezések és jótékonysági akciók Budapesten, ahol egy alkalomra is be lehet állni. Ingyenes lista.",
    intro: [
      "Az önkéntesség kettős haszna, hogy közben csinálsz valami értelmeset, és közben ismersz meg embereket. Ez sokkal könnyebb helyzet, mint egy olyan esemény, ahol csak beszélgetni kell.",
      "Az itt listázott akciókhoz jellemzően egyetlen alkalomra is lehet csatlakozni, elköteleződés nélkül, és nem kell hozzá előzetes tapasztalat. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Szülők / Családok": {
    h1: "Közösségek szülőknek és családoknak Budapesten",
    title: "Szülői és családi közösségek Budapesten",
    description:
      "Közösségek kismamáknak, szülőknek és családoknak Budapesten, magyar és külföldi szülőknek egyaránt. Ingyenes lista.",
    intro: [
      "Kisgyerekkel a régi társasági élet nagy része eltűnik, és az újat nehéz felépíteni, mert minden a gyerek napirendjéhez igazodik. Ezek a közösségek ezzel a korláttal együtt vannak megtervezve.",
      "A találkozók jellemzően nappal vannak, gyerekkel együtt lehet menni, és több csoport kifejezetten a Budapestre költöző külföldi szülőket célozza. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Nyilvános beszéd": {
    h1: "Nyilvános beszéd klubok és retorika közösségek Budapesten",
    title: "Nyilvános beszéd klubok Budapesten",
    description:
      "Klubok, ahol a nyilvános beszéd és a prezentációs készség fejleszthető Budapesten, gyakorlati, támogató környezetben. Ingyenes lista.",
    intro: [
      "Ezek a klubok azért működnek, mert strukturáltak: minden alkalomnak fix menete van, előre tudod, mikor kerülsz sorra, és mindenki más is ugyanabban a cipőben jár.",
      "Vendégként szinte mindenhol be lehet ülni egy alkalomra anélkül, hogy beszélned kellene, és csak utána eldönteni, hogy csatlakozol. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
  "Katolikus Közösségek": {
    h1: "Katolikus közösségek Budapesten",
    title: "Katolikus közösségek Budapesten",
    description:
      "Imacsoportok, kórusok és hitmélyítő közösségek Budapesten és országszerte. Ingyenes lista.",
    intro: [
      "A plébániai közösségek nagy része nem hirdeti magát online, ezért kívülről szinte láthatatlanok, pedig sok helyen kifejezetten várják az újakat.",
      "Az itt szereplő gyűjtések a különböző formátumokat lefedik, az imacsoporttól a kóruson át a beszélgetős közösségekig. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  },
};

export function getCategorySeo(category: string, clubCount: number): CategorySeo {
  const known = SEO[category];
  if (known) return known;

  const plural = `${clubCount} ${clubCount === 1 ? "közösség" : "közösség"}`;
  return {
    h1: `${category} közösségek Budapesten`,
    title: `${category} közösségek Budapesten`,
    description: `${category} témájú budapesti közösségek listája. Ingyenes, regisztráció nélkül böngészhető.`,
    intro: [
      `Ebben a kategóriában jelenleg ${plural} szerepel a listán. Mindegyik aktív budapesti közösség, saját Instagram- vagy weboldallal.`,
      "A csatlakozáshoz nem kell rajtunk keresztül regisztrálni: kattints a klub saját linkjére, és vedd fel velük közvetlenül a kapcsolatot. A listát a Budapesti Közösségek állítja össze és frissíti kézzel.",
    ],
  };
}
