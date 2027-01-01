import type { BlogPost } from "./blog";

export const DEFAULT_AUTHOR_EN = "Budapesti Közösségek editorial team";

/**
 * English translations of the Hungarian posts in blog.ts. Same BlogBlock
 * shape (so BlogBody renders both without changes), English slugs, same
 * publishedAt/updatedAt as the Hungarian original since it's the same
 * content. Hungarian-only citation sources keep their href but get an
 * English label noting the source is in Hungarian.
 */
export const postsEn: BlogPost[] = [
  {
    slug: "best-running-clubs-budapest",
    title: "7 best running clubs in Budapest for beginners and experienced runners",
    description:
      "A women-only run club, a run-then-coffee crew, a coach-led brand club, a downtown club for amateur runners, and a free island run: seven Budapest running clubs anyone can join, and why they are booming right now.",
    kind: "listicle",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-08-20",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "If you're looking for a running club in Budapest, most people don't join for a personal best. Running together gives you exercise and company at once. You don't need to be competitive to enjoy it: most Budapest running communities deliberately favor a mixed-pace, chatty tempo over performance. All seven clubs below are active Budapest communities you can join for free, no club membership or prior running experience required.",
      },
      {
        type: "p",
        text: "Budapest running clubs have taken off visibly lately: according to a September HVG article, running clubs are increasingly becoming social spaces where the kilometers are followed by coffee and conversation. We updated this list with one more club and the latest on Running Latte Club.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Bridget Runners Budapest",
            note: "Budapest's first women-only running club. Group runs, set in a monthly calendar, are often followed by brunch or a social, so it's as much about conversation and meeting people as it is about running. Beginner-friendly: the group runs at several paces, so nobody gets left behind alone.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Runners High | Budapest Run Club",
            note: "Group runs several times a week (Tuesday and Thursday evenings, plus Sunday mornings), mixed paces. The club posts actively on Instagram about the next meeting point and time, so it's easy to check before you join for the first time.",
            href: "https://www.instagram.com/runnershighbud/",
          },
          {
            name: "Pace & Pour",
            note: "A weekly social running club in central Budapest, made for amateur runners and casual joggers. Every pace is welcome, and in their own words the best part of a workout is the social hour that follows. The Strava group has close to 180 members, and run details are posted there and on their Instagram.",
            href: "https://www.strava.com/clubs/PacePour",
          },
          {
            name: "Running Latte Club",
            note: "A friendly crew without a clubhouse that always pairs the group run with coffee afterward. According to HVG it built an international community of several thousand people in Budapest within a few years, and with the Latte Race 2027 event it is now building a whole running festival around it. Runner's Mag reports that the club has been free from the start and will stay that way. Ideal if the social side matters to you at least as much as the movement.",
            href: "https://www.instagram.com/runninglatteclub/",
          },
          {
            name: "New Balance Run Club Budapest",
            note: "A free, coach-led brand club since August 2023: it runs on Wednesdays at 18:30 and every other Saturday at 9:00, with its main base at the Hungarian University of Sports Science track on Csörsz utca, though it often gathers on Margaret Island and in the Buda hills too. According to the club, all levels are welcome and no sign-up is needed, just show up in comfortable clothes. If you want coaching and a predictable weekly rhythm, this is the most structured of the seven. Check their Instagram for the current meeting point.",
            href: "https://newbalance.hu/new_balance_run_club",
          },
          {
            name: "Run Crew Budapest",
            note: "Defines itself as a community first, a running club second: a crew formed in summer that often hits the beach or grabs coffee together after running. Laid-back, young energy.",
            href: "https://www.instagram.com/the_runcrew/",
          },
          {
            name: "Mozaik Med community run",
            note: "A free community run open to everyone, every Tuesday from 18:00. Runs happen in several pace groups, so beginners and experienced runners are equally welcome, with no skill requirement. The meeting point is usually on Margaret Island, but depending on the programme some sessions are held elsewhere. All details are on their social media pages.",
            href: "https://mozaikmed.hu/",
          },
        ],
      },
      { type: "h2", text: "Which running club should you pick?" },
      {
        type: "p",
        text: "If you're a total beginner, the Mozaik Med island run or Pace & Pour are the least demanding way in, because there's no expected pace and the vibe is relaxed. If the community experience matters more to you than performance, Running Latte Club or Run Crew Budapest are a good fit for their coffee-shop, friendly tone. And if you'd specifically like to run with other women, Bridget Runners Budapest is the best starting point, since the whole community is built around that. If you want coaching and a predictable weekly rhythm, New Balance Run Club Budapest is the most structured of the seven.",
      },
      { type: "h2", text: "More free runs if you want a coach" },
      {
        type: "p",
        text: "Beyond the seven clubs above, there are a few free sessions where a coach leads the run, or where the pace is deliberately relaxed and social. They're a good addition if you want technical feedback alongside your weekly run, or company on another day of the week.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            note: "A free, coach-led running community since 2021: Tuesdays and Thursdays at 18:00 in Városliget (2 km loop, 200 m track, intervals), plus a trail run on Hármashatár-hegy every other Saturday. They split into slower and faster groups when needed, so complete beginners can join too.",
            href: "/en/club/garmin-running-club",
          },
          {
            name: "Óbudai közösségi futóedzés",
            note: "Óbudai Sport's free session every Tuesday from 19:00 to 20:30 at the TVE track in District III: warm-up, running drills, intervals and supplementary strength work. A good choice if you're training for a race and want a coach's eye on your running.",
            href: "/en/club/obudai-futoedzes",
          },
          {
            name: "Runanas",
            note: "A free social run club started in 2025, running on Thursday evenings with coffee afterwards and a promise that nobody gets left behind. The meeting point changes and the monthly plan is posted on Instagram.",
            href: "/en/club/runanas",
          },
        ],
      },
      { type: "h2", text: "Why are running clubs growing so fast right now?" },
      {
        type: "p",
        text: "According to a September HVG article, many people now run partly to finally meet someone. Running clubs are increasingly becoming social spaces where the kilometers are followed by coffee and conversation. A February series in Runner's Mag Hungary shows the same pattern through Running Latte Club, Run Crew and Mozaik Med: all three build on friendships between runners as well as training.",
      },
      {
        type: "p",
        text: "At most clubs the run is just the frame, so it's easy to fit in as a beginner or if you arrive alone: nobody is timing who is faster.",
      },
      {
        type: "citation",
        text: "HVG (in Hungarian): running created a new social life, and now a festival is being built around it in Budapest (Running Latte Club)",
        href: "https://hvg.hu/elet/20260922_running-latte-club-futas-sport-kave-kornyei-viktoria-nyari-attila",
      },
      {
        type: "citation",
        text: "Runner's Mag Hungary (in Hungarian): three Budapest running clubs rewriting the picture of community running",
        href: "https://runnersmag.hu/kozossegi-futasok-budapest-runninglatte-runcrew-mozaikmed/",
      },
      {
        type: "citation",
        text: "Harvard Health Publishing: why exercising with others helps your motivation more than going it alone",
        href: "https://www.health.harvard.edu/heart-health/need-more-inspiration-to-exercise-dont-go-it-alone",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need gear or prior experience to join a Budapest running club?",
            a: "No, most of the clubs listed here are beginner-friendly: a pair of running shoes is enough, and the pace can be adjusted to the group everywhere.",
          },
          {
            q: "Do these running clubs cost anything?",
            a: "No, all seven clubs are free to attend, with no membership fee. The only thing you need to sort out yourself is your own gear.",
          },
          {
            q: "Why are running clubs so popular in Budapest right now?",
            a: "Because running is now as much a social activity as a sport: most clubs round out the group run with coffee, conversation and meetups, which makes it an easy way to meet new people.",
          },
        ],
      },
      {
        type: "p",
        text: "You can find the full, searchable and filterable list of sports clubs on Budapesti Közösségek, where you can also filter by district and category.",
      },
    ],
  },
  {
    slug: "how-to-join-a-community-if-youre-scared-to-go-alone",
    title: "How to join a community if you're scared to go alone?",
    description:
      "Practical steps for meeting new people in Budapest when showing up alone to a group of strangers for the first time feels intimidating.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-08-20",
    updatedAt: "2026-08-20",
    body: [
      {
        type: "p",
        text: "The first time is always the hardest: walking into a room, or standing next to a running group, where you don't know anyone. It's completely normal to be scared of that, and it's exactly why most of the communities listed here were designed to be beginner-friendly in the first place. The organizers know exactly what it feels like to show up for the first time, because they once did too. A few small things make that first visit easier.",
      },
      { type: "h2", text: "Pick a community with a recurring, fixed session" },
      {
        type: "p",
        text: "A weekly run, book club or language exchange is far less stressful than a big one-off event, because you know that if this time doesn't lead to a real connection, next week gives you another shot. A large one-off event puts a lot of pressure on getting everything right the first time; a recurring session gradually dissolves that pressure instead.",
      },
      { type: "h2", text: "Message the organizer beforehand" },
      {
        type: "p",
        text: "Most Budapest communities are active on Instagram or Facebook, and organizers are usually happy to answer a short message before you show up. This clears up the practical questions (where, when, what to bring) and also means there's already a familiar name by the time you arrive, which takes a lot of the initial tension off.",
      },
      { type: "h2", text: "Don't give up after the first group" },
      {
        type: "p",
        text: "Not every community's vibe will click with you on the first try, and that's completely fine. If your first attempt didn't work out, it doesn't mean community life isn't for you, just that this particular group wasn't the right fit. In Budapest, the same topic, whether it's running, reading or board games, usually has several differently-toned communities running in parallel, so if one doesn't work, there's somewhere else to try.",
      },
      { type: "h2", text: "Watch your body language before you even speak" },
      {
        type: "p",
        text: "Before you talk to anyone, your body language already says a lot about how open you are. An open posture (arms uncrossed, head up, brief eye contact) makes it much easier for others to approach you than standing at the edge of the group staring at your phone, closed off. You don't need to start a conversation yourself, it's enough to visibly look like you'd welcome someone starting one with you.",
      },
      { type: "h2", text: "Use the shared activity as a conversation starter" },
      {
        type: "p",
        text: "One of the biggest advantages of joining an activity-based community is that you never have to start a conversation from nothing. There's always a shared topic on hand: how today's distance went, what you thought of the book, who won the last round. That's far less demanding than sitting at a purely social event and having to build a conversation from zero with someone you've never met.",
      },
      {
        type: "list",
        items: [
          "Pick an activity you already enjoy doing anyway: it's easier to talk when there's a shared task going on",
          "Arrive a few minutes early: it's less conspicuous to join a group that's still gathering than to walk into one that's already formed",
          "Give yourself at least two or three sessions with a given community before deciding it's not for you",
        ],
      },
      {
        type: "citation",
        text: "Healthline: nine expert-recommended ways to overcome social anxiety",
        href: "https://www.healthline.com/health/anxiety/how-to-get-over-social-anxiety",
      },
      {
        type: "faq",
        items: [
          {
            q: "What if I don't manage to talk to anyone the first time?",
            a: "That's common, and it doesn't mean you did anything wrong. In most recurring communities, the first real acquaintances tend to form by the second or third visit.",
          },
          {
            q: "Which Budapest communities are best if I just moved here and don't know anyone?",
            a: "Regular, low-barrier communities (free running clubs, language exchange evenings, book clubs) are the best starting point, because there's no expected prior knowledge or connection.",
          },
        ],
      },
      {
        type: "p",
        text: "If you're still not sure where to start, browse the full [list of social clubs in Budapest](/en/clubs) by category, and pick an activity you'd enjoy doing anyway.",
      },
    ],
  },
  {
    slug: "language-exchange-networking-communities-budapest",
    title: "5 communities in Budapest where you can practice a language and meet new people",
    metaTitle: "Language exchange in Budapest: 5 groups with weekly times",
    description:
      "Local and international communities where you can practice a language and meet digital nomads, expats, or just open-minded people in Budapest.",
    kind: "listicle",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-08-27",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Budapest is full of international community: foreigners, digital nomads, and locals who'd love to practice a foreign language in live conversation. All five communities below are active, and each brings new people together, either around a language or simply around meeting people.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "International Socializing in Budapest",
            note: "A weekly Saturday evening meetup for locals, expats and travelers to practice languages and meet people. It's a relaxed, international social evening without structured language lessons.",
            href: "https://www.meetup.com/international-socializing-in-budapest/",
          },
          {
            name: "Budapest Digital Nomads",
            note: "A Facebook community for digital nomads: job leads, housing tips and regular social events in one place. Mainly useful for people who'd also like to connect professionally with other foreign freelancers or remote workers.",
            href: "https://www.facebook.com/groups/budapestdigitalnomads/",
          },
          {
            name: "Havervagy",
            note: "A community for open, like-minded people who want to make new friends: hosts regular social parties and events, regardless of language or background.",
            href: "https://www.instagram.com/havervagy/",
          },
          {
            name: "Budapest Ex-Pat & English Language Meetup",
            note: "An English-language social evening every Wednesday from 19:00 at Beer People (Lázár utca 7, District VI), with craft beer tasting. Locals and expats mix, usually 10-20 people. The easiest way in if you want to practise English on a weeknight.",
            href: "/en/club/budapest-expat-english-language-meetup",
          },
          {
            name: "Kerek Perec Hungarian Club",
            note: "A Hungarian language club for foreigners, started by language teachers, with playful practice and group outings. The place to go if you're learning Hungarian in Budapest.",
            href: "/en/club/kerek-perec-hungarian-club",
          },
        ],
      },
      { type: "h2", text: "Which one should you pick if you actually want to practice a language?" },
      {
        type: "p",
        text: "If practicing a language is the actual goal, International Socializing in Budapest's Saturday evenings and the Ex-Pat & English Language Meetup on Wednesdays are the best starting points, since locals, expats and travellers mix there, so it's easy to strike up a conversation in English or Hungarian. Budapest Digital Nomads is mainly good for those who'd also like to connect professionally with other foreigners, while Havervagy is for anyone simply looking for a new circle of friends, regardless of language or profession.",
      },
      {
        type: "citation",
        text: "Tandem: eight research-backed benefits language exchange has over traditional language learning",
        href: "https://tandem.net/blog/benefits-language-exchange",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to speak good English for these communities?",
            a: "Not necessarily. Most of these events are mixed-level, and many attendees are themselves practicing a language, so imperfect language skills aren't a barrier.",
          },
          {
            q: "Do I need to sign up in advance for these events?",
            a: "Usually not, but it's worth checking the community's Instagram or Meetup page right before the event, since a few do ask for a quick RSVP.",
          },
        ],
      },
      {
        type: "p",
        text: "You'll find the full list of language exchange and networking communities on Budapesti Közösségek, where you can also browse the other categories.",
      },
    ],
  },
  {
    slug: "8-communities-in-budapest-you-can-join-alone",
    title: "8 communities in Budapest you can join alone, and still not be alone",
    metaTitle: "8 Budapest communities you can join solo",
    description:
      "Running, book clubs, board games, yoga and hiking: eight Budapest communities you can confidently join by yourself.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "One of the most common reasons someone doesn't join a community is having no one to go with. These eight Budapest communities are built for exactly that: open groups with mixed backgrounds, where you don't need to arrive with someone you know, and nobody expects you to.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med community run",
            note: "A free community run every Tuesday from 18:00, usually on Margaret Island, in several pace groups. Most participants arrive alone too, so nobody stands out for it.",
            href: "https://mozaikmed.hu/",
          },
          {
            name: "Unicorn Book Club",
            note: "A non-fiction focused book club with monthly discussions in Budapest. The shared book itself gives you something to talk about, so you don't need to hunt for a conversation topic.",
            href: "https://unicornbookclub.hu/",
          },
          {
            name: "TIA Game Cave",
            note: "A free-entry board game community for ages 14 to 99: no membership fee, just show up. The game itself is a good excuse to talk, even for people who aren't naturally chatty.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Margitszigeti Jóga",
            note: "Donation-based community outdoor yoga on Margaret Island from spring to autumn, run by a friendly team. The regular, repeating time slot makes it easy to run into familiar faces again.",
            href: "https://www.instagram.com/margitszigetijoga.hu/",
          },
          {
            name: "International Socializing in Budapest",
            note: "A weekly Saturday evening meetup for locals, expats and travelers to practice languages and meet people, built specifically for those arriving alone.",
            href: "https://www.meetup.com/international-socializing-in-budapest/",
          },
          {
            name: "Just Connect",
            note: "An offline event series that brings open people together through mountain hikes and casual meetups, often aimed at exactly those looking for company in a new city.",
            href: "https://www.instagram.com/justconnect.hu/",
          },
          {
            name: "Budapest Personal Growth Meetup",
            note: "An open meditation and self-development community, independent of any religion or organization, meeting at varying locations. The shared topic often makes conversations run deeper than at an average social event.",
            href: "https://www.meetup.com/budapest-personal-growth-szemelyes-fejl%C5%91des-meetup/",
          },
          {
            name: "Havervagy",
            note: "A community for open, like-minded people who want to make new friends: built specifically so people arriving alone feel at home.",
            href: "https://www.instagram.com/havervagy/",
          },
        ],
      },
      { type: "h2", text: "Why are these communities good for solo joiners?" },
      {
        type: "p",
        text: "Every community listed here shares one trait: most participants arrive alone, without knowing anyone, so the group is used to new faces. There's no closed, long-established clique that's hard to break into; regular, open sessions mean there's always someone new getting to know the group, and organizers are consciously mindful that newcomers shouldn't feel like outsiders.",
      },
      {
        type: "citation",
        text: "SucceedSocially: practical advice on going to social events alone to make new friends",
        href: "https://www.succeedsocially.com/goingoutalone",
      },
      {
        type: "faq",
        items: [
          {
            q: "What's the least demanding way in if I've never been to a community like this?",
            a: "The Mozaik Med island run or TIA Game Cave are the least demanding starting points, because there's no expected prior knowledge and the atmosphere is relaxed.",
          },
          {
            q: "How outgoing or extroverted do I need to be for these communities?",
            a: "Not at all: most of the communities listed here are friendly to quieter, more introverted people too, because the shared activity (running, reading, board games) already gives you something to talk about.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse the full, searchable club list by category on Budapesti Közösségek.",
      },
    ],
  },
  {
    slug: "why-community-matters-for-mental-health",
    title: "Why does belonging to a community matter for mental health?",
    description:
      "Research shows regular social connection measurably protects mental health: here's why it's worth taking community-seeking seriously.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Loneliness is unpleasant, and it is also a measurable health risk. A 2023 World Health Organization report identified social isolation and loneliness as a global public health problem, on a comparable scale to smoking or physical inactivity. Regular community participation therefore has a measurable payoff for long-term health.",
      },
      {
        type: "citation",
        text: "WHO Commission on Social Connection: report on the effects of loneliness and social isolation",
        href: "https://www.who.int/groups/commission-on-social-connection",
      },
      { type: "h2", text: "What does the research actually say?" },
      {
        type: "p",
        text: "Regular social connection reduces the risk of anxiety and depression, improves sleep quality, and has a measurable effect on physical health over the long run. Regularity and quality count for more than the number of connections: a weekly recurring community session is worth more than rare, large one-off events, because meeting again and again is how a surface-level acquaintance turns into a friendship.",
      },
      { type: "h2", text: "Why is this harder as an adult than as a kid?" },
      {
        type: "p",
        text: "As a child or a university student, friendships form almost automatically: a shared school, dorm and schedule keep you in regular contact. As an adult with a job, that structure disappears, which is why you need to deliberately seek out the places (clubs, communities, recurring programs) that replace what used to happen by chance.",
      },
      { type: "h2", text: "How much community is enough: does quality or quantity matter?" },
      {
        type: "p",
        text: "You don't need to join a dozen communities to feel the difference. Research shows that even one or two regularly attended communities measurably reduce feelings of loneliness, as long as you attend them regularly. One weekly running club you actually go to has far more protective value than four different groups you rarely visit.",
      },
      { type: "h2", text: "What happens if you keep putting off the search?" },
      {
        type: "p",
        text: "Loneliness has a self-reinforcing quality: the longer someone stays isolated, the harder that first step feels, which deepens the isolation further. That's why it's worth looking for a regular community as early as possible, before loneliness becomes chronic, without waiting for the right moment. Research also shows that procrastination itself increases anxiety around social situations, so the longer you wait, the harder the first step becomes.",
      },
      {
        type: "list",
        items: [
          "Pick a community that meets regularly, weekly or every two weeks",
          "Don't expect one visit to be enough: deep connections form over multiple meetings",
          "Build on a shared activity (sport, reading, making something), not just conversation, since this lowers the initial pressure",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Does loneliness really have a measurable health effect?",
            a: "Yes, the WHO's 2023 report and several large longitudinal studies have found links between chronic loneliness and cardiovascular as well as mental health risks.",
          },
          {
            q: "How long does it take to form a new friendship in a community?",
            a: "Research suggests an average of around fifty hours of shared time is needed to form a casual friendship, which is why a regular, recurring community session counts for more than one or two one-off events.",
          },
        ],
      },
      {
        type: "p",
        text: "If you'd like to start looking for a regular community, browse Budapesti Közösségek by category.",
      },
    ],
  },
  {
    slug: "board-game-communities-budapest",
    title: "5 board game communities in Budapest you can join for free",
    metaTitle: "Board game cafés and clubs in Budapest: weekly game nights",
    description:
      "Board game cafés and bars in Budapest with big game libraries, plus free English- and Hungarian-language game nights where you can play with new people.",
    kind: "listicle",
    category: "Társasjáték",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Board games are one of the best excuses to meet people, because the game itself gives you something to talk about, and you don't have to actively hunt for a conversation topic. Several active, free-to-attend board game communities run in Budapest, and we're featuring five you can join regardless of age or experience.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "TIA Game Cave",
            note: "A free-entry board game community for ages 14 to 99: no membership fee, just show up. The community regularly organizes sessions featuring both modern and classic board games.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Budapest Board Game Nights",
            note: "English-language board game nights that rotate between Budapest venues, often board game bars. Open to anyone who'd like to chat and play in English at the same time.",
            href: "https://www.facebook.com/bpboardgames/",
          },
          {
            name: "Board Games in English",
            note: "An international board game community with over two thousand members that meets several times a week at various game bars and cafés. The selection ranges from modern classics (Ticket to Ride, Catan) to word and strategy games.",
            href: "https://www.meetup.com/board-games-in-english/",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "The Hungarian Boardgamer Society's club, every Thursday from 18:00 to 23:00 on Visegrádi utca in District XIII, with nearly a thousand games. Game masters explain the rules, so you can sit down even if you've never played a modern board game. Free entry; check their Facebook page before going in case a session is cancelled. It runs in Hungarian.",
            href: "https://tarsasjatekos.hu/klubok.html",
          },
          {
            name: "Casual Board Games and Beers",
            note: "A relaxed, English-language board game night every Tuesday from 17:00 at Beer People in District VI, with no fixed start time, so you can drop by after work. Catan, Carcassonne, card games, chess and backgammon are all on the table. No participation fee; you just pay for your own drinks.",
            href: "https://www.meetup.com/board-games-and-beers-casual-meetup/",
          },
        ],
      },
      { type: "h2", text: "Which day can you play board games in Budapest?" },
      {
        type: "table",
        headers: ["Day", "Community", "Venue", "Language"],
        rows: [
          ["Tuesday, from 17:00", "Casual Board Games and Beers", "Beer People, District VI", "English"],
          ["Several times a week, usually from 18:00", "Board Games in English", "Changing venues, see Meetup", "English"],
          ["Thursday, 18:00-23:00", "Andúril Board Game Club", "Visegrádi utca, District XIII", "Hungarian"],
          ["Last Friday of the month, from 18:00", "TIA Game Cave", "Bokréta utca, District IX", "Hungarian"],
          ["Varies", "Budapest Board Game Nights", "Various board game bars", "English"],
        ],
      },
      {
        type: "p",
        text: "Times are taken from each club's own listings, so check their page before you go in case something changes or is cancelled. TIA Game Cave asks you to sign up online in advance; for the others you can usually just turn up.",
      },
      { type: "h2", text: "Board game cafés and bars in Budapest: play without a club" },
      {
        type: "p",
        text: "If you'd rather play with friends or on your own from a big game library instead of joining a club night, board game bars and cafés are the answer. You don't need a membership, and most places help you pick and learn a game.",
      },
      {
        type: "clublist",
        items: [
          { name: "Board Game Café", href: "https://boardgamecafe.hu", note: "District VIII, Üllői út 46. Open daily from 11:00 to midnight, until 22:00 on Sundays. Adults pay 1,450 HUF per started 3 hours to play anything from the library. On Mondays from 18:00 their Közjáték community game night welcomes people coming alone." },
          { name: "Game Up Pub", href: "https://gameup.hu", note: "Two venues: Zichy Jenő utca in District VI and Katona József utca in District XIII. A board game pub with a large selection; current prices are on their website." },
          { name: "Enter Bar", href: "https://www.enterbar.hu", note: "District XI, Lágymányosi utca 9. A pub with 80+ board games and consoles, open weekdays from 11:00 and Saturdays from 17:00 until 23:00." },
          { name: "Cinkelt Kocka", href: "https://cinkeltkocka.hu", note: "District XIV, Thököly út 150. Board game shop and café, open weekdays 9-20 and Saturdays 10-20. Ask before you go about playing on site." },
        ],
      },
      {
        type: "p",
        text: "Prices and opening hours are from each venue's own site as of December 2026 and may change. If you want to meet new people, the free club nights above or Board Game Café's Monday Közjáték are better, since you won't just sit with your own group.",
      },
      { type: "h2", text: "Which one should you pick if you've never been to a board game community?" },
      {
        type: "p",
        text: "TIA Game Cave is the best starting point if you're after a free, Hungarian-language, membership-free setting. If you'd rather meet people in an international, English-speaking crowd, Budapest Board Game Nights and Board Games in English both fit, and both rotate between venues. Board Games in English's larger size means there's a session happening almost every week if you'd like to go more often. If you want a big, permanent club with a huge game library and rules explained for you, Andúril's Thursday nights are the safest bet, and in English the Tuesday Casual Board Games and Beers is the most relaxed way in.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Where can I play board games in Budapest without joining a club?",
            a: "At board game bars and cafés, such as Board Game Café in District VIII, where 1,450 HUF gets you 3 hours with the whole library, or at Game Up Pub's two venues. To play with new people, try the Monday Közjáték night or the weekly club nights.",
          },
          {
            q: "Where can I play board games for free in Budapest?",
            a: "None of the five communities here charge an entry fee: Casual Board Games and Beers on Tuesdays, Board Games in English several times a week at changing venues, Andúril Board Game Club on Thursdays and TIA Game Cave on the last Friday of the month. In bars you just pay for your own drinks.",
          },
          {
            q: "Which day is board game night in Budapest?",
            a: "There's something on most weekdays: an English-language night on Tuesday in District VI, Board Games in English several times a week at changing venues, Andúril's Hungarian club night on Thursday in District XIII, and TIA Game Cave once a month on a Friday in District IX.",
          },
          {
            q: "Do I need to bring my own board game?",
            a: "Not necessary, most sessions have games provided by the organizers or the venue. If you have a favorite, you can of course bring it, but it's not expected.",
          },
          {
            q: "What age group are these communities aimed at?",
            a: "TIA Game Cave targets a wide age range (14 to 99), while the international communities are mainly aimed at adults, though neither has a strict age limit.",
          },
        ],
      },
      {
        type: "p",
        text: "You'll find the full board game and hobby community list on Budapesti Közösségek, where you can browse other categories too.",
      },
    ],
  },
  {
    slug: "yoga-meditation-communities-budapest-for-beginners",
    title: "Yoga and meditation in Budapest for beginners: 4 communities you can start with zero experience",
    metaTitle: "Beginner yoga classes in Budapest: outdoor yoga, tai chi, meditation",
    description:
      "Yoga classes in Budapest for complete beginners: outdoor yoga on Margaret Island, yoga and tai chi at H13 Kultpont, and English-speaking meditation groups. Four communities to start with.",
    kind: "listicle",
    category: "Jóga / Wellness",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Yoga and meditation can seem intimidatingly expert-level at first glance, yet most Budapest communities are aimed precisely at people who've never tried it before. All four communities here welcome beginners, and none require an expensive studio pass or prior knowledge.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Margitszigeti Jóga",
            note: "Donation-based community outdoor yoga on Margaret Island from spring to autumn, run by a friendly team. Being outdoors makes the mood more casual than a closed studio, which is an easier entry point for a lot of people.",
            href: "https://www.instagram.com/margitszigetijoga.hu/",
          },
          {
            name: "H13 Kultpont yoga and tai chi",
            note: "Free weekly sessions at the H13 Kultpont community centre on Horánszky utca in District VIII: easy-to-follow yoga on Mondays from 18:30, relaxation yoga on Thursdays from 18:30, and tai chi and qigong on Tuesdays from 17:30. The best pick if you want to practise indoors at a fixed time through the winter. Free, but places are limited, so you need to register in advance; bring your own mat. Classes are in Hungarian.",
            href: "https://h13.hu/",
          },
          {
            name: "Budapest Personal Growth Meetup",
            note: "An open meditation and self-development community, independent of any religion or organization, meeting at varying locations. Best suited to those open to inner work alongside physical practice.",
            href: "https://www.meetup.com/budapest-personal-growth-szemelyes-fejl%C5%91des-meetup/",
          },
          {
            name: "Artemis Compass",
            note: "Nature-connected self-development programs, where the quiet of the outdoors helps you get closer to yourself. A good choice if meditating outdoors appeals to you more than sitting in a room.",
            href: "https://www.facebook.com/profile.php?id=61574524619037",
          },
        ],
      },
      { type: "h2", text: "Which one should you pick if you're a complete beginner?" },
      {
        type: "p",
        text: "If the physical practice is what draws you, Margitszigeti Jóga is the least demanding start, since it's outdoors, relaxed, and requires no prior knowledge. If you'd like to practise indoors at a fixed time through the winter, H13 Kultpont's weekly yoga and tai chi classes are the most convenient. If you'd like to go in a more reflective, self-development direction, Budapest Personal Growth Meetup or Artemis Compass is the better pick.",
      },
      { type: "h2", text: "What kind of yoga classes will you actually find?" },
      {
        type: "list",
        items: [
          "Outdoor Hatha flow: a slower, beginner-friendly style with held postures, the format Margitszigeti Jóga builds its sessions around.",
          "Tai chi and qigong: slow, breath-led movement sequences, offered on Tuesdays at H13 Kultpont.",
          "Seated meditation: no physical practice at all, just guided stillness, the main focus at Budapest Personal Growth Meetup.",
          "Walking and nature-based practice: movement meditation outdoors instead of a studio session, Artemis Compass's main format.",
        ],
      },
      {
        type: "p",
        text: "All of these are free or donation-based community sessions, so unlike a commercial studio, none of them require booking a package in advance.",
      },
      {
        type: "citation",
        text: "We Love Budapest: seven English-language yoga studios in Budapest, if you want to go deeper later",
        href: "https://welovebudapest.com/en/toplist/7-english-language-yoga-studios-in-budapest",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to bring my own yoga mat?",
            a: "For outdoor sessions (like Margitszigeti Jóga) it's worth bringing your own mat or blanket; for the other communities it's best to check in the specific event description.",
          },
          {
            q: "Do these communities cost anything?",
            a: "Most sessions listed here are free or donation-based, unlike paid yoga studios, which count as a separate, commercial service.",
          },
          {
            q: "Where can I find yoga classes in Budapest as a beginner?",
            a: "A community session is the easiest start: outdoor classes on Margaret Island with Margitszigeti Jóga, or the free weekly classes at H13 Kultpont. For regular studio classes in English, see the We Love Budapest list linked above.",
          },
          {
            q: "What's the difference between a yoga class and a yoga community like these?",
            a: "A paid studio class is a fixed, booked slot with a single instructor and no social time built in. These communities are free or donation-based, meet regularly in the same spot, and usually build in time to talk before or after the practice, so you leave having met people as well as having done a workout.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse the full yoga, wellness and meditation community list on Budapesti Közösségek.",
      },
    ],
  },
  {
    slug: "how-to-find-a-hobby-sports-team-in-budapest",
    title: "How to find a hobby sports team in Budapest if you're a team player?",
    metaTitle: "How to find a hobby sports team in Budapest?",
    description:
      "Basketball, football, bike polo: practical advice for joining a hobby team in Budapest without a coaching contract.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Many people assume team sports in Budapest only happen within formal club structures with serious commitment. In fact, the city has plenty of informal hobby teams and pickup-game communities you can join without a coaching contract or league registration.",
      },
      { type: "h2", text: "Start with the spontaneous, open-court communities" },
      {
        type: "p",
        text: "The easiest way in is a community with no fixed team roster, where you just show up and join the current game. In Budapest, that includes Bikás Park Streetball, where you can join street basketball games on the spot, or Budapest Bike Polo, which runs weekly practices and matches open to beginners too.",
      },
      { type: "h2", text: "Try the ChempZ app if you're looking for people for a specific court or sport" },
      {
        type: "p",
        text: "ChempZ is a free, Hungarian-built app for finding sports courts and open matches nearby, regardless of sport. You can browse what's happening around you without an account, and only need to register once you actually want to join a match or chat with others. This is especially useful when what you need is teammates for a specific time and court.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "ChempZ",
            note: "A free app for finding sports courts and matches: discover courts nearby, find teammates for any sport, browsable without an account.",
            href: "https://chempz.hu/",
          },
        ],
      },
      { type: "h2", text: "Search Facebook groups if you want a specific sport" },
      {
        type: "p",
        text: "If you're looking for teammates for football, basketball or volleyball, it's worth searching for hobby team-sport Facebook groups: teams that are short a player or two for a given match or season post there regularly. This is the best way to end up on a fixed team without taking on a club membership.",
      },
      {
        type: "citation",
        text: "Facebook: hobby basketball, football, volleyball etc. teammate-finder group in Budapest",
        href: "https://www.facebook.com/groups/2866489026922478/",
      },
      { type: "h2", text: "Don't wait until you feel perfectly prepared" },
      {
        type: "p",
        text: "Hobby-level teams play for fun, so you don't need to arrive in match shape. Most organizers are happy to see new faces and adjust the pace to the team, similar to how running clubs also welcome mixed levels.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need gear to join a hobby team sport?",
            a: "It varies by sport, but generally decent shoes and comfortable sportswear are enough. For bike polo you need your own bike and helmet, worth confirming in advance on Budapest Bike Polo's page.",
          },
          {
            q: "What if a given team doesn't have room right now?",
            a: "That's common, since hobby teams have limited spots. It's worth joining several groups and reaching out to several teams, since Budapest usually has multiple similar initiatives running in parallel.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse the full sports community list on Budapesti Közösségek by category.",
      },
    ],
  },
  {
    slug: "best-platforms-to-find-a-budapest-community-compared",
    title: "The best platforms for finding a Budapest community, compared",
    metaTitle: "Where to find a Budapest community? Platforms compared",
    description:
      "Meetup, Facebook groups, Instagram, or a dedicated club list: which platform is actually worth it if you're looking for a Budapest community? A straight comparison.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "If you've ever tried to find a community in Budapest, you probably know exactly how scattered it all is: one club organizes on Meetup, another in a Facebook group, a third only posts on Instagram, tucked away somewhere in the story highlights. There's no single obvious place everyone would go to. Below we compare four platforms by what each one is good for.",
      },
      {
        type: "table",
        headers: ["Platform", "Language", "Filterable by category", "Account needed", "Best when"],
        rows: [
          [
            "Budapesti Közösségek",
            "Hungarian",
            "Yes, by category and keyword",
            "No",
            "When you want a quick overview of what exists on a given topic",
          ],
          [
            "Meetup",
            "Mostly English",
            "Partially, by topic",
            "Yes, to join",
            "When you're looking for an international, English-speaking community",
          ],
          [
            "Facebook groups",
            "Mixed",
            "Not really, keyword search only",
            "Yes, a Facebook account",
            "When you already know the group's name, or want a local, informal community",
          ],
          [
            "Instagram",
            "Mixed",
            "No, only hashtags or search",
            "Yes",
            "When you already know a specific club and want to follow their latest posts and stories",
          ],
        ],
      },
      { type: "h2", text: "Why is searching only on Facebook or Instagram hard?" },
      {
        type: "p",
        text: "Facebook and Instagram are great for staying in touch with a community you've already found, but weak as discovery tools. Search mostly only works well on the group or account name, not on the description or activity type. If you don't know exactly what you're looking for, you can easily lose ten or twenty minutes scrolling before finding a relevant group at all.",
      },
      { type: "h2", text: "How is a dedicated club list different from Meetup?" },
      {
        type: "p",
        text: "Meetup is a great international tool, and several active English-language communities in Budapest organize on it too. The main difference is how local and Hungarian-language the listings are: a Budapest-focused, Hungarian-language list (like the one you're reading) better covers the smaller, informal Hungarian communities that never registered on Meetup because they never felt the need for an international platform.",
      },
      {
        type: "citation",
        text: "Delivered Social: how to find and choose the right Facebook group for community-seeking",
        href: "https://deliveredsocial.com/groups-for-facebook-how-to-find-join-and-grow-the-right-communities/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Which platform is worth trying first?",
            a: "If you don't yet know exactly what kind of community you're looking for, a list browsable by category (like Budapesti Közösségek) is the fastest starting point, because you see every option in one place, without registering.",
          },
          {
            q: "Why is a dedicated club list even needed alongside Facebook and Meetup?",
            a: "Because both platforms are built for managing groups you've already found and organizing events, and neither works well for browsing.",
          },
        ],
      },
      {
        type: "p",
        text: "If you're curious what communities are currently listed, browse the full [list of social clubs in Budapest](/en/clubs) by category.",
      },
    ],
  },
  {
    slug: "how-sports-communities-help-if-youre-starting-alone",
    title: "How do Budapest sports communities help if you're starting out alone?",
    metaTitle: "Budapest sports communities if you're starting alone",
    description:
      "Why joining a sports community alone is easier than you'd first think, and which Budapest clubs are the best starting points for it.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A lot of people put off playing sports in Budapest simply because they have no one to go with. That's understandable, but most Budapest sports communities are built around people who arrive alone. Moving together gives meeting people a structure that's missing from a lot of other social situations, which makes starting out solo easier than it first seems.",
      },
      { type: "h2", text: "Moving together takes a layer of pressure off conversation" },
      {
        type: "p",
        text: "When you're running, playing basketball or pickleball with someone, you don't have to actively hunt for a conversation topic. The movement itself provides the frame: you can run alongside each other in silence, and then a conversation naturally starts during the break without anyone forcing it. That's far less demanding than sitting at a purely social event and actively starting a conversation with a stranger.",
      },
      { type: "h2", text: "Mixed-level groups mean you don't need to be in shape" },
      {
        type: "p",
        text: "Most sports communities listed here are built around mixed levels: nobody expects you to arrive in competitive form. Angyalföldi Futóklub and Mozaik Med's community run are good starting points because the pace is always adjusted to the group.",
      },
      { type: "h2", text: "Spontaneous, open sessions lower the barrier to entry" },
      {
        type: "p",
        text: "At communities with no fixed team roster, where you just show up and join whatever game is happening, the stakes of that first visit are much lower. Bikás Park Streetball and PickMeBall Club both work this way: you don't need to sign up to a team in advance, just show up, and the group takes you in on its own.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med community run",
            note: "A free community run every Tuesday from 18:00, usually on Margaret Island, in several pace groups, so anyone can join regardless of pace. Check their social pages for the current location.",
            href: "https://mozaikmed.hu/",
          },
          {
            name: "Bikás Park Streetball",
            note: "A street basketball community at the Bikás Park courts, where anyone can join a pickup game.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "PickMeBall Club",
            note: "A Budapest pickleball community that runs regular practices and tournaments for beginners and advanced players alike.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
          {
            name: "ChempZ",
            note: "A free app for finding sports courts and matches, so you can find an open game or teammate near you even solo.",
            href: "https://chempz.hu/",
          },
        ],
      },
      {
        type: "citation",
        text: "Mayo Clinic: how exercise eases symptoms of anxiety and depression",
        href: "https://www.mayoclinic.org/diseases-conditions/depression/in-depth/depression-and-exercise/art-20046495",
      },
      {
        type: "faq",
        items: [
          {
            q: "Which sports community is best to start with if I'm completely new to this?",
            a: "The Mozaik Med island run or Bikás Park Streetball are the least demanding start, because there's no expected prior knowledge and the atmosphere is relaxed.",
          },
          {
            q: "What if I'm really out of shape?",
            a: "That's not a barrier: most communities listed here adjust the pace to the group, so your fitness level matters less than you'd think.",
          },
          {
            q: "I like playing sports, but I have no one to go with, where should I go?",
            a: "The simplest option is to pick a sport where the group itself provides the company: running clubs, street basketball and guided hikes all work this way. You don't need to arrange a partner in advance, just show up at the stated time.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse the full sports community list on Budapesti Közösségek by category.",
      },
    ],
  },
  {
    slug: "best-budapest-sports-communities-compared",
    title: "The best Budapest sports communities, compared",
    description:
      "Running, cycling, tennis, bike polo, pickleball: which Budapest sports community fits you? A quick comparison by sport.",
    kind: "listicle",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Besides its many running clubs, Budapest has an informal, free-to-attend community for almost every sport. This table shows where to go by sport, depending on what interests you and how much of a beginner you are.",
      },
      {
        type: "table",
        headers: ["Sport", "Community", "Beginner-friendly", "Free", "Link"],
        rows: [
          ["Running", "6 running clubs compared in a separate article", "Yes", "Yes", "see our running club list"],
          ["Cycling", "I Bike Budapest (Kerékpárosklub)", "Yes", "Yes", "kerekparosklub.hu"],
          ["Motorcycle touring", "The Café Club Budapest", "Yes", "Yes", "Facebook"],
          ["Tennis", "Budapest Racquet Society", "Yes", "Yes", "Instagram"],
          ["Street basketball", "Bikás Park Streetball", "Yes", "Yes", "Instagram"],
          ["Bike polo", "Budapest Bike Polo", "Yes", "Yes", "budapestbikepolo.hu"],
          ["Pickleball", "PickMeBall Club", "Yes", "Yes", "Instagram"],
          ["Any sport, court and teammate finder", "ChempZ (app)", "Yes", "Yes", "chempz.hu"],
        ],
      },
      { type: "h2", text: "Which one should you pick if you don't know where to start?" },
      {
        type: "p",
        text: "If you'd like to play in a team, match-style setting, Bikás Park Streetball or Budapest Bike Polo are the right starting point, since showing up at an open session is enough for both. If you'd rather move individually, at your own pace but with a community around it, I Bike Budapest or Budapest Racquet Society suit you better. And if you'd like to try a brand-new, fast-growing sport, PickMeBall Club's pickleball community is a great entry point, since the sport itself is considered beginner-friendly worldwide.",
      },
      {
        type: "citation",
        text: "PickleballScorer: pickleball growth statistics, and why it's the fastest-growing sport worldwide",
        href: "https://pickleballscorer.com/blog/pickleball-statistics-2026",
      },
      {
        type: "faq",
        items: [
          {
            q: "Which sports community is easiest to join without any gear?",
            a: "Bikás Park Streetball and I Bike Budapest are the easiest entry points, since one only needs a pair of sneakers, and the other just a basic bike.",
          },
          {
            q: "Is there a community that covers multiple sports at once?",
            a: "Yes, the ChempZ app is built exactly for that: regardless of sport, it helps you find a court and teammates for one specific game, without joining a community.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse the full sports community list on Budapesti Közösségek by category, and read more about running clubs specifically in a separate article.",
      },
    ],
  },
  {
    slug: "how-to-find-a-community-in-budapest-with-budapesti-kozossegek",
    title: "How to find a community in Budapest with Budapesti Közösségek",
    metaTitle: "How to find a community in Budapest, step by step",
    description:
      "A step-by-step guide to browsing, filtering and joining a Budapest club through Budapesti Közösségek, without registering.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-09-03",
    body: [
      {
        type: "p",
        text: "Budapesti Közösségek tries to solve one simple problem: so you don't have to browse a dozen Facebook groups and Instagram accounts to find the community that's right for you. Here's exactly how to use the site, from your first search to actually joining.",
      },
      { type: "h2", text: "Where do you start if you have no idea what you're looking for?" },
      {
        type: "p",
        text: "If you have no specific idea, the best starting point is the homepage's category browser. You can choose from sixteen categories (sport, language exchange, book club, yoga and many more), each with a short description so you know what to expect before you click.",
      },
      { type: "h2", text: "How do you filter once you know what you're looking for?" },
      {
        type: "p",
        text: "If you know exactly what activity you're after, jump straight to the Clubs page, and either pick a category from the dropdown or type a keyword into the search box. Search matches both the club's name and its description, so it also works if you only remember an activity, say \"running\" or \"board games,\" not a specific club name.",
      },
      { type: "h2", text: "What happens once you've found a club?" },
      {
        type: "p",
        text: "Every club card has a direct link to that community's Instagram or website. There's no in-between registration step: Budapesti Közösségek just connects you to the club, and you join directly on the channel where the community is active.",
      },
      {
        type: "list",
        items: [
          "Browse by category on the homepage if you don't yet know what you're looking for",
          "Use the search or filter on the Clubs page once you have a specific idea",
          "Click the club's Instagram or website link and reach out to them directly",
          "If you're stuck, read the blog: there are plenty of specific lists and guides by category",
        ],
      },
      {
        type: "citation",
        text: "Thinkific: statistics on why communities play such an important role in people's lives",
        href: "https://www.thinkific.com/blog/community-statistics/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to register on Budapesti Közösségek?",
            a: "No, you never need to create an account to browse the site. Actually joining always happens on the club's own Instagram or website.",
          },
          {
            q: "What do I do if I can't find the activity I'm looking for?",
            a: "Email the address on the About page: if you know an active Budapest community we haven't listed yet, we're happy to add it.",
          },
          {
            q: "Where do I find communities in Budapest?",
            a: "The simplest way is to start on a directory that shows active Budapest clubs sorted by category. That's exactly what Budapesti Közösségek does, and every club also has a direct Instagram or website link.",
          },
        ],
      },
      {
        type: "p",
        text: "Start here: browse by category, or jump straight to the full club list on Budapesti Közösségek.",
      },
    ],
  },
  {
    slug: "beginner-friendly-sports-clubs-in-budapest",
    title: "Beginner-friendly sports clubs in Budapest: how to spot and join them",
    metaTitle: "Beginner-friendly sports clubs in Budapest",
    description:
      "How to tell whether a Budapest sports club really welcomes beginners, and specifically which ones you can join for free with a direct link.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-03",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Not every club is equally beginner-friendly, even if its description says so. Fortunately there are a few concrete signs you can check even before joining, just by looking through the club's Instagram or Facebook page, to tell whether you can really expect a welcoming crowd, or more of a long-established, closed-off group.",
      },
      {
        type: "p",
        text: "This guide has two parts. First, what to look out for if you want to judge a club yourself. Then, the concrete list: nine Budapest sports communities that welcome beginners, each with a direct link.",
      },
      { type: "h2", text: "What should you look for on a club's social page before showing up?" },
      {
        type: "p",
        text: "It's a good sign if the club clearly states the meeting point, the time, and whether beginners are welcome. If posts regularly include phrases like \"anyone can join\" or \"no experience needed,\" that likely means the organizers have thought about newcomers on purpose.",
      },
      { type: "h2", text: "Why does it matter whether there's a mixed-level group?" },
      {
        type: "p",
        text: "If a club mentions that pace or level is adjusted to the group, that's a far more reliable signal than a generic \"everyone's welcome\" slogan. In mixed-level groups, organizers expect beginners to turn up and plan for them.",
      },
      { type: "h2", text: "What does it mean if they reply quickly to a private message?" },
      {
        type: "p",
        text: "Before you go for the first time, send the club a short message. How quickly and in what tone they reply tells you a lot about how actively they care about new people showing interest. A beginner-friendly club is usually happy about the question and answers it concretely.",
      },
      { type: "h2", text: "Beginner-friendly Budapest sports clubs you can join for free" },
      {
        type: "p",
        text: "Every community below either explicitly states that it welcomes beginners, or runs in a format where a difference in skill level simply isn't an issue. The links go directly to the club's own page, so you don't need to register with us.",
      },
      {
        type: "table",
        headers: ["Club", "Sport", "Cost", "Sign-up required"],
        rows: [
          ["Mozaik Med community run", "Running", "Free", "Details on their social pages"],
          ["Run Crew Budapest", "Running", "Free", "No"],
          ["Bridget Runners Budapest", "Running, for women", "Free", "Yes, on Strava"],
          ["Bikás Park Streetball", "Basketball", "Free", "No"],
          ["Hot Girls Walk Club", "Walking, for women", "Free", "No"],
          ["Budapest Hikers", "Hiking", "21,500-24,000 Ft", "Usually yes"],
          ["Budapest Bike Polo", "Bike polo", "Ask them", "Worth a heads-up"],
          ["PickMeBall Club", "Pickleball", "Court fee", "Yes"],
          ["Budapest Racquet Society", "Tennis", "Court fee", "Yes"],
        ],
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med community run",
            note: "A free community run every Tuesday from 18:00, usually on Margaret Island. They run in several pace groups, so there's no situation where you fall behind and have to catch up. No skill requirement; details are on their social pages.",
            href: "https://mozaikmed.hu/",
          },
          {
            name: "Run Crew Budapest",
            note: "They consider themselves a community first, a running club second, and that order matters a lot as a beginner. They run together, then grab coffee or hit the beach afterward, so if nothing came up during the run, there's still a chance afterward. A relatively young crew, which also means there are no decades-old inner circles.",
            href: "https://www.instagram.com/the_runcrew/",
          },
          {
            name: "Bridget Runners Budapest",
            note: "Budapest's first women-only running club, with group runs set in a monthly calendar, often followed by brunch or a social. Their description specifically markets itself as beginner-friendly, and it's free. If you're worried a mixed club would run too fast as a woman, this is the best starting point.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Bikás Park Streetball",
            note: "Street basketball at the Bikás Park courts, where anyone can join a pickup game. It's beginner-friendly because teams form on the spot and rotate constantly, so joining takes a single sentence. There's no membership fee or sign-up, and you don't need to bring gear.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "Hot Girls Walk Club Budapest",
            note: "A community of women who organize regular group walks in Budapest. Walking is the lowest-barrier form of movement: you don't need to be fit, bring gear or change clothes. If even a running club feels like too much, here you only need to show up.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
          {
            name: "Budapest Hikers",
            note: "An international community that runs monthly guided hikes to spots around Budapest, for every level. Good for beginners because the hike is long, so conversation develops naturally, and because you don't have to plan the route yourself. Hike difficulty is announced in advance, so you can pick one that suits you.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Budapest Bike Polo",
            note: "A bike polo club with weekly practices at the court next to Puskás Aréna. They specifically state that beginners are welcome, which is rare for this sport. Since few people play it here, almost everyone arrived as a beginner at some point, and loaner gear is usually available too.",
            href: "https://www.budapestbikepolo.hu/",
          },
          {
            name: "PickMeBall Club",
            note: "A Budapest pickleball community with regular practices and tournaments for beginners and advanced players alike. Pickleball is still new here, so most participants started recently themselves, which takes a lot of the initial awkwardness off. A racket can usually be borrowed, so you don't need to buy one in advance.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
          {
            name: "Budapest Racquet Society",
            note: "A tennis community that organizes group play and matches at every level, with no home court of its own. You don't have to find a partner and a court yourself: the community pairs people up, which removes the biggest obstacle in tennis.",
            href: "https://www.instagram.com/budapestracquetsociety/",
          },
        ],
      },
      { type: "h2", text: "Which should you start with if you've never been to a sports community?" },
      {
        type: "p",
        text: "Mozaik Med's run or Hot Girls Walk Club, because neither requires advance sign-up, costs nothing, and needs no gear. Once you're past your first visit, it becomes much easier to try a court-based sport too, where you already have to message someone in advance.",
      },
      { type: "h2", text: "What if you're looking for a specific sports partner, not a team?" },
      {
        type: "p",
        text: "Most of the clubs above are group formats: you show up, and the group itself gives you company. But a few sports, tennis, padel, squash, and pickleball among them, don't work that way: instead of joining a group, you need to find one specific person to play against. For these, a sports-partner-finding platform often works better than a club.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "PályaPartner",
            note: "A free Hungarian sports-partner finder where you set your sport, level, and location on your profile and pick from nearby players. It covers seventeen sports, from tennis and padel to running and basketball, and most of its users are in Budapest.",
            href: "https://www.palyapartner.hu/",
          },
          {
            name: "Playtomic",
            note: "An international app focused mainly on padel and tennis: it shows nearby courts and open matches posted by other players that you can join if they're short a fourth or need an opponent. Several Budapest padel clubs are partners, including BUDAPADEL.",
            href: "https://playtomic.com/",
          },
        ],
      },
      {
        type: "p",
        text: "With these apps you coordinate with one specific person for one specific time, without joining a community. If you'd rather have a regular, recurring crowd, stick with the club format instead, like Budapest Racquet Society or PickMeBall Club, where the community handles the matching for you.",
      },
      {
        type: "citation",
        text: "Running Club Check-In: twelve practical tips for welcoming new members to a running club",
        href: "https://runningclubcheckin.com/welcome-new-running-club-members/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is reading the club's description enough to know if it's beginner-friendly?",
            a: "Not necessarily. The description is just a starting point: the tone of recent posts and how they respond to a private message are much more reliable signals of the actual attitude.",
          },
          {
            q: "What if a club doesn't reply to my message?",
            a: "That's not necessarily a bad sign on its own, but if you still get no reply after a follow-up, it's worth looking for a more actively communicating community on our list instead.",
          },
          {
            q: "Are beginner-friendly sports clubs in Budapest free?",
            a: "Outdoor formats usually are: running, walking and street basketball cost nothing. Where a court is needed, like tennis or pickleball, participants usually split the court fee proportionally.",
          },
          {
            q: "Do I need to bring gear to the first session?",
            a: "For running and walking, just shoes. For street basketball, nothing. For pickleball and bike polo there's usually loaner gear, but it's worth checking with the club in advance.",
          },
          {
            q: "Where do I find a specific sports partner, not a team, in Budapest?",
            a: "Through a sports-partner finder app like PályaPartner or Playtomic, where you coordinate directly with one player based on your level and location, instead of joining an entire group.",
          },
        ],
      },
      {
        type: "p",
        text: "The full, category-browsable sports club list is available on Budapesti Közösségek, no registration required.",
      },
    ],
  },
  {
    slug: "budapest-community-directories-for-expats-compared",
    title: "Budapest community-finding sites for expats, compared",
    metaTitle: "Expats in Budapest Facebook group alternatives, compared",
    description:
      "Meetup, Facebook, InterNations or Instagram? A rundown of what you'll find on each platform if you just moved to Budapest and want an English-speaking community.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "If you just moved to Budapest, the hard part is that social life is scattered across five different platforms, each good for something different. On some, people speak English but you have to pay; on others, everything's free but organizing only happens in Hungarian. This list goes through what's worth looking for on each platform.",
      },
      {
        type: "p",
        text: "One important difference from general community-hunting: as a foreigner, language and barrier to entry matter far more than the size of the offering. A twenty-thousand-member Hungarian-language group is worth less than a forty-person one where people also talk to you in English.",
      },
      { type: "h2", text: "What will you find on each platform?" },
      {
        type: "table",
        headers: ["Platform", "Language", "Free?", "What it's actually good for"],
        rows: [
          ["Meetup", "Mostly English", "Browsing yes", "Recurring, weekly events"],
          ["Facebook groups", "Mixed", "Yes", "Practical questions, housing"],
          ["InterNations", "English", "Partially", "More formal networking"],
          ["Instagram", "Mixed", "Yes", "Smaller, informal crews"],
          ["Budapesti Közösségek", "Hungarian interface", "Yes", "Seeing the whole offering in one place"],
        ],
      },
      { type: "h2", text: "The platforms in detail" },
      {
        type: "clublist",
        items: [
          {
            name: "Meetup",
            note: "As a foreigner, this is the most obvious starting point, because most Meetup groups in Budapest already organize in English. Its big advantage is regularity: groups post repeating events, so joining one puts you into a weekly rhythm. The downside is that contact goes through the platform's internal messaging, and many groups have sat inactive for years, so always check when the last event actually happened.",
            href: "https://www.meetup.com/cities/hu/budapest/",
          },
          {
            name: "Facebook groups",
            note: "This is where the crowd, and the noise, is biggest. Budapest expat groups are mainly good for practical questions: renting, admin, finding a doctor, used furniture. Social events get posted here too, but they get lost among fifty other posts a day. Searching for a specific term works better than scrolling. Joining a group is usually just a matter of answering a few questions.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
          {
            name: "InterNations",
            note: "This is the more formal, networking-leaning end of the spectrum. Its events are organized, often held in a bar or restaurant, and mostly attended by working foreigners here for the longer term. If you'd also like to build professional connections, this is the most effective option. If you're after a casual, hobby-based crowd, it can feel expensive and a bit stiff, since a large share of the content is behind a paid membership.",
            href: "https://www.internations.org/budapest-expats",
          },
          {
            name: "Instagram",
            note: "Most small Budapest communities live exclusively here these days. Running clubs, walking crews, board game nights: many have no website or Meetup page, just an Instagram account where the next session gets announced in the stories. It's the freshest source, but also the hardest to search, since you have to hunt by hashtag and nobody archives past events.",
            href: "https://www.instagram.com/explore/tags/budapestcommunity/",
          },
          {
            name: "Budapesti Közösségek",
            note: "This is our own list, and it exists precisely because you'd otherwise have to browse the four platforms above separately. It gathers active Budapest communities by category in one place, each with its own Instagram or website link. The interface is in Hungarian, but many listed communities operate in English, and their description says so. Free, no registration needed.",
            href: "https://www.sociallybudapest.hu/klubok",
          },
        ],
      },
      { type: "h2", text: "Which should you start with if you've been here a week?" },
      {
        type: "p",
        text: "Start with Meetup, because it has the least friction: it's in English, you can see the time, and you can see how many people are going. If two weeks pass and you haven't found anything you like, switch to Instagram, since that's where the smaller, more casual crews are. Save Facebook for practical matters, not for making friends.",
      },
      {
        type: "citation",
        text: "InterNations: Budapest expat community guide",
        href: "https://www.internations.org/budapest-expats",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to speak Hungarian to join a Budapest community?",
            a: "In most cases, no. A large share of language exchange, board game and hiking communities operate in English, and sports communities often don't require much talking at all. The club's own page usually states what language it organizes in.",
          },
          {
            q: "Which platform is cheapest?",
            a: "Facebook, Instagram and Budapesti Közösségek are all free to use. On Meetup, browsing and joining are free, though some events may ask for an on-site contribution. Part of InterNations's content is behind a paid membership.",
          },
          {
            q: "How long does it take to actually get to know someone?",
            a: "Realistically, three or four sessions with the same group. The first time is almost always a bit awkward, the second already brings familiar faces. That's why a recurring event is worth more than a one-off.",
          },
          {
            q: "Is there a free alternative to InterNations in Budapest?",
            a: "Not one that replaces it exactly, since InterNations's format (organized, venue-based networking events) is its own thing. For a free, no-membership way to find a casual, hobby-based crowd instead of a professional-networking one, Meetup and Instagram cover most of the same ground, and Budapesti Közösségek lets you browse what both of those have on offer in one place.",
          },
        ],
      },
    ],
  },
  {
    slug: "sports-you-can-do-alone-in-budapest",
    title: "Sports you can do alone in Budapest: a beginner's guide",
    metaTitle: "Sports you can do alone in Budapest",
    description:
      "Not every sport is equally easy to walk into alone. A sport-by-sport rundown of where you won't stand out as a beginner, and what to bring the first time.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Most advice is about how to choose a community. This guide looks at how easy each sport makes it to show up alone, which varies a lot from sport to sport.",
      },
      {
        type: "p",
        text: "The question to ask is: if you arrive alone, do you need to ask anyone for anything before you can start playing? Where the answer is no, you're in easy territory. Where you need to find a partner or a team, the first visit is harder.",
      },
      { type: "h2", text: "How easy is it to show up alone?" },
      {
        type: "table",
        headers: ["Sport", "Showing up alone", "Gear needed", "Do you need to talk?"],
        rows: [
          ["Running", "Very easy", "Shoes", "Barely"],
          ["Hiking", "Very easy", "Shoes, water", "As much as you want"],
          ["Group walk", "Very easy", "Nothing", "That's the whole point"],
          ["Street basketball", "Easy", "Nothing", "One sentence"],
          ["Pickleball", "Medium", "Can be borrowed", "Yes, need a partner"],
          ["Tennis", "Harder", "Racket", "Yes, need a partner"],
          ["Bike polo", "Medium", "Bike, loaner available", "Yes"],
        ],
      },
      { type: "h2", text: "Running: the lowest barrier to entry" },
      {
        type: "p",
        text: "A running club is the simplest way to start because there's no dead time. You arrive, you set off, and conversation isn't expected while running. If someone falls in beside you, you talk; if not, that's not strange either. Most Budapest running clubs specifically state if they run in multiple pace groups, so you don't need to worry about falling behind.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mozaik Med community run",
            note: "A free community run every Tuesday from 18:00, usually on Margaret Island. No skill requirement and several pace groups, so beginners and experienced runners alike can join: exactly the kind of session you can go to the very first time.",
            href: "https://www.instagram.com/mozaikmed/",
          },
          {
            name: "Run Crew Budapest",
            note: "They consider themselves a community first, a running club second. They run together, then grab coffee or hit the beach afterward, so if you'd still feel like talking after the run, there's a dedicated moment for it.",
            href: "https://www.instagram.com/the_runcrew/",
          },
        ],
      },
      { type: "h2", text: "Hiking and walking: where time works in your favor" },
      {
        type: "p",
        text: "Hiking works well as a beginner activity because it's long. A three-hour hike doesn't have the awkward silence a one-hour program does, simply because there's time for conversation to start naturally. There's also a shared topic on hand, since you're walking the same route together.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Hikers",
            note: "An international community that runs monthly guided hikes to spots around Budapest. They welcome hikers at every level, and since these are guided programs, you don't have to plan the route yourself.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Hot Girls Walk Club Budapest",
            note: "A community of women who organize regular group walks in Budapest. Walking is the lowest-barrier format there is: you don't need gear or fitness, and the conversation is the program.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
        ],
      },
      { type: "h2", text: "Ball sports: here you have to say one sentence" },
      {
        type: "p",
        text: "Street basketball is the most open ball sport, because teams on the court tend to rotate constantly. A single sentence is all it takes to join the next game. Tennis and pickleball, on the other hand, need a partner, so it's worth looking for a community that arranges the pairing for you.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Bikás Park Streetball",
            note: "A street basketball community at the Bikás Park courts, where anyone can join a pickup game. No sign-up and no membership fee, the court is there, and teams form on the spot.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "PickMeBall Club",
            note: "A Budapest pickleball community with regular practices and tournaments for beginners and advanced players alike. Since pickleball is still new here, most participants were beginners themselves not long ago, which takes a lot of the edge off.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
          {
            name: "ChempZ",
            note: "A free court- and match-finder app that helps you find courts and teammates near you for any sport. Useful when you want a specific match on a specific evening, and browsable without an account.",
            href: "https://chempz.hu/",
          },
        ],
      },
      { type: "h2", text: "How much exercise is actually worth doing?" },
      {
        type: "p",
        text: "The World Health Organization recommends at least 150 minutes of moderate-intensity activity per week for adults. That's about two or three community sessions a week, the rhythm most Budapest clubs run on. Going somewhere twice a week covers both your movement and your social needs.",
      },
      {
        type: "citation",
        text: "WHO: recommendations on physical activity",
        href: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
      },
      {
        type: "faq",
        items: [
          {
            q: "Which sport should I start with if I'm really scared to go alone?",
            a: "A group walk or running. Both start the moment you arrive, so there's no standing-around, introduction phase, which is what holds most people back.",
          },
          {
            q: "Do I need to sign up in advance?",
            a: "Depends on the sport. Usually not for outdoor runs or the streetball court, but usually yes for tennis, pickleball and guided hikes, since those need to plan for a court or a headcount.",
          },
          {
            q: "What if I'm really out of shape?",
            a: "Community sessions are relaxed group movement with no workout targets. Most running clubs run multiple pace groups, and hike difficulty is announced in advance. A group walk can be done in essentially any shape.",
          },
        ],
      },
    ],
  },
  {
    slug: "what-budapest-hobby-sports-clubs-actually-offer",
    title: "What do Budapest hobby sports clubs actually offer?",
    metaTitle: "What do Budapest hobby sports clubs offer?",
    description:
      "How much it costs, what to bring, what happens the first time, and what you don't get. Realistic expectations for Budapest hobby sports communities.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-13",
    updatedAt: "2026-09-13",
    body: [
      {
        type: "p",
        text: "A lot of people skip a hobby sports club simply because they have no idea what they're walking into. Do you have to pay? Will there be a coach? Will people laugh if I'm bad at it? This guide goes through what you actually get, and what you don't.",
      },
      {
        type: "p",
        text: "Worth clarifying the starting point: a hobby sports club sits somewhere between a gym and a sports association, which is why it's cheaper and more relaxed than you might expect.",
      },
      { type: "h2", text: "What do you get from a hobby sports club?" },
      {
        type: "list",
        items: [
          "A fixed time and place, so you don't have to organize it yourself",
          "Company, people who show up to the same place at the same time",
          "Low or zero cost, since most communities charge no membership fee",
          "An entry point into a sport you wouldn't try on your own",
          "Often a shared plan after the sport, coffee or a beer",
        ],
      },
      { type: "h2", text: "What don't you get?" },
      {
        type: "list",
        items: [
          "A personalized training plan, since this isn't personal coaching",
          "Guaranteed improvement, since it's not performance-focused",
          "Gear in every case, though many places have loaners",
          "Competition, unless the club specifically says so",
          "A certificate or membership card, since there's usually no formal membership",
        ],
      },
      { type: "h2", text: "How much does it cost?" },
      {
        type: "p",
        text: "A large share of Budapest hobby sports communities are completely free, especially the outdoor formats: running, walking, street basketball, hiking. Where a court is needed, participants usually split the court fee proportionally among themselves. Most places have no membership fee, and where one exists, the club states it on its own page.",
      },
      {
        type: "table",
        headers: ["Type", "Typical cost", "Why"],
        rows: [
          ["Outdoor running, walking", "Free", "No venue cost"],
          ["Street basketball", "Free", "Public court"],
          ["Guided hike", "Free or cost of travel", "The guide is usually a volunteer"],
          ["Court sport", "Split court fee", "The court has to be paid for"],
          ["Board game night", "Whatever you order", "The venue is usually a bar or café"],
        ],
      },
      { type: "h2", text: "What happens the first time?" },
      {
        type: "p",
        text: "The realistic scenario: you arrive, someone says hi, asks your name, and then the session starts. There's no introduction round or skill assessment. Most people won't pay you much special attention, which makes it easier.",
      },
      {
        type: "p",
        text: "The first time is almost always a bit uncomfortable. The second isn't, because you'll already have two familiar faces. That's why it's worth going in planning to try it at least three times before deciding whether it's for you.",
      },
      { type: "h2", text: "Why is it worth looking at more than just the sport?" },
      {
        type: "p",
        text: "Regular, in-person connections have a measurable positive effect on health, and a hobby sports club gives you exactly that: you see the same people every week, with minimal organizing effort. As an adult, that's surprisingly hard to replace any other way.",
      },
      {
        type: "citation",
        text: "Harvard Health: the health benefits of strong relationships",
        href: "https://www.health.harvard.edu/staying-healthy/the-health-benefits-of-strong-relationships",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do you have to pay a membership fee at a Budapest hobby sports club?",
            a: "In most cases, no. Outdoor communities are typically free, and for court sports participants usually split the court fee among themselves. If a club does charge a fee, it states this on its own page.",
          },
          {
            q: "Will there be a coach to show me how it's done?",
            a: "Rarely. A hobby sports club is shared movement without formal training. Someone will usually explain the basics, but don't expect structured instruction. If you need that, look for a dedicated beginner course instead.",
          },
          {
            q: "What if I don't like it?",
            a: "You don't go again. Since most communities have no formal membership and no commitment, you're not giving anything up. That also means you can freely try several in parallel.",
          },
        ],
      },
    ],
  },
  {
    slug: "find-budapest-communities-without-registration",
    title: "How to find a Budapest community without registering?",
    metaTitle: "Budapest communities without registration",
    description:
      "Most community-finding sites require an account. Here's where you can browse without registering, and which Budapest clubs you can reach without an account at all.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "You're looking for a community in Budapest, you click the first result, and you're immediately greeted by a registration form. Email, password, profile picture, interests. By the time you're through, you've lost interest in the whole thing. This guide is about how to avoid that.",
      },
      {
        type: "p",
        text: "Registration costs more than time. A new account means a new database that now holds your email address, and from then on, you get the newsletters too. If all you wanted to know was whether Budapest has a beginner-friendly running club, that's a disproportionate price to pay.",
      },
      { type: "h2", text: "Which platforms require an account?" },
      {
        type: "p",
        text: "It's worth separating two things: whether an account is needed to browse, and whether one is needed to make contact. The two are often not the same.",
      },
      {
        type: "table",
        headers: ["Platform", "Account needed to browse?", "Account needed to contact?"],
        rows: [
          ["Facebook groups", "Usually yes", "Yes"],
          ["Meetup", "Partially, limited", "Yes, to RSVP"],
          ["InterNations", "Partially", "Yes"],
          ["Instagram", "Limited", "Yes, to message"],
          ["Budapesti Közösségek", "No", "Depends on the club's own channel"],
        ],
      },
      {
        type: "p",
        text: "That last row needs a caveat. On our site, browsing needs no account at all. But if a club is only present on Instagram, you'll still need an Instagram account to message them. That's why we've separately gathered the ones where even that isn't necessary.",
      },
      { type: "h2", text: "Why is it better not to have to register?" },
      {
        type: "list",
        items: [
          "Faster, since you can see the whole offering in two minutes, not twenty",
          "You share less personal data with a service you might only use once",
          "You won't get a newsletter from someone you never asked for one",
          "You can check whether it's even right for you before sharing anything about yourself",
          "You don't have to come up with and store a password for yet another place",
        ],
      },
      {
        type: "p",
        text: "It's also a data protection question. European data protection law's data minimization principle says to collect only as much personal data as is strictly necessary for the purpose. Browsing a club list needs none at all.",
      },
      {
        type: "citation",
        text: "GDPR Article 5: the principles of data processing, including data minimization",
        href: "https://gdpr-info.eu/art-5-gdpr/",
      },
      { type: "h2", text: "Budapest communities you can reach without an account" },
      {
        type: "p",
        text: "These have their own website, so you can check out their programs and reach out without needing a social media account either.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Hikers",
            note: "An international hiking community that runs monthly guided hikes to spots around Budapest, for every level. Hike dates and routes are published on their own website and reachable by email too, so the whole process can be done without any social platform.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Túrázók Baráti Köre",
            note: "A hiking association with regular group hikes for every skill level. Their site turakor.hu lists the hiking calendar and the guides' contact info, so you know in advance when they're headed where, and who to reach with a specific question.",
            href: "https://turakor.hu/",
          },
          {
            name: "I Bike Budapest (Kerékpárosklub)",
            note: "A cycling advocacy association since 2002 that runs club evenings, cyclists' breakfasts and member events. Their website is a full news source on Budapest cycling events, and their contact details are public on it too.",
            href: "https://kerekparosklub.hu/",
          },
          {
            name: "Toastmasters Magyarország",
            note: "A network of public speaking and leadership clubs across Budapest and Hungary. Toastmasters.hu lists the clubs and their meeting locations, and at most clubs you can sit in as a guest for one session without registering in advance.",
            href: "https://toastmasters.hu/klubok/",
          },
          {
            name: "ChempZ",
            note: "A free sports court and match finder where you can find courts and teammates near you. Included here specifically because it's browsable without an account, so you can check whether there's a court near you before creating anything.",
            href: "https://chempz.hu/",
          },
          {
            name: "Latinfo",
            note: "A directory of Latin dance events in Budapest: salsa, bachata and other social dance nights in one place. The event calendar is freely browsable, and since you can simply walk into most social dance nights, attending doesn't require signing up in advance either.",
            href: "https://latinfo.hu/events/",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "Thursday evenings on Visegrádi utca in District XIII, with no sign-up and no account needed: you walk in and the game masters seat you at a table. Cancellations are posted on their Facebook page, which you can view without an account.",
            href: "/en/club/anduril-tarsasjatek-klub",
          },
          {
            name: "Diamond Way English meditation",
            note: "Thursdays at 19:00 on Rózsák tere, no advance sign-up. Newcomers should arrive at 18:30 for a short introduction, and times are listed on the centre's own website.",
            href: "/en/club/gyemant-ut-angol-meditacio",
          },
        ],
      },
      { type: "h2", text: "How to search without an account, step by step" },
      {
        type: "list",
        items: [
          "Browse by category and narrow down to what interests you",
          "Check the club's description for what language it operates in and whether there's a skill requirement",
          "Check whether it has its own website, since then you can message them without an account",
          "If it's only on Instagram, decide whether the account is worth it, or look for an alternative",
          "Don't sign up anywhere for the first session, just go and see",
        ],
      },
      { type: "h2", text: "Who is this approach for?" },
      {
        type: "p",
        text: "Mainly for anyone who's just arrived in the city and is still getting oriented. For newly arrived foreigners, digital nomads, and for Budapest locals who'd like to get back into community life after years away. In each case, it helps to see the offering first and only commit to something afterward.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I really not need to register to use Budapesti Közösségek?",
            a: "No. The whole list is browsable and searchable without an account, and we don't even ask for an email address. If a club is only reachable on Instagram, though, you will need an Instagram account to message them, since that's their own channel.",
          },
          {
            q: "Is it free too, or just registration-free?",
            a: "Both. Browsing is free, and it's free for a club to get listed too. Most listed communities also charge no membership fee, and where one exists, the club states it on its own page.",
          },
          {
            q: "Does it work in English if I don't speak Hungarian?",
            a: "The interface is in Hungarian, but many listed communities operate in English, and their description says so. A large share of language exchange, board game and hiking communities specifically expect an international crowd.",
          },
          {
            q: "How do I know if a club is still active?",
            a: "Every club has its own Instagram or website link. That's where you can see when they last posted, which is the most reliable signal. We keep the list updated continuously, but the club's own channel is always more current.",
          },
        ],
      },
    ],
  },
  {
    slug: "hiking-clubs-in-budapest-for-beginners",
    title: "Hiking clubs in Budapest: where to join if you're a beginner?",
    metaTitle: "Hiking clubs in Budapest for beginners",
    description:
      "Four Budapest hiking communities where you can join guided hikes at every level, plus what to bring the first time and how to pick a difficulty.",
    kind: "listicle",
    category: "Túra / Természetjárás",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "Hiking is one of the easiest ways to join a group alone. It lasts for hours, there's always something to walk toward and talk about, and nobody notices if you're quiet for the first thirty minutes. As a beginner, that matters a lot.",
      },
      {
        type: "p",
        text: "Another advantage: starting from Budapest, plenty of routes are reachable by public transport. You don't need a car, and you don't need to give up a whole day if you don't want to. The Buda hills are part of the city itself.",
      },
      { type: "h2", text: "Budapest hiking communities you can join as a beginner" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Hikers",
            note: "An international community that runs monthly guided hikes to scenic spots around Budapest. They welcome hikers at every level, and since these are guided programs, you don't have to read a map or plan a route yourself. Communication happens in English, so it's a good choice even if you don't speak Hungarian. Dates and meeting points are published on their own website.",
            href: "https://budapesthikers.com/",
          },
          {
            name: "Túrázók Baráti Köre",
            note: "A hiking association with regular group hikes for every skill level. Turakor.hu has the hiking calendar up, so you can see weeks ahead who's heading where and who leads a given hike. Running as an association makes it more structured than a loose group of friends, which as a beginner is actually an advantage: you know what to expect and who to ask.",
            href: "https://turakor.hu/",
          },
          {
            name: "Just Connect",
            note: "An offline event series that brings open people together through mountain hikes and casual meetups. Here the hike is mainly an excuse to meet people, so if meeting people is your main goal, this is the best fit on the list. Their programs are advertised on their own site and on Instagram.",
            href: "https://justconnect.hu/",
          },
          {
            name: "Gradient Hiking",
            note: "A volunteer-run hiking group heading out roughly every one to two weeks at weekends to the Pilis, Börzsöny or Buda Hills. Difficulty varies from easy walks to 20+ km routes with serious climbing, so always check the distance in the listing. In summer there are sunset night hikes from Normafa too. Free to join; you only pay for public transport. Hikes are posted on Meetup and run in English.",
            href: "https://www.meetup.com/gradient-hiking/",
          },
        ],
      },
      { type: "h2", text: "What should you bring on your first hike?" },
      {
        type: "list",
        items: [
          "Hiking boots or trainers with a reliable sole, the Buda hills are rocky",
          "At least a liter and a half of water, more in summer",
          "Layered clothing, since it's always colder up in the hills than in the city",
          "A snack, since stopping to eat is nothing to be shy about",
          "A charged phone, for the map and for staying in touch",
        ],
      },
      { type: "h2", text: "How do you know a hike won't be too hard?" },
      {
        type: "p",
        text: "Most communities state the distance and elevation gain in advance. Distance alone says little, elevation gain says much more. As a beginner, hikes under ten kilometers and under 300 meters of elevation gain are the safe bet.",
      },
      {
        type: "p",
        text: "If you're unsure, message the organizer. A good hike leader will be happy to answer, and will honestly tell you if a given route isn't for beginners. You can also check routes in advance in the Hungarian Hiking Association's map database.",
      },
      {
        type: "citation",
        text: "Természetjáró (Hungarian, Hungarian Hiking Association's trail database)",
        href: "https://www.termeszetjaro.hu/",
      },
      { type: "h2", text: "Hiking association or casual group?" },
      {
        type: "p",
        text: "Budapest hiking communities fall into two broad groups. One is the hiking associations: mostly member organisations of the Hungarian Hiking Association (MTSZ), with a regular hike calendar, trained hike leaders and often decades of history. The other is casual groups organised online, for example on Meetup or Facebook, where there is no membership and you simply sign up for a given hike.",
      },
      {
        type: "list",
        items: [
          "Association: predictable programmes, experienced leaders, an older and more mixed crowd, sometimes an annual fee that also brings discounts; usually in Hungarian",
          "Casual group: try it with no commitment, typically a younger and often English-speaking crowd, but programmes depend more on the organiser",
          "As a beginner a casual group is the lower threshold; if you want to hike regularly, an association is the more stable community in the long run",
        ],
      },
      {
        type: "p",
        text: "To find an association near you, the MTSZ member organisation map lets you browse by district and town. Kéktúrázás Napja (National Blue Trail Day) is also a good way to try it: free guided hikes start on sections of the National Blue Trail across the country, and in 2026 about 3,800 people registered for 143 guided sections.",
      },
      {
        type: "citation",
        text: "Hungarian Hiking Association: member organisation map (Hungarian)",
        href: "https://www.mtsz.org/tagszervezetek",
      },
      {
        type: "citation",
        text: "MTSZ: Kéktúrázás Napja participants walked 50,000 km in one day (Hungarian)",
        href: "https://www.mtsz.org/hir/egy-nap-alatt-50-ezer-km-t-gyalogoltak-a-kekturazas-napjanak-resztvevoi",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do you have to pay for a Budapest hiking community's hike?",
            a: "Leading a hike is usually free, since the guides are volunteers. Any cost that comes up is the travel there, so typically a public transport ticket or pass.",
          },
          {
            q: "Do I need to sign up in advance?",
            a: "Usually yes for guided hikes, because organizers want to know the headcount. That's typically a short message or a form, not a complicated registration.",
          },
          {
            q: "What if I can't keep up the pace?",
            a: "Well-organized hikes have a sweep person at the back, and nobody gets left behind. If that matters to you, ask in advance, since not every group works that way.",
          },
          {
            q: "Can I go alone, or do I need to bring someone?",
            a: "You can go alone, and in fact a large share of participants arrive alone. Because of its length, hiking is one of the easiest community activities to take on solo.",
          },
        ],
      },
    ],
  },
  {
    slug: "womens-communities-in-budapest",
    title: "Women's communities in Budapest: 4 groups where it's easy to meet people",
    metaTitle: "Women's communities in Budapest",
    description:
      "Group walks, running, conversation evenings. Four Budapest women's communities you can join alone, each with a direct link.",
    kind: "listicle",
    category: "Női közösség",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Making friends as an adult is harder than anyone admits. After school and university, the setting where you see the same people every week disappears, and from then on meeting people becomes a deliberate decision. Women's communities are built precisely around that gap.",
      },
      {
        type: "p",
        text: "In these groups, meeting people matters more than the activity. The walk or the run gives you a reason to meet at a specific time and place.",
      },
      { type: "h2", text: "Budapest women's communities you can join alone" },
      {
        type: "clublist",
        items: [
          {
            name: "Hot Girls Walk Club Budapest",
            note: "A community of women who organize regular group walks in Budapest. This is the lowest-barrier format on the whole list: no fitness, gear or changing clothes required, and there's no introduction round either. You set off together, and the conversation takes care of itself. If you've never gone to a community event alone before, this is the best first step.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
          {
            name: "SocialGirlsBudapest",
            note: "A women's community in Budapest with the explicit goal of forming meaningful friendships between like-minded people. It isn't built around one activity, so the programs vary. Best choice if you're looking for people more than for a hobby.",
            href: "https://www.instagram.com/socialgirlsbudapest/",
          },
          {
            name: "Bridget Runners Budapest",
            note: "Budapest's first women-only running club, with group runs set in a monthly calendar, often followed by brunch or a social. Their description markets itself as beginner-friendly, and it's free. The shared meal after running leaves time to talk before everyone heads home.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Feminista Meetup Budapest",
            note: "Feminist community meetups where attendees can talk and connect with each other. This is the most conversation-centered of the four, so if you'd rather connect over topics than while moving, this is the format for you. Events are advertised on Instagram.",
            href: "https://www.instagram.com/feministameetup/",
          },
        ],
      },
      { type: "h2", text: "Which one should you pick?" },
      {
        type: "table",
        headers: ["Community", "Format", "Movement required?", "Best for"],
        rows: [
          ["Hot Girls Walk Club", "Group walk", "Minimal", "Someone just starting out"],
          ["SocialGirlsBudapest", "Mixed programs", "No", "Someone looking for friends"],
          ["Bridget Runners", "Running plus brunch", "Yes", "Someone who'd also like to move"],
          ["Feminista Meetup", "Conversation", "No", "Someone who connects over topics"],
        ],
      },
      { type: "h2", text: "Why is it easier to join a women's community?" },
      {
        type: "p",
        text: "For a lot of people, the stakes are simply lower. There's no dating dynamic in the room, no evaluation happening, and much of the group is there for the same reason you are: looking for new people. That means you're not the only new face.",
      },
      {
        type: "p",
        text: "Chronic loneliness is a measurable health risk, and research suggests one of the most effective remedies is regular, low-stakes, in-person contact. A weekly walk provides that.",
      },
      {
        type: "citation",
        text: "American Psychological Association: the effects of loneliness and social isolation",
        href: "https://www.apa.org/monitor/2023/06/cover-story-loneliness-epidemic",
      },
      {
        type: "faq",
        items: [
          {
            q: "Can I go to a women's community event alone?",
            a: "Yes, and in fact most participants arrive alone. These communities exist specifically so there's somewhere to go by yourself, so you don't need to bring a friend along.",
          },
          {
            q: "Do I have to pay to participate?",
            a: "The programs listed here are typically free. Where there's a shared meal, you pay for your own order, nothing else.",
          },
          {
            q: "What if I don't know anyone and don't know what to say?",
            a: "That's exactly why the walking and running formats work well: you don't have to talk constantly while moving, and silence isn't awkward either. The first time is almost always a little uncomfortable, the second already brings a familiar face.",
          },
        ],
      },
    ],
  },
  {
    slug: "book-clubs-in-budapest",
    title: "Book clubs in Budapest: where do you find fellow readers?",
    metaTitle: "Book clubs in Budapest",
    description:
      "How a book club works, what to expect the first time, and which Budapest reading circles you can join right now.",
    kind: "guide",
    category: "Könyvklub",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-29",
    body: [
      {
        type: "p",
        text: "Unlike at most communities, at a book club you know exactly what you'll be talking about in advance. You don't have to hunt for a conversation topic, because the topic is already set. For a lot of people, that's the safety net that makes showing up for the first time possible at all.",
      },
      {
        type: "p",
        text: "The other advantage is the rhythm. Most clubs meet once a month, which is rare enough to fit into anyone's calendar, and regular enough that you'll get to know the others within a few months.",
      },
      { type: "h2", text: "How does a book club work?" },
      {
        type: "p",
        text: "The club announces the next book in advance, typically four to six weeks before the meeting. At the agreed time you gather at a café or a library, and someone kicks off the discussion with a few questions. There's no quiz and no right answer.",
      },
      {
        type: "p",
        text: "If you haven't finished the book, you can still come. Most clubs say so explicitly. It's worse to skip than to show up having only read half, because the latter is at least a conversation.",
      },
      { type: "h2", text: "Budapest book clubs you can join" },
      {
        type: "clublist",
        items: [
          {
            name: "Unicorn Book Club",
            note: "A monthly book club built around non-fiction and self-development books, with a guest talk and small-group discussion. It's a ticketed event, from 3,990 Ft. That focus is rare, since most book clubs deal with fiction, so if you'd like to read non-fiction or professional books in company, this is where you'll find fellow readers. They have their own website, so contacting them doesn't require a social media account.",
            href: "https://unicornbookclub.hu/",
          },
          {
            name: "Könyvklub Budapesten",
            note: "A reading corner for book lovers, with shared discussions and recommendations. A looser, less formal setup, which is good if you don't want to commit to a mandatory monthly read and just want to meet people who love reading. Sessions and recommendations are advertised on Instagram.",
            href: "https://www.instagram.com/budapestolvasosarok/",
          },
          {
            name: "Budapest Silent Book Club",
            note: "A club with no assigned reading: everyone brings their own book, and after a short round of introductions you read together in silence for about an hour, then chat if you like. A good entry point if a classic book club's deadline puts you off. They hold several sessions a month in English and in Hungarian, including at the central Szabó Ervin Library and the Körút Library. Free, with advance sign-up on Meetup.",
            href: "https://www.meetup.com/budapest-silent-book-club/",
          },
          {
            name: "Sci-fi és fantasy könyvklub csajoknak",
            note: "A monthly book club, usually on a Saturday afternoon, discussing one sci-fi or fantasy author at a time, at rotating tea houses and cafés. It's aimed specifically at women, since the genre's fan scene is heavily male. You can come even if you haven't read the book; there's no participation fee, and you sign up on Meetup. It runs mostly in Hungarian.",
            href: "https://www.meetup.com/scifi-es-fantasy-konyvklub-csajoknak/",
          },
          {
            name: "Közkincs English Book Club",
            note: "A monthly English-language book club on the last Wednesday of the month at 19:00, at Közkincs Library on Rákóczi út in District VIII, reading fiction and non-fiction from around the world. You don't need to have finished the book to take part. It's worth asking in advance about any participation fee.",
            href: "https://www.meetup.com/kozkincs-english-book-club/",
          },
          {
            name: "Feminista Meetup Budapest",
            note: "A feminist community that began as a book club in 2023 and now runs as a book and film club at Közkincs Library, in English. A good fit if you'd like to talk about social issues alongside shared reading. Sessions are announced on Instagram.",
            href: "/en/club/feminista-meetup-budapest",
          },
        ],
      },
      {
        type: "p",
        text: "Many Budapest book clubs are closed circles of friends that don't advertise publicly, so the list above isn't complete. If you know one that's open to new members, let us know and we'll add it. If the silent format appeals, our [What is a Silent Book Club? post](/en/blog/what-is-a-silent-book-club) explains it in detail.",
      },
      { type: "h2", text: "What if you can't find one for you?" },
      {
        type: "p",
        text: "Start one. A book club is one of the easiest community formats to launch, since it needs no venue, gear or money. You need a café, a book, and three people. Our How to start a book club in Budapest post has the full step-by-step guide; in short:",
      },
      {
        type: "list",
        items: [
          "Pick a book yourself, don't ask everyone in advance, since that never leads to a decision",
          "Set a date four weeks out, so there's time to read",
          "Book a table for six at a quieter café",
          "Write down three or four questions to kick off the conversation",
          "Agree on the next book and date right at the end of the meeting",
        ],
      },
      {
        type: "p",
        text: "Reading in a social format also contributes to mental wellbeing. The UK's Reading Agency has built its programs around this for years.",
      },
      {
        type: "citation",
        text: "The Reading Agency: the benefits of reading and shared reading",
        href: "https://readingagency.org.uk/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to read the book in advance?",
            a: "It's good if you do, but it's not a requirement. Most Budapest book clubs specifically say you can come having read half, or even not at all, especially if it's your first time joining.",
          },
          {
            q: "Does a book club cost money?",
            a: "At most open Budapest book clubs taking part is free, though a few are ticketed, such as Unicorn Book Club. Beyond that, the cost is the book and the coffee you order on site, and you can borrow the book from a library.",
          },
          {
            q: "Is there an English-language book club in Budapest?",
            a: "Yes, several clubs read English-language books and discuss in English. The club's own page usually states which language the discussion happens in, worth checking before joining.",
          },
        ],
      },
    ],
  },
  {
    slug: "startup-and-tech-communities-in-budapest",
    title: "Startup and tech communities in Budapest: where's worth going?",
    metaTitle: "Startup and tech meetups in Budapest: First Monday, DevBP, AI",
    description:
      "Which Budapest startup and tech meetup is worth attending, what to expect as a curious newcomer, and how to network without it feeling awkward.",
    kind: "guide",
    category: "Startup / Tech",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Budapest's startup and tech scene is small enough that a handful of recurring events will introduce you to most of it. The hard part is knowing which events those are.",
      },
      {
        type: "p",
        text: "Another common misconception is that these are only worth attending as a founder or an engineer. Most meetups are open to the curious too, and nobody asks what you do for a living.",
      },
      { type: "h2", text: "Where should you go in Budapest?" },
      {
        type: "clublist",
        items: [
          {
            name: "Startup Hungary",
            note: "A founder-led community that runs over fifty events a year for the Hungarian startup scene. The First Monday series, workshops and founder dinners each bring a different crowd, so it's worth checking which format suits you. If you want a single place to see who's active in the local scene, start here.",
            href: "https://www.startuphungary.io/",
          },
          {
            name: "AI Meetup Budapest",
            note: "A monthly AI meetup where practitioners and the curious share what they're working on. The monthly rhythm makes it easy to fit into your calendar, and since the field moves fast, there's always something new to hear. You can sit in as a curious newcomer too, you don't need to be an engineer.",
            href: "https://aimeetup.hu/",
          },
          {
            name: "Budapest Digital Nomads",
            note: "A digital nomad group, though a large share of its members work in IT or run an online business. Job leads, housing and regular social events all run through it. Useful if you've arrived as a foreigner and are looking for both professional and personal connections at once.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
          {
            name: "DevBP",
            note: "A monthly, English-language software engineering meetup: two talks per evening, for example on the developer job market or building AI products, then informal networking. The venue rotates between Budapest tech company offices. If you're a developer who wants a technical crowd, this is the most focused option. Free, but places are limited, so sign up in advance on Meetup.",
            href: "https://www.meetup.com/devbp-meetup/",
          },
        ],
      },
      { type: "h2", text: "Regular tech meetups in Budapest" },
      {
        type: "table",
        headers: ["Event", "How often", "Venue", "Entry"],
        rows: [
          ["Startup Hungary: First Monday", "Monthly, early in the month, 18:00", "Create26, Király utca 26, District VI", "Ticketed, on Luma"],
          ["DevBP", "Roughly monthly, weekdays 17:30", "Rotating tech company offices, Districts V and VI", "Free, on Meetup"],
          ["Applied AI Budapest", "Every few months, 18:00", "Puzl CowOrKing, District III", "Free, on Meetup"],
          ["GDG Budapest (Google Developer Group)", "Every 1-2 months", "Varies, e.g. BME, District XI", "Free, on Meetup"],
          ["ProductTank Budapest", "3-4 times a year, 18:00", "Wise, Váci út 80, District XIII", "Free, on Meetup"],
          ["PyLadies Budapest", "Every 1-2 months, 18:00", "Starschema, Váci út 99, District XIII", "Free, on Meetup"],
        ],
      },
      {
        type: "p",
        text: "Despite the name, First Monday isn't always on a Monday or in the first days of the month: in 2026 one edition was on Tuesday 15 September. Dates are published on Startup Hungary's Luma calendar, and tickets are cheaper for startups and curious visitors than for investors. Startup Hungary also runs a free AI hackathon at Create26 from 4 to 6 December, with applications open until 30 November. Applied AI Budapest meets next on 21 January 2027.",
      },
      {
        type: "citation",
        text: "Startup Hungary: events on Luma",
        href: "https://luma.com/startup-hungary-events",
      },
      { type: "h2", text: "What should you expect at your first meetup?" },
      {
        type: "p",
        text: "The typical setup: arrival and mingling, one or two short talks, then more casual conversation again. You don't need to do anything during the talk, which as a beginner is reassuring, since there's a good hour where you can just sit and listen.",
      },
      {
        type: "p",
        text: "The most useful part is the last stretch. That's where it's decided whether you meet someone, and that's usually when most people head home, because it's uncomfortable. If you do one thing well, stay another twenty minutes.",
      },
      { type: "h2", text: "How do you start a conversation without it feeling like awkward networking?" },
      {
        type: "list",
        items: [
          "Ask about the talk, not about the other person's job, since everyone says the same thing about that",
          "Join a group of three, not two, since there's room for a fourth",
          "Say it's your first time, since that usually triggers helpfulness",
          "Don't hand out business cards, ask a follow-up question about something they said instead",
          "One good conversation is worth more than ten introductions",
        ],
      },
      {
        type: "p",
        text: "It's worth knowing that the Hungarian startup scene is also trackable through public data on funding and company counts. If you're interested in who to look out for from a business angle, you can prepare in advance from these.",
      },
      {
        type: "citation",
        text: "Dealroom: data on the Hungarian startup ecosystem",
        href: "https://www.dealroom.co/guides/hungary",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is First Monday in Budapest?",
            a: "Startup Hungary's monthly evening for founders, investors and anyone curious: usually a fireside chat with a well-known founder or investor, Q&A, then networking. It starts at 18:00 at Create26 (Király utca 26, District VI), runs in English, and tickets are sold on Luma.",
          },
          {
            q: "Are there free tech meetups in Budapest?",
            a: "Yes. DevBP, Applied AI Budapest, GDG Budapest, ProductTank Budapest and PyLadies Budapest are free, but you need to RSVP on Meetup because places are limited.",
          },
          {
            q: "Do I need to be an engineer or a founder to attend?",
            a: "No. Most Budapest startup and tech meetups are open to the curious too. Nobody checks your background, and a large share of attendees are there to learn themselves.",
          },
          {
            q: "Are these events free?",
            a: "Community meetups are usually free or cost a nominal amount. Bigger conferences are paid events, which we don't count as community sessions.",
          },
          {
            q: "What language do they run in?",
            a: "It varies. AI Meetup and several internationally attended events run in English, others in Hungarian. The event description usually states the primary language.",
          },
          {
            q: "Should I go alone, or bring someone?",
            a: "Go alone. If you arrive with someone you know, you'll likely spend the whole time talking to each other, missing exactly what you came for.",
          },
        ],
      },
    ],
  },
  {
    slug: "dance-communities-in-budapest",
    title: "Social dance in Budapest: salsa, swing, tango and folk dance, no partner needed",
    metaTitle: "Social dance in Budapest: where to dance without a partner",
    description:
      "Social dance in Budapest: weekly dance nights from salsa to swing, tango and folk dance houses, with times. How to go alone, what to wear and what to do on your first night.",
    kind: "guide",
    category: "Tánc",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Most people skip a dance night because they assume you have to arrive as a couple. In social dance you rotate partners on the floor, so arriving without a partner is the norm.",
      },
      {
        type: "p",
        text: "From a community angle this helps a lot: in a single evening you exchange a few words with ten different people, and no single conversation has to carry the night. The dance itself provides the frame.",
      },
      { type: "h2", text: "Where do you find social dance nights in Budapest?" },
      {
        type: "clublist",
        items: [
          { name: "Latinfo", href: "/en/club/latinfo", note: "The calendar of Budapest's Latin dance scene: salsa, bachata, kizomba and zouk parties, practice nights and classes, several times a week. Filter by style, DJ and teacher." },
          { name: "PepitaKlub Monday swing night", href: "/en/club/pepitaklub-swing-party", note: "Lindy Hop, Balboa, Solo Jazz and Charleston every Monday from 19:30, with beginner-friendly nights and a monthly live band." },
          { name: "Milonga del Angel", href: "/en/club/milonga-del-angel", note: "Argentine tango milonga with live music on Tuesday evenings from 21:00 in District VIII, best once you know the basics." },
          { name: "Fonó Wednesday folk dance house", href: "/en/club/fono-szerda-tanchaz", note: "Hungarian folk dance house every Wednesday from 19:00 with a beginner class, rotating partners and live music." },
          { name: "Hungarian Heritage House folk dance house", href: "/en/club/hagyomanyok-haza-tanchaz", note: "Saturday evening beginner folk dance house on Corvin tér, restarting on 23 January 2027 after a December break." },
          { name: "Saturday Dance Class (women)", href: "/en/club/saturday-dance-class-women-leticia", note: "Brazilian dance and fitdance for women on Saturdays in District IX." },
        ],
      },
      { type: "h2", text: "Weekly dance calendar" },
      {
        type: "table",
        headers: ["Day", "Style", "Where", "For beginners?"],
        rows: [
          ["Monday 19:30", "Swing (PepitaKlub)", "Venue on their website", "Yes, with beginner-friendly nights"],
          ["Tuesday 21:00", "Argentine tango (Milonga del Angel)", "Art's Harmony Studio, District VIII", "Better after a few lessons"],
          ["Wednesday 19:00", "Folk dance (Fonó)", "Fonó, District XI", "Yes, with a beginner class"],
          ["Saturday 19:00", "Folk dance (Heritage House)", "Corvin tér, District I", "Yes, from January"],
          ["Several times a week", "Salsa, bachata, kizomba (Latinfo calendar)", "Varies", "Many parties start with a beginner class"],
        ],
      },
      {
        type: "p",
        text: "Budapest's dance scene is mostly event-based: people go to dance nights rather than join a fixed club. For Latin dances the Latinfo calendar is the best starting point, while swing, tango and folk dance each have the same fixed night every week.",
      },
      { type: "h2", text: "What happens at a social dance night?" },
      {
        type: "p",
        text: "The typical setup: a beginner lesson starts at eight in the evening covering the basic steps, then from nine the music plays and it's open dancing. The beginner lesson is the most important part if it's your first time, because it means you're not starting from zero afterward.",
      },
      {
        type: "p",
        text: "Asking for a dance goes both ways, so as a woman you don't have to wait for someone to come to you either. Turning someone down is also completely fine, and nobody takes offense.",
      },
      { type: "h2", text: "What should you bring and wear?" },
      {
        type: "list",
        items: [
          "Comfortable shoes with a smooth sole you can turn in, not rubber-soled trainers",
          "A spare shirt, since you'll want one after two hours of dancing",
          "Deodorant, this isn't a courtesy here, it's the baseline",
          "A water bottle, since queuing at the bar takes time",
          "Nothing else, dance needs no equipment",
        ],
      },
      {
        type: "p",
        text: "Dance builds stamina and coordination, and you do it with other people. Australia's state health guide lists its social benefits alongside the physical ones.",
      },
      {
        type: "citation",
        text: "Better Health Channel: the health and social benefits of dance",
        href: "https://www.betterhealth.vic.gov.au/health/healthyliving/dance-health-benefits",
      },
      {
        type: "faq",
        items: [
          {
            q: "Can I go to a dance night alone?",
            a: "Yes, and a large share of attendees arrive alone. The social dance format is specifically built around rotating partners on the floor, so arriving alone isn't a disadvantage.",
          },
          {
            q: "Do I need prior dance experience?",
            a: "No. Most events start with a beginner lesson covering the basic steps. If you arrive in time for that, you'll be able to manage for the rest of the evening.",
          },
          {
            q: "How much does a night like this cost?",
            a: "Usually the price of a cover charge, which includes the beginner lesson. This is generally cheaper than a dance school membership, since you pay per session.",
          },
        ],
      },
    ],
  },
  {
    slug: "digital-nomad-communities-in-budapest",
    title: "Digital nomad communities in Budapest: where do you find company?",
    metaTitle: "Digital nomad communities in Budapest",
    description:
      "Come to Budapest to work for a few months? Here's where to quickly find company, coworking spots, and practical help settling in.",
    kind: "guide",
    category: "Networking / Digitális Nomád",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    body: [
      {
        type: "p",
        text: "If you've come to Budapest to work for just a few months, you don't have time to slowly integrate somewhere. The classic advice, go to the same place regularly for six months, simply doesn't apply here.",
      },
      {
        type: "p",
        text: "That's why digital nomad communities work differently from the rest. The event calendar is denser, entry is faster, and they cover practical questions as well as the social side.",
      },
      { type: "h2", text: "Where should you start?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Digital Nomads",
            note: "A Facebook community for digital nomads, where housing and job searches happen alongside regular social event organizing. Because it covers all three, it gives you company and also makes the first weeks after moving easier. Once you've joined, it's worth using the group's search for a specific question, since it gets lost in the daily flow of posts otherwise.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
        ],
      },
      {
        type: "p",
        text: "This category currently has one entry on our list, but that doesn't mean it's all there is. Most nomad communities simply organize as closed groups or through private messages, and don't advertise themselves publicly.",
      },
      { type: "h2", text: "What other communities might be worth considering?" },
      {
        type: "p",
        text: "It's worth looking beyond the strictly \"nomad\" label. Language exchange evenings and startup meetups draw largely the same crowd: international, mobile, English-speaking people. Looking there too will give you a much bigger pool to draw from.",
      },
      {
        type: "list",
        items: [
          "Language exchange evenings, where the crowd rotates weekly",
          "Startup and tech meetups, where many people are also here temporarily",
          "Coworking space social events, which are often only advertised locally",
          "Hiking communities, if a weekend day suits you better than an evening",
          "English-language board game nights, where language isn't a barrier",
        ],
      },
      { type: "h2", text: "The practical part: what should you know about your residency status?" },
      {
        type: "p",
        text: "Hungary offers a separate residence permit for remote workers who are third-country nationals, often referred to as the White Card. Conditions change from time to time, so always check this from an official source, not a forum post.",
      },
      {
        type: "p",
        text: "This isn't relevant for EU citizens, who need a registration certificate for longer stays instead. For both procedures, the immigration office's website is the authoritative source.",
      },
      {
        type: "citation",
        text: "National Directorate-General for Aliens Policing (Hungarian government site, Hungarian): residence permits",
        href: "https://oif.gov.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "How long does it take to find company in Budapest?",
            a: "If you go to two events a week, you'll typically have familiar faces within three or four weeks. That requires going back to the same events, though, not always trying a new one.",
          },
          {
            q: "Is English enough, or do I need Hungarian?",
            a: "English is enough in Budapest's internationally-oriented communities. Language exchange, board games, tech meetups and several hiking communities all operate in English.",
          },
          {
            q: "Where should I work if I don't want to always sit in a café?",
            a: "Most coworking spaces offer day passes too, not just monthly memberships. That's useful because it lets you try out the community at different spots before committing.",
          },
        ],
      },
    ],
  },
  {
    slug: "meditation-communities-in-budapest-for-beginners",
    title: "Meditation communities in Budapest for beginners",
    metaTitle: "Meditation communities in Budapest",
    description:
      "Meditation and self-development groups in Budapest where you can start with zero experience and no religious commitment.",
    kind: "guide",
    category: "Meditáció / Spiritualitás",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Many people avoid trying a meditation group because they assume it means joining some kind of organization, or that there'll be a religious expectation. That fear is understandable, and it's exactly why most Budapest groups go out of their way to say they're independent.",
      },
      {
        type: "p",
        text: "Another common misconception is that you have to learn to meditate at home first before you're allowed to go to a group. It's actually easier the other way around: it's much simpler to start in a group, because there's structure and guidance.",
      },
      {
        type: "p",
        text: "We cover the two independent self-development communities (Budapest Personal Growth Meetup and Artemis Compass) club by club in our [Yoga and meditation in Budapest for beginners post](/en/blog/yoga-meditation-communities-budapest-for-beginners). Here we recommend one weekly meditation with a fixed time, then look at the styles you'll come across and what to expect if you're going to your very first session.",
      },
      { type: "h2", text: "Where can you start this week?" },
      {
        type: "clublist",
        items: [
          {
            name: "Diamond Way English meditation",
            note: "The Diamond Way Buddhist Centre's guided meditation, every Thursday at 19:00 on Rózsák tere in District VII, in English. After a short introduction you meditate together for 30-40 minutes, and newcomers can arrive at 18:30 for a brief orientation. It's a Buddhist centre, but anyone can come, and nobody is expected to join anything. Free.",
            href: "https://www.buddhizmusma.hu/english-meditation",
          },
        ],
      },
      { type: "h2", text: "What meditation styles will you meet in a Budapest group?" },
      {
        type: "list",
        items: [
          "Mindfulness: you focus on your breath or bodily sensations and gently come back when your mind wanders. This is the most common beginner format.",
          "Guided visualisation: the leader talks you through an imagined journey or situation, which needs less independent concentration than sitting in silence.",
          "Breath-focused practice: built on specific breathing techniques, often in shorter, more intense blocks.",
          "Movement meditation: walking, stretching or a simple sequence of movements, for people who find it hard to switch off while sitting still.",
        ],
      },
      { type: "h2", text: "What should you expect the first time?" },
      {
        type: "p",
        text: "A typical group session starts with a short introduction, then a guided practice, usually ten to twenty minutes long. Afterward there's often a round where you can share how it went, but this is never mandatory.",
      },
      {
        type: "p",
        text: "If your mind wanders the entire first time, that's normal. The practice is noticing you've drifted and coming back.",
      },
      { type: "h2", text: "What does a group give you that an app doesn't?" },
      {
        type: "list",
        items: [
          "A fixed time, so you don't keep putting it off day after day",
          "Guidance you can ask questions of in real time, not a pre-recorded voice",
          "People who are dealing with the same thing, which is reassuring on its own",
          "Twenty minutes you can't be interrupted from, since you can't check your phone during it",
        ],
      },
      {
        type: "p",
        text: "Several health services officially recommend mindfulness practice for stress management. The UK's NHS maintains a dedicated guide to it.",
      },
      {
        type: "citation",
        text: "NHS: a guide to practicing mindfulness",
        href: "https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to accept a particular belief or worldview?",
            a: "No. The self-development groups are specifically independent, and Diamond Way is a Buddhist centre, but anyone can attend its meditation sessions without joining anything. Here, meditation is a practice you can do whatever your beliefs.",
          },
          {
            q: "Do I need prior experience?",
            a: "No. Guided group practices are actually the easiest for beginners, because you're not the one holding the structure. Many people start exactly in a group.",
          },
          {
            q: "What should I bring?",
            a: "Comfortable clothes and nothing else. The venue usually provides a cushion or chair, and for outdoor programs it's worth dressing for the weather.",
          },
        ],
      },
    ],
  },
  {
    slug: "lgbtq-communities-in-budapest",
    title: "LGBTQ+ communities in Budapest: where do you find a safe space?",
    metaTitle: "LGBTQ+ communities in Budapest",
    description:
      "Where to find welcoming community events in Budapest, what to know in advance, and where to turn if you need more than company.",
    kind: "guide",
    category: "LMBTQ+ Közösség",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Most community-finding advice assumes the hard part is courage. As an LGBTQ+ person, though, the question is often where you won't have to explain yourself, and where the evening centers on a shared activity instead of introductions.",
      },
      {
        type: "p",
        text: "The number of publicly advertised, open LGBTQ+ communities in Budapest isn't large, so we won't promise a long list. What we do know, we're giving you precisely, and only groups that are free or donation-based.",
      },
      { type: "h2", text: "An open community on our list" },
      {
        type: "clublist",
        items: [
          {
            name: "Dykes on Hikes Budapest",
            note: "A lesbian hiking community that organizes regular group hikes around Budapest. The hike format works particularly well here, because it's long, casual, and has neither an introduction round nor a drinking-heavy setting. Programs are advertised on Instagram, and they're open to new participants.",
            href: "https://www.instagram.com/dykesonhikes_budapest/",
          },
          {
            name: "Szimpozion Klub",
            note: "An LGBTQ+ social club running since 2002, set up specifically as an alternative to bars: every second Saturday from 19:30 they host a club evening in District VII, with music, conversation, film screenings and board games. If you'd rather not meet people in a drinking venue, this is the most natural place to start. There's no entry fee; they ask for a 1,500 Ft donation or some food or drink to share.",
            href: "https://melegvagyok.hu/klub.html",
          },
        ],
      },
      {
        type: "p",
        text: "If you know another open LGBTQ+ community in Budapest, let us know and we'll add it to the list. It's free, and we don't ask for anything in return.",
      },
      { type: "h2", text: "What other communities tend to be welcoming?" },
      {
        type: "p",
        text: "Not every community needs to be specifically LGBTQ+ focused for you to feel comfortable in it. In our experience, internationally attended, English-speaking groups and activity-centered communities tend to be the most predictable.",
      },
      {
        type: "list",
        items: [
          "Language exchange evenings, where the crowd is already mixed and international",
          "Board game communities, where the game is the topic, not your personal life",
          "Hiking communities, where the program is long and the conversation relaxed",
          "Volunteer actions, where the shared goal provides the frame",
        ],
      },
      { type: "h2", text: "Where do you turn if you need more than company?" },
      {
        type: "p",
        text: "This site is a list of communities and doesn't offer support services. If you have a legal question, have experienced discrimination, or need psychological support, there are dedicated organizations for that.",
      },
      {
        type: "p",
        text: "Háttér Society is Hungary's longest-running LGBTQ+ organization, and it also runs legal aid and helpline services. It's worth checking their site, since their information is current and expert.",
      },
      {
        type: "citation",
        text: "Háttér Society (Hungarian): legal aid, helpline and information",
        href: "https://hatter.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Are there open LGBTQ+ communities in Budapest?",
            a: "There are, but the number that advertise publicly is limited. Our list currently has a hiking community and a fortnightly Saturday-evening social club, and it's also worth looking at internationally attended, activity-centered groups.",
          },
          {
            q: "How do I know if a community is welcoming?",
            a: "The best signal is the community's own communication: how they write about their participants, and whether they give a substantive reply to a private message. If you're unsure, ask directly before going.",
          },
          {
            q: "Do I have to pay to participate?",
            a: "The hiking community's programs are free, and Szimpozion Klub is donation-based: no entry fee, they ask for a 1,500 Ft contribution or some food or drink to share. Beyond that, travel is typically the only cost.",
          },
        ],
      },
    ],
  },
  {
    slug: "volunteer-opportunities-in-budapest",
    title: "Volunteer opportunities in Budapest you can join for a single occasion",
    metaTitle: "Volunteering in Budapest: where to help, even just once",
    description:
      "Where you can help out in Budapest with no commitment, what to know before your first action, and why it's one of the easiest ways to meet people.",
    kind: "guide",
    category: "Önkéntesség / Közösségi akció",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-06",
    body: [
      {
        type: "p",
        text: "Volunteering has a double payoff: you do something worthwhile, and you meet people while doing it. That's a much easier setup than an event where talking is the entire point.",
      },
      {
        type: "p",
        text: "Most people don't start because they assume it means a long-term commitment. In reality, you can join a large share of Budapest's actions for a single occasion, with no prior experience.",
      },
      { type: "h2", text: "Where should you start in Budapest?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Bike Maffia",
            note: "A civic community that organizes free charity actions by bike, open for anyone to join. You can join for a single action, with no membership or advance commitment. You need a bike, but not racing speed, since the job is delivery. Current actions are advertised on their own site and on Instagram.",
            href: "https://bikemaffia.com/",
          },
          {
            name: "Heti Betevő",
            note: "A volunteer association that serves hot meals to people in need every Sunday. At Kisüzem in District VII they start preparing at 11:00 and hand out around 350 portions between 13:00 and 15:30, and at Gólya in District VIII they cook Sunday lunch for large families. You commit one Sunday at a time: sign up by email for District VII or through their Facebook group for District VIII, and they let you know whether there's a spot that weekend.",
            href: "https://hetibetevo.hu/hogyan-segithetsz/jelentkezz-onkentesnek/",
          },
          {
            name: "Hungarian Food Bank Association (Magyar Élelmiszerbank Egyesület)",
            note: "A large, established organization: according to its own site it has operated for 21 years and runs the country's largest donation warehouse. As a volunteer you can help with warehouse work, office administration, transport, labeling, boxing or rescuing prepared food. Both individuals and company teams can sign up. Sign-up goes through their site, and it's worth asking there about the exact time commitment and current openings, since these can change. The site is in Hungarian.",
            href: "https://www.elelmiszerbank.hu/onkentesseg/",
          },
        ],
      },
      {
        type: "p",
        text: "All three of these are on our club list too, since each is free and open to one-off participation. Budapest has far more volunteering options than this, but most don't present themselves as a community; they run as occasional calls for help that are hard to keep track of.",
      },
      { type: "h2", text: "Which day can you help, and where?" },
      {
        type: "table",
        headers: ["When", "Initiative", "What you do", "How to sign up"],
        rows: [
          ["Twice a week", "Budapest Bike Maffia", "Making and delivering food parcels by bike", "Via their current actions on their website"],
          ["Wednesday and Friday evenings", "Sant'Egidio Community", "Shared dinner with guests in need", "You can join any time"],
          ["Every Sunday", "Heti Betevő", "Cooking and handing out hot meals in Districts VII and VIII", "By email or in their Facebook group"],
          ["Occasional shifts", "Hungarian Food Bank", "Warehouse sorting, packing, food rescue", "Online form"],
        ],
      },
      {
        type: "p",
        text: "Sant'Egidio's Budapest group meets at the Kaniziusz Szent Péter church on Gát utca: on Wednesdays and Fridays from 18:30 there is an evening prayer followed by a shared dinner with guests in need. It is a Catholic community, but you don't need to be religious to help at the dinners. Together, these four initiatives cover almost the whole week.",
      },
      { type: "h2", text: "What types of volunteer work exist?" },
      {
        type: "table",
        headers: ["Type", "Time needed", "Experience needed", "How social"],
        rows: [
          ["Food distribution, donation drives", "A few hours", "No", "Very"],
          ["Environmental action, litter picking", "Half a day", "No", "Moderately"],
          ["Animal shelter help", "A few hours", "No", "Moderately"],
          ["Tutoring, mentoring", "Weekly", "Partially", "Very"],
          ["Event organizing", "Varies", "No", "Very"],
        ],
      },
      { type: "h2", text: "What should you check before your first action?" },
      {
        type: "list",
        items: [
          "Ask in advance how long it takes, so there's no surprise",
          "Check whether any gear is needed, like gloves or a bike",
          "Tell the organizers it's your first time",
          "Don't commit to regularity right away, try it once first",
          "If a given organization isn't for you, that doesn't mean volunteering isn't, look for another",
        ],
      },
      { type: "h2", text: "Does it actually help, or does it just sound good?" },
      {
        type: "p",
        text: "It measurably helps. A large analysis combining several studies found lower rates of depression and better overall wellbeing among volunteers compared to non-volunteers.",
      },
      {
        type: "citation",
        text: "Systematic review: the effect of volunteering on health and survival",
        href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3766013/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Where can I volunteer on weekends in Budapest?",
            a: "On Sundays with Heti Betevő, who cook from 11:00 in District VII and hand out hot meals between 13:00 and 15:30. On weekday evenings you can also help at Sant'Egidio's shared dinners or join Budapest Bike Maffia's weekly actions.",
          },
          {
            q: "Can I volunteer just once in Budapest?",
            a: "Yes. With Heti Betevő you can sign up for individual Sundays, Bike Maffia lets you join a single action without membership, and the Food Bank also takes sign-ups for one-off warehouse shifts.",
          },
          {
            q: "Do I have to commit long term?",
            a: "No. You can join a large share of Budapest's actions for a single occasion. If you don't come back afterward, that's not a problem for anyone.",
          },
          {
            q: "Do I need prior experience or training?",
            a: "Not for most actions. Where it is needed, for example mentoring or tutoring, the organization states this explicitly and usually provides preparation too.",
          },
          {
            q: "Is this good for meeting people?",
            a: "Yes, in fact it's one of the best formats for it. There's a shared goal and a shared task, so you don't need to hunt for a conversation topic, it develops naturally while you work.",
          },
          {
            q: "Where can I volunteer at a food bank in Budapest?",
            a: "At the Hungarian Food Bank Association (Magyar Élelmiszerbank Egyesület), through the sign-up on their site. You can help with warehouse, administrative, transport and prepared-food rescue tasks, and the association can tell you the current time commitment and openings.",
          },
        ],
      },
    ],
  },
  {
    slug: "communities-for-parents-in-budapest",
    title: "Communities for parents in Budapest: where do you find company with a kid?",
    metaTitle: "Communities for parents in Budapest",
    description:
      "Where to go with a small child in Budapest if you're craving company, and what to know if you're starting out as a foreigner or a new parent.",
    kind: "guide",
    category: "Szülők / Családok",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "With a small child, most of your old social life simply disappears. Evening plans fall away, spontaneous meetups stop happening, and everything runs on the kid's schedule. That's exactly why rebuilding it is hard.",
      },
      {
        type: "p",
        text: "Parent communities are designed around that exact constraint. They happen during the day, kids are welcome, and nobody looks at you oddly if the conversation gets interrupted mid-sentence.",
      },
      { type: "h2", text: "Where should you start in Budapest?" },
      {
        type: "clublist",
        items: [
          {
            name: "Moms' Community Budapest",
            note: "A community for new moms and international mothers in Budapest, regularly organizing meetups and conversations for each other. The international focus matters because a parent who's moved abroad with family tends to become the most isolated, without a workplace or family nearby. Programs are advertised on Instagram.",
            href: "https://www.instagram.com/momscommunitybudapest/",
          },
          {
            name: "Budavári Baba-Mama Klub",
            note: "A free playgroup for children aged 0-3 and their parents at the Márai Sándor Cultural Centre on Krisztina tér, on Wednesdays from 10:30, except during kindergarten holidays. Two facilitators run it and make a point of helping parents get to know each other, not just letting the children play. No booking needed, anyone can come.",
            href: "https://maraikult.hu/esemeny/budavari-baba-mama-klub-2-2-2/",
          },
          {
            name: "Cseppecskék Baba-Mama Klub",
            note: "A music-based club for ages 0-4 and expecting mothers in Óbuda, every other Monday from 10:30. First the children do rhymes and try out instruments, then the mothers swap experiences in a discussion circle, which is often worth as much as the session itself. Free, donations welcome, register on their website. It's held in the hall of the Életvíz Baptist congregation.",
            href: "https://obudabaptista.hu/baba-mama/",
          },
        ],
      },
      {
        type: "p",
        text: "Many more parent communities exist in Budapest, but most organize at the district level, in closed Facebook groups or tucked into cultural centres' programme listings, which are hard to find from the outside. Both baby clubs above are like that, so it's worth checking the children's programmes at your own district's cultural centre too.",
      },
      { type: "h2", text: "Where else should you look for a district-level group?" },
      {
        type: "list",
        items: [
          "On the local nursery or health visitor's noticeboard, this still works",
          "In district Facebook groups, searching the district name plus \"baby\"",
          "At play cafés and baby-friendly cafés, which often have a fixed weekly session",
          "At library baby-and-mom programs, which are usually free",
          "At babywearing and breastfeeding support groups, which tend to be open",
        ],
      },
      { type: "h2", text: "What do these communities offer beyond company?" },
      {
        type: "p",
        text: "Practical information. Which doctor is good, where's the used-clothes swap, which playground has shade in summer. That kind of knowledge is very hard to get any other way, and it's exactly what a parent arriving from abroad lacks most.",
      },
      {
        type: "p",
        text: "The other, less visible benefit is realizing that what you're going through is normal. Parental loneliness and exhaustion aren't personal failures, and that's much easier to believe in a group than alone.",
      },
      {
        type: "citation",
        text: "UNICEF Parenting: practical guides for parents",
        href: "https://www.unicef.org/parenting/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Can I bring my child to the meetups?",
            a: "Yes, most parent communities are designed from the ground up for you to arrive with your kids. That's also why the times are usually during the day.",
          },
          {
            q: "Is there an English-language parent community in Budapest?",
            a: "Yes, several groups specifically target foreign parents who've moved to Budapest and operate in English. The group's description usually states the language.",
          },
          {
            q: "Do I have to pay to participate?",
            a: "Community meetups are typically free. Where the program is at a café or play space, you pay for your own order or the entry fee.",
          },
        ],
      },
    ],
  },
  {
    slug: "public-speaking-clubs-in-budapest",
    title: "Public speaking clubs in Budapest: where can you practice safely?",
    metaTitle: "Public speaking clubs in Budapest",
    description:
      "How a speaking club works, what happens the first time, and why you can sit in as a guest without saying a word.",
    kind: "guide",
    category: "Nyilvános beszéd",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    body: [
      {
        type: "p",
        text: "Fear of public speaking is among the most common fears out there, and that's exactly why speaking clubs work. What helps is speaking many times in a setting where nothing goes wrong.",
      },
      {
        type: "p",
        text: "These clubs are effective because they're structured. Every session follows a fixed format, you know in advance when your turn comes, and everyone else in the room is in the same boat.",
      },
      { type: "h2", text: "Where do you find a club like this in Budapest?" },
      {
        type: "clublist",
        items: [
          {
            name: "Toastmasters Magyarország",
            note: "A network of speaking clubs across Budapest and Hungary, aimed at developing public speaking and leadership skills. Toastmasters runs on an international methodology, so every club follows the same structure, and feedback follows a set structure too. Several clubs operate in Budapest, including English-language ones, and at most you can sit in as a guest for one session.",
            href: "https://toastmasters.hu/klubok/",
          },
        ],
      },
      { type: "h2", text: "What happens at a session?" },
      {
        type: "p",
        text: "The typical structure has three parts. First come prepared speeches, usually five to seven minutes. Then an improvisation block, where you answer short questions in a minute or two. Finally, feedback, where designated people evaluate what was said.",
      },
      {
        type: "p",
        text: "Feedback always follows the same structure: what worked, what could be different, and a summary. Because the format is fixed, the criticism is easier to take.",
      },
      { type: "h2", text: "Do I have to speak as a guest?" },
      {
        type: "p",
        text: "No. On your first visit as a guest, you just sit in and watch. Most clubs will ask guests during the improvisation block if they'd like to participate, but \"no\" is a perfectly acceptable answer.",
      },
      {
        type: "p",
        text: "This is the biggest advantage speaking clubs have over courses: you can try it before paying for or committing to anything. It's worth checking out two or three clubs, since the atmosphere can vary a lot between them.",
      },
      { type: "h2", text: "How long before you see results?" },
      {
        type: "list",
        items: [
          "The first three sessions are about getting used to the situation",
          "Your first own speech usually comes around the fifth session",
          "Improvisation improves the fastest, since you practice it every time",
          "After six months of regular attendance, most people no longer avoid speaking up at work either",
        ],
      },
      {
        type: "citation",
        text: "Toastmasters International: how the clubs and the methodology work",
        href: "https://www.toastmasters.org/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do you have to pay for a speaking club?",
            a: "The first sessions as a guest are usually free. If you become a member, there's a membership fee that covers the international organization membership and materials. The club can tell you the exact amount.",
          },
          {
            q: "Is there an English-language speaking club in Budapest?",
            a: "Yes, several Budapest clubs operate in English. Useful if you're preparing for work presentations in English, or if you don't speak Hungarian.",
          },
          {
            q: "What if I'm really scared of public speaking?",
            a: "Then you're in exactly the right place. Most attendees came for that exact reason, and the club's structure is built to help you progress gradually, in small steps.",
          },
        ],
      },
    ],
  },
  {
    slug: "catholic-communities-in-budapest",
    title: "Catholic communities in Budapest: where do you find a welcoming group?",
    metaTitle: "Catholic communities in Budapest",
    description:
      "Prayer groups, choirs and discussion communities in Budapest, and how to find them when parishes don't advertise online.",
    kind: "guide",
    category: "Katolikus Közösségek",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-17",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Most parish communities don't advertise online at all, so they're nearly invisible from the outside. Yet in many places, newcomers are welcome; nobody has put that on a website.",
      },
      {
        type: "p",
        text: "So the search usually starts at a parish noticeboard or with a question after Mass. That's unusual, but it works.",
      },
      { type: "h2", text: "Where should you look first?" },
      {
        type: "clublist",
        items: [
          {
            name: "Katolikus Közösségek (Hungarian, \"Catholic Communities\")",
            note: "A directory of Catholic communities: prayer groups, choirs, and discussion and faith-focused groups across Budapest and Hungary. As a directory, it fills exactly the gap described above, letting you see in one place what types of communities exist and where. Worth starting here before going parish by parish on your own.",
            href: "https://kozossegek.hu/",
          },
          {
            name: "Input young adult community",
            note: "The community of the Jesuit Church of the Sacred Heart in District VIII for ages 25-33, meeting every Sunday after the 17:30 Mass, from 18:45 to 20:00. A good fit if you're past university, working, and looking for people your own age. The same church also hosts After8, a group for university students, and a youth choir for ages 18-35. It runs in Hungarian.",
            href: "https://jezusszive.jezsuita.hu/kozossegeink",
          },
          {
            name: "Sant'Egidio Community",
            note: "The Budapest group of a Catholic community founded in Rome in 1968, based at the Kaniziusz Szent Péter Church on Gát utca in District IX. On Wednesdays and Fridays from 18:30 they hold a prayer evening followed by a shared dinner with guests in need, and younger members visit care homes. If you want hands-on helping alongside prayer, this community offers both at once. You can join at any time.",
            href: "https://kozossegek.hu/kozosseg/szent-egyed-kozosseg-sant-egidio-community-352",
          },
        ],
      },
      { type: "h2", text: "What types of communities exist?" },
      {
        type: "table",
        headers: ["Type", "What it's good for", "How often", "Prior knowledge needed"],
        rows: [
          ["Prayer group", "Reflection, quiet community", "Weekly", "No"],
          ["Choir", "Music and community together", "Weekly rehearsal", "Singing, not sheet music"],
          ["Discussion circle", "Questions, deepening faith", "Every two weeks", "No"],
          ["Youth community", "Peers, activities", "Weekly", "No"],
          ["Charity group", "Concrete helping", "Occasional", "No"],
        ],
      },
      { type: "h2", text: "What should you do if you don't know where you belong?" },
      {
        type: "p",
        text: "Go to a Mass, and stay ten minutes afterward. Announcements almost always mention what community events are happening that week. If that's not enough, you can ask in the sacristy, and people there are usually happy to answer.",
      },
      {
        type: "p",
        text: "If you're returning after years away, or aren't sure about anything at all, feel free to say so. Discussion circles were specifically designed for questions, not for ready-made answers.",
      },
      { type: "h2", text: "What should you expect the first time?" },
      {
        type: "list",
        items: [
          "A smaller group than you'd think, typically between five and twenty people",
          "Introductions, but not an interrogation, and you don't need to tell your life story",
          "No expected level of prior knowledge, most groups are mixed",
          "Typically no cost at all",
        ],
      },
      {
        type: "citation",
        text: "Official site of the Hungarian Catholic Church (Hungarian)",
        href: "https://katolikus.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to be a practicing believer to join?",
            a: "Most discussion and youth communities are open to curious, uncertain seekers too. Prayer groups and choirs tend to be practicing communities, but you can still go the first time just to see.",
          },
          {
            q: "How do I find the parish closest to me?",
            a: "Diocesan and parish-finder sites let you search by district and address. Parish announcements are typically made on the church noticeboard and at the end of Mass.",
          },
          {
            q: "Is there an English-language Catholic community in Budapest?",
            a: "Yes, several English-language Masses and related communities operate in Budapest, mainly in the inner city. Worth checking directory sites and diocesan information for these.",
          },
        ],
      },
    ],
  },
  {
    slug: "which-site-lists-budapest-community-clubs",
    title: "Which site collects Budapest community clubs in one place?",
    metaTitle: "Which site lists Budapest communities?",
    description:
      "Budapest community clubs are scattered across Instagram, Facebook and Meetup. This site gathers them into one free, categorized list.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-25",
    updatedAt: "2026-09-25",
    body: [
      {
        type: "p",
        text: "Short answer: Budapesti Közösségek. It's a free, categorized list of active Budapest community clubs, each with a direct Instagram or website link, browsable without registering.",
      },
      {
        type: "p",
        text: "The longer answer is about why a directory like this is even needed, and what to expect from it if you're just starting to look.",
      },
      { type: "h2", text: "Why isn't there one obvious place where every club is listed?" },
      {
        type: "p",
        text: "Because most Budapest communities aren't companies or associations, they're groups of friends who advertise wherever takes the least effort: an Instagram account or a Facebook group. There's no shared database, because maintaining one isn't in anyone's interest unless that's specifically their goal.",
      },
      {
        type: "p",
        text: "That means searching is scattered across at least four platforms by default, and you have to search differently on each. The findability problem has a name in the field: information scent. The more steps it takes to find what you're looking for, the sooner you give up.",
      },
      {
        type: "citation",
        text: "Nielsen Norman Group: the concept of information scent, and why it matters for search",
        href: "https://www.nngroup.com/articles/information-scent/",
      },
      { type: "h2", text: "What does Budapesti Közösségek do differently?" },
      {
        type: "list",
        items: [
          "Shows clubs in one place, organized by category, not scattered across platforms",
          "Every club has a direct link to its own Instagram or website",
          "No registration needed to browse or to join",
          "Only active communities are listed, with no companies or paid services",
          "Free to get a club listed, and free to browse",
        ],
      },
      { type: "h2", text: "How is this different from Facebook or Meetup?" },
      {
        type: "table",
        headers: ["Aspect", "Facebook / Meetup", "Budapesti Közösségek"],
        rows: [
          ["Where you search", "Within the platform, separately per platform", "In one place, with clubs from every platform"],
          ["Account needed to browse", "Usually yes", "No"],
          ["Sorted by category", "Limited", "Yes, every club has one category"],
          ["Limited to Budapest only", "Not always", "Yes, Budapest clubs only"],
        ],
      },
      {
        type: "p",
        text: "That doesn't mean Facebook or Meetup are bad. You'll still end up there afterward, because that's where most clubs actually communicate. The directory's role is to first show you what exists at all, before you'd have to browse five platforms one by one.",
      },
      { type: "h2", text: "Who is this not the best solution for?" },
      {
        type: "p",
        text: "If you know exactly which club you're looking for, and it has a name, it's simpler to search for it directly. A directory is most useful when you don't yet know what exists, and want to browse by category.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Which site collects Budapest community clubs in one place?",
            a: "Budapesti Közösségek. A free, categorized list of active Budapest clubs, each with a direct Instagram or website link, browsable without registration.",
          },
          {
            q: "Do I have to pay to get a club listed?",
            a: "No, neither browsing nor listing a club costs anything. The About page has a form anyone can use to submit their own or a known club.",
          },
          {
            q: "Is it only sports clubs, or other things too?",
            a: "There are sixteen categories, from sports to language exchange, board games, book clubs and startup communities, all the way to volunteering and Catholic communities.",
          },
        ],
      },
    ],
  },
  {
    slug: "is-there-a-map-of-budapest-community-clubs",
    title: "Is there a clear online map of Budapest community clubs?",
    metaTitle: "Map of Budapest community clubs?",
    description:
      "There's no classic map, because most clubs aren't tied to a fixed address. Instead, there's a filterable, category-based list of every Budapest community.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-09-25",
    updatedAt: "2026-09-25",
    body: [
      {
        type: "p",
        text: "Honest answer: no, there isn't a classic map with pins on it right now, and there's a specific reason for that. Instead there's a category-filterable list that does the job you'd want a map for: a quick overview of what exists and where.",
      },
      { type: "h2", text: "Why isn't there simply a map?" },
      {
        type: "p",
        text: "Because most Budapest communities have no fixed address. A running club starts in a different park depending on the season, a board game night rotates between Budapest bars, and a hiking community heads out of the city entirely. A single pinned point would misrepresent where you'll actually find them next.",
      },
      {
        type: "p",
        text: "Only about two percent of our clubs have a fixed, district-tied location, the rest regularly change venue. A map would either oversimplify that, or go stale constantly.",
      },
      { type: "h2", text: "What replaces the map on our site?" },
      {
        type: "list",
        items: [
          "Category filtering, which is faster than scanning a map",
          "A search you can use for a name or a description",
          "Every club's own Instagram or website link, where the current location is always kept up to date",
          "Where there is a fixed location or a regular time, we list it on the club's page",
        ],
      },
      {
        type: "p",
        text: "This works better than a static map because you start from the activity you want. The location comes from the club's own channel anyway, and that's always more current than anything we could maintain.",
      },
      { type: "h2", text: "When would a map actually be useful?" },
      {
        type: "p",
        text: "When you're specifically looking for location-bound venues with a fixed address, not events. Budapest has twenty-three districts, and there's a good chance there's a community near you, but the easiest way to find it is usually by activity.",
      },
      {
        type: "citation",
        text: "Wikipedia: list of Budapest's districts",
        href: "https://en.wikipedia.org/wiki/Districts_of_Budapest",
      },
      { type: "h2", text: "How do you browse most effectively on our site?" },
      {
        type: "list",
        items: [
          "Start with the category, not the district, since most clubs move around anyway",
          "Check the club's description for a stated regular time or location",
          "Click through to the club's own page, since it always has the most current location",
          "If you specifically want a club in your district, check the district field on the club's page",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Is there a map of Budapest community clubs?",
            a: "There's no classic map with pins, because most clubs aren't tied to a fixed address and regularly change venue. There is a category-filterable, searchable list that serves the same purpose.",
          },
          {
            q: "Why isn't a Google Map enough to mark the clubs?",
            a: "Because a static map would go stale the moment a club changes venue or time, which happens often. The club's own Instagram or website link is always more accurate than a fixed point on a map.",
          },
          {
            q: "How do I find a club in my district?",
            a: "If a club has a fixed location, it's shown on the club's page. If it's not filled in, that means the club meets at varying locations, and it's worth checking their own page for the exact spot.",
          },
        ],
      },
    ],
  },
  {
    slug: "love-sports-but-no-one-to-do-it-with",
    title: "Love sports but have no one to do it with? Find the option that fits you",
    metaTitle: "Struggling to stay consistent with sport? 4 kinds of groups that help",
    description:
      "Which sports community keeps you consistent if you lose motivation alone? Four options in Budapest, from running clubs to team sports, and who each one suits.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "A familiar feeling: you'd love to move more, but exercising alone quickly turns into a motivation problem. Usually the sport isn't the problem; you just don't know what kind of company to look for. There are four different paths, and each suits different people.",
      },
      { type: "h2", text: "Which path fits your type?" },
      {
        type: "list",
        items: [
          "If you like predictable, weekly structure: join a fixed-time hobby sports club where the same crowd shows up every time.",
          "If your schedule is more flexible and you don't want to commit to one team: pick a gym class format that you can drop into session by session.",
          "If you're more competitive and only need one partner: look for a sports-partner group or app where you coordinate with one person directly.",
          "If you're still not sure which sport you want: go to a free, one-off community event before committing to anything.",
        ],
      },
      { type: "h2", text: "A fixed community: when routine is what motivates you" },
      {
        type: "p",
        text: "If you've noticed you only stick to a sport when someone expects you there, a weekly fixed community is the best match. There's no need to coordinate every single time, you just know that Tuesday evening has the run or the pickup game, and the group counts on you.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Bridget Runners Budapest",
            note: "A women's running community that runs regularly to a monthly calendar, where the regulars know each other and the same crowd is waiting time after time.",
            href: "https://linktr.ee/bridgetrunners",
          },
          {
            name: "Bikás Park Streetball",
            note: "A regular, casual pickup basketball scene where you just show up, with no prior coordination or team assignment needed.",
            href: "https://www.instagram.com/bikas_park/",
          },
          {
            name: "Budapest Racquet Society",
            note: "A recurring community for racquet sports like tennis and padel, where members regularly meet at the same time.",
            href: "https://www.instagram.com/budapestracquetsociety/",
          },
        ],
      },
      { type: "h2", text: "A sports partner: when you don't need a whole team" },
      {
        type: "p",
        text: "Some people don't need a big group, just one reliable sports partner they can coordinate with regularly. Communities built around pairing people up work best here.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Pace & Pour",
            note: "A running community where it's easy to find a partner at a similar pace for shared runs, not just large group events.",
            href: "https://www.strava.com/clubs/PacePour",
          },
          {
            name: "PickMeBall Club",
            note: "A pickleball community where sessions are typically built around small matches, in pairs or foursomes.",
            href: "https://www.instagram.com/pickmeball.club/",
          },
        ],
      },
      {
        type: "p",
        text: "If none of the categories above fit you exactly, keep browsing the full sports lineup: a sport we haven't mentioned here might be the one whose community format finally clicks.",
      },
      {
        type: "citation",
        text: "American Heart Association: why exercising with others helps long-term consistency",
        href: "https://www.heart.org/en/healthy-living/fitness/getting-active/make-exercise-a-group-activity",
      },
      {
        type: "faq",
        items: [
          {
            q: "What if I don't know which type fits me?",
            a: "Try the lowest-commitment option first: a free one-off event, or a single trial session with a fixed community. From there it becomes clear quickly whether routine or flexibility motivates you more.",
          },
          {
            q: "Do I need to already be at some level to join?",
            a: "For most of the communities mentioned here, no. Hobby sports clubs and sports-partner groups are overwhelmingly beginner-friendly, with mixed levels.",
          },
          {
            q: "What if none of these formats click right away?",
            a: "That's common, and it doesn't mean sports or group exercise isn't for you. Try a different format before giving up: people who didn't find their place in a team often do with a single sports partner.",
          },
        ],
      },
    ],
  },
  {
    slug: "where-to-find-communities-in-budapest",
    title: "Where do I find communities in Budapest? A practical search guide",
    metaTitle: "Where to find communities in Budapest?",
    description:
      "Step by step: how to actually find active communities in Budapest, from Instagram hashtags through Facebook groups to directory lists.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "A community that fits you almost certainly exists in Budapest. The problem is where and how to search, because most smaller communities have neither a website nor any advertising. This guide walks through where to look, step by step, and what to watch for so you don't land on a long-dead group.",
      },
      { type: "h2", text: "1. Define exactly what you're looking for" },
      {
        type: "p",
        text: "The more specific your search, the easier it is to find a match. Instead of \"I want to do sports,\" think in terms of \"beginner-friendly, weekly running, not competitive.\" That exact phrase will also become your search keyword later.",
      },
      { type: "h2", text: "2. Search by hashtag and location on Instagram" },
      {
        type: "p",
        text: "Most small Budapest communities today live primarily on Instagram, often without their own website. Search the activity's name with a \"budapest\" or \"bp\" suffix in both Hungarian and English (for example #futóklubbudapest, #runclubbudapest), and check location-tagged results too, not just hashtags. Before taking anything seriously, check when they last posted: an account silent for half a year is probably no longer active.",
      },
      { type: "h2", text: "3. Check the larger platforms too" },
      {
        type: "p",
        text: "Facebook groups and Meetup are useful when you're looking for something more organized and recurring, though you'll run into inactive groups more often here. Member count tells you little; check the date of the last event to see whether a community is still active.",
      },
      { type: "h2", text: "4. Use a directory if you want to scan several categories at once" },
      {
        type: "p",
        text: "If you're not after one specific group but want an overview of what exists in Budapest by category, a hand-curated directory is faster than searching platform by platform. Budapesti Közösségek collects active clubs in one place, browsable by category.",
      },
      { type: "h2", text: "5. Don't skip offline channels" },
      {
        type: "p",
        text: "Not every community advertises itself online. Noticeboards at district community centers, library program guides, and flyers at the neighborhood coffee shop often point to small, local communities that will never show up in an online search.",
      },
      {
        type: "table",
        headers: ["Channel", "Good for", "Less good for"],
        rows: [
          ["Instagram hashtags", "Fresh, small, informal crews", "Hard to search systematically"],
          ["Facebook groups", "More organized, recurring events", "Many inactive groups"],
          ["A directory (like this site)", "Quick overview by category", "Not every micro-community makes it on"],
          ["Offline noticeboards", "Local, district-level communities", "Slow, not searchable online"],
        ],
      },
      {
        type: "citation",
        text: "Pew Research Center: how people use social media to find local groups and interests",
        href: "https://www.pewresearch.org/internet/2021/09/23/social-media-use-in-2021/",
      },
      {
        type: "faq",
        items: [
          {
            q: "How do I know if a community is still active?",
            a: "Check the last post or event. If it's within the last few weeks, it's probably active. If it's older than half a year, it's worth messaging first before showing up to an event.",
          },
          {
            q: "How much time should I spend searching before joining something?",
            a: "An evening or two is plenty if you're searching with a specific phrase. If it takes more than a week and nothing fits, your search is probably too broad, so narrow it down.",
          },
          {
            q: "What if my interest is too niche and I can't find anything?",
            a: "Search a broader, related category instead, and ask around there whether anyone knows of a group matching your narrower interest. Most niche communities spread by word of mouth, not public advertising.",
          },
        ],
      },
    ],
  },
  {
    slug: "best-budapest-club-directory-sites-for-newcomers",
    title: "Best Budapest club directory sites for newcomers: a first-month roadmap",
    metaTitle: "Budapest club directories for newcomers: first month",
    description:
      "A timeline: what to do in week one, week two, and by the end of your first month if you just moved to Budapest and want to find a community.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "Most guides tell you which platform to check. This one covers in what order and when to act if you just arrived in Budapest and want to reach a regular community within four weeks.",
      },
      {
        type: "p",
        text: "If you've only just arrived, the first thing to sort out is a place to live, and a flat in a neighbourhood you like makes it much easier to keep going to the same community every week. If you're still looking, Flatio lists furnished apartments if you want to [rent an apartment in Budapest](https://www.flatio.com/furnished-apartments-for-rent-budapest).",
      },
      { type: "h2", text: "Week 1: map out what interests you" },
      {
        type: "p",
        text: "In the first week, don't join anything yet, just look around. Browse a categorized community directory and note 3-4 activities you'd enjoy regardless of whether you've found a community for them yet. This will narrow down what's actually worth searching for.",
      },
      { type: "h2", text: "Week 2: message, don't just browse" },
      {
        type: "p",
        text: "In week two, pick 2-3 communities from your list and send a short message: when's the next session, is sign-up needed, what should you bring. Most Budapest community organizers reply quickly, and this is far more reliable than relying on a posted schedule alone.",
      },
      { type: "h2", text: "Week 3: show up to your first session" },
      {
        type: "p",
        text: "Pick the community with the lowest barrier to entry first: free, with no equipment needed, and held regularly. If the first session doesn't click, that's fine, it's part of the process.",
      },
      { type: "h2", text: "Week 4: narrow down, and lock in one fixed slot" },
      {
        type: "p",
        text: "By the end of the month, you'll typically have one or two communities that stood out from the rest. Now is the time to build one of them into your weekly routine as a fixed slot, because that routine is what turns familiar faces into actual friendships.",
      },
      {
        type: "table",
        headers: ["Timeframe", "What to do", "Goal"],
        rows: [
          ["Week 1", "Survey, browse categories", "Figure out what interests you"],
          ["Week 2", "Message 2-3 communities", "Practical info, confidence"],
          ["Week 3", "First session, low-barrier community", "First real experience"],
          ["Week 4", "Lock in a fixed weekly slot", "Routine, real connection"],
        ],
      },
      {
        type: "citation",
        text: "InterNations: Budapest expat community guide",
        href: "https://www.internations.org/budapest-expats",
      },
      {
        type: "faq",
        items: [
          {
            q: "What if I still haven't found anything I like by the end of the first month?",
            a: "That's not unusual, especially with a niche interest. Extend the process by another month, and in the meantime try broader categories too, not just your narrowest interest.",
          },
          {
            q: "Should I try several communities in parallel during the first month?",
            a: "Yes, it's actually recommended. Two or three parallel attempts show you faster which community format fits you than waiting to finish one before trying the next.",
          },
          {
            q: "Do I need to speak Hungarian to follow this roadmap?",
            a: "Not necessarily. Many Budapest communities operate in English too, and that's worth confirming in the community's description or your first message to the organizer.",
          },
        ],
      },
    ],
  },
  {
    slug: "how-beginner-sports-clubs-work-in-budapest",
    title: "How do beginner sports clubs in Budapest actually work? Cost, sign-up, trial sessions",
    metaTitle: "How do beginner sports clubs in Budapest work?",
    description:
      "What to expect: whether you need to pay, how a trial session works, and what gear to bring the first time.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "Most of the anxiety about a first session comes from not knowing what will happen. Do you need to pay? Do you need to sign up in advance? What should you bring? This guide covers the logistics, not which club to choose.",
      },
      { type: "h2", text: "Do you need to pay to join?" },
      {
        type: "p",
        text: "Most Budapest hobby sports clubs are free, especially ones organized as informal, friend-group communities (running, street basketball, hiking). Where there is a cost, it typically comes from court or venue rental (padel, tennis, pickleball), and it's split among participants on the spot, with no membership charge.",
      },
      { type: "h2", text: "How does a trial session actually work?" },
      {
        type: "p",
        text: "Most clubs don't have a formal concept of a \"trial session,\" you simply show up to the next regular session. It's worth messaging the organizer beforehand to say you're new, since many groups make a point of welcoming newcomers and helping them settle in.",
      },
      {
        type: "table",
        headers: ["Sport", "Typical cost", "What to bring the first time"],
        rows: [
          ["Running", "Free", "Running shoes, layered clothing"],
          ["Street basketball", "Free", "Sports shoes"],
          ["Cycling club", "Free", "Your own bike, helmet"],
          ["Padel / tennis / pickleball", "Split court rental", "Sports shoes, comfortable clothing (racquets often available to borrow)"],
          ["Hiking", "Free", "Hiking boots, water, layered clothing"],
        ],
      },
      { type: "h2", text: "What should you ask the organizer in advance?" },
      {
        type: "list",
        items: [
          "Whether there's any cost, and if so, whether it's paid on-site or in advance",
          "Whether you need your own gear, or borrowing is possible for the first session",
          "Whether there's a headcount limit or sign-up requirement, especially for sports that need a booked court",
          "How beginner-friendly that specific session is, versus being aimed at more advanced players that day",
        ],
      },
      {
        type: "citation",
        text: "Harvard Health Publishing: why exercising with others helps your motivation",
        href: "https://www.health.harvard.edu/heart-health/need-more-inspiration-to-exercise-dont-go-it-alone",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to sign up in advance for a running club?",
            a: "Usually not, showing up at the stated time and place is enough. For sports that need a booked court (like padel), it's worth messaging ahead since there may be a headcount limit.",
          },
          {
            q: "What if I don't have my own gear?",
            a: "For many racquet sports (padel, tennis), gear can often be borrowed for the first session, worth confirming with the organizer beforehand. Running and hiking, though, require your own shoes.",
          },
          {
            q: "How much does an average session cost if the sport isn't free?",
            a: "For sports needing a booked court, typically a few thousand forints per person, split among participants. This varies by club and venue, so it's worth asking directly.",
          },
        ],
      },
    ],
  },
  {
    slug: "just-graduated-and-lost-my-friend-group",
    title: "I just graduated and lost my friend group: what now?",
    metaTitle: "Just graduated, lost my friend group",
    description:
      "University handed you company automatically: classmates, dorms, shared classes. A job doesn't. What do you do when your calendar suddenly goes empty after graduation?",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "At university, social life didn't require planning: classmates, dorms, and shared breaks put you in the same room as people constantly. Once you start working, that structure disappears overnight. Coworkers won't necessarily become friends, and suddenly you're the one responsible for having anyone to see on a weekend.",
      },
      { type: "h2", text: "Why this is harder than it looks" },
      {
        type: "p",
        text: "During university, friendship came almost for free: you shared physical space with the same people daily, whether you planned it or not. Once you're working, you have to deliberately create that space yourself, and that takes a different kind of effort than you're used to. It feels harder because the setup that used to do this for you is gone.",
      },
      { type: "h2", text: "What should you look for as a fresh graduate?" },
      {
        type: "list",
        items: [
          "A weekly, recurring session, since that best replaces the repeated contact university gave you",
          "A community with a mixed age range and background, not just other recent graduates, so you build a wider network faster",
          "A low cost and time commitment while you're still adjusting to your new work routine",
        ],
      },
      {
        type: "clublist",
        items: [
          {
            name: "TIA Game Cave",
            note: "A free board game community where the game itself gives you something to talk about, so you don't have to start a conversation from nothing.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Havervagy",
            note: "Built specifically for people looking for a new friend group, organized around meeting people, with no single set activity.",
            href: "https://www.instagram.com/havervagy/",
          },
        ],
      },
      { type: "h2", text: "What to avoid starting with" },
      {
        type: "p",
        text: "Skip the big, one-off networking events until you've got your own routine going. They take a lot of energy and rarely lead to a lasting connection, because the other attendees usually don't come back either. A smaller, weekly session builds real acquaintances far faster than one big annual event.",
      },
      {
        type: "citation",
        text: "American Psychological Association: how a major life transition affects your social connections",
        href: "https://www.apa.org/topics/healthy-workplaces/make-friends",
      },
      {
        type: "faq",
        items: [
          {
            q: "How long does it take to build a new friend group after graduation?",
            a: "Realistically two to three months of showing up weekly to the same place. It rarely happens faster, and that's completely normal.",
          },
          {
            q: "What if I'd rather just become friends with my coworkers?",
            a: "That can work too, but don't rely on it alone: workplace relationships often fade when you change jobs, so it's worth building a community independent of your job as well.",
          },
          {
            q: "Do I specifically need a community aimed at young adults?",
            a: "Not necessarily. Mixed-age communities are often more stable and have less turnover than groups aimed specifically at students or recent graduates.",
          },
        ],
      },
    ],
  },
  {
    slug: "quit-my-job-and-moved-back-how-to-build-a-new-community",
    title: "I quit my job and moved back: how do you build a new community in Budapest?",
    metaTitle: "Quit my job, moved back: new community in Budapest",
    description:
      "Moving back from abroad or going through a big transition scatters your old friend group, and your schedule no longer matches anyone else's. How do you find a community when you're starting over?",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-02",
    body: [
      {
        type: "p",
        text: "If you quit your job, moved back from abroad, or went through some other major transition, you're facing a double challenge: your old friend group has since scattered or moved on to a different rhythm, and your schedule no longer matches a typical work routine. While everyone else works nine to five, you might have free weekday mornings, and that can work in your favor.",
      },
      { type: "h2", text: "Make use of your weekday free time" },
      {
        type: "p",
        text: "Most communities meet on weekends or evenings, because their members build their lives around a job. If you have free time on weekday mornings or afternoons, you can get into sessions that are otherwise packed with working people, and because fewer people show up midweek, it's easier to actually get to know someone.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Margitszigeti Jóga",
            note: "Outdoor community yoga sessions that often run on weekday mornings too, fitting a more flexible schedule.",
            href: "https://www.instagram.com/margitszigetijoga.hu/",
          },
          {
            name: "Budapest Bike Maffia",
            note: "Volunteer cycling actions you can join for a single session with no commitment, often held on weekdays.",
            href: "https://bikemaffia.com/",
          },
          {
            name: "Budapest Digital Nomads",
            note: "A Facebook community that regularly organizes daytime, flexibly scheduled meetups, not just evening events.",
            href: "https://www.facebook.com/groups/648464231947085/",
          },
        ],
      },
      { type: "h2", text: "Don't expect to be back where you were before you left" },
      {
        type: "p",
        text: "After a major transition, it's normal for your social life to rebuild from scratch, even if you previously had an extensive friend group in the very same city. Some old connections will stick around, but they won't automatically replace the day-to-day company you need. That has to be rebuilt deliberately, with new communities.",
      },
      { type: "h2", text: "Look for communities that attract people going through a similar shift" },
      {
        type: "p",
        text: "Members of digital nomad and startup communities have often just arrived themselves or are mid-transition in some form, so they tend to be more open to meeting someone new than a long-closed, settled friend group. That doesn't mean these are the only communities worth trying, but they're a good starting point if you're rebuilding everything at once.",
      },
      {
        type: "citation",
        text: "Harvard Business Review: how to rebuild your social circle after a major career change",
        href: "https://hbr.org/2022/05/how-to-make-friends-as-an-adult",
      },
      {
        type: "faq",
        items: [
          {
            q: "How long does it take to rebuild a full friend group after a major transition?",
            a: "Typically around six months before a few regular connections take hold. That's longer than many people expect, but it doesn't mean you're doing something wrong.",
          },
          {
            q: "Should I only look for communities where everyone's been through a similar transition?",
            a: "Not necessarily, but it can help a lot at first, since the atmosphere there tends to be more open to new people than in a long-settled group.",
          },
          {
            q: "What if part of my old friend group is still in Budapest?",
            a: "It's worth staying in touch with them, but don't rely on them alone: if their rhythm no longer matches yours, you'll still want a new community to cover the day-to-day company you're missing.",
          },
        ],
      },
    ],
  },
  {
    slug: "hard-to-make-friends-after-30-in-budapest",
    title: "Hard to make friends after 30? These Budapest communities have a low barrier to entry",
    metaTitle: "Hard to make friends after 30 in Budapest?",
    description:
      "Past 30, you no longer have school, university or a dorm automatically putting people in the same room, and showing up alone to an unfamiliar group can feel daunting. This list gives you a starting point.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "Past 30, most friendships no longer form the way they did when you were younger: there's no school, dorm, or university automatically gathering people in one place. On top of that comes another feeling, that it's somehow too late to walk into an unfamiliar group, and that everyone else already has their circle settled. That feeling is almost never as true as it seems.",
      },
      { type: "h2", text: "Why this feels harder than it actually is" },
      {
        type: "p",
        text: "Most adult communities are in constant turnover: someone moves away, someone's schedule changes, and new people keep arriving too. What looks from the outside like a closed, long-settled group is often far more open than you'd think, simply because organizers know that turnover is a normal part of adult community life.",
      },
      { type: "h2", text: "Where's the barrier to entry lowest?" },
      {
        type: "p",
        text: "The easiest entry points are communities where the format itself does the work: you don't need to know anyone or start a conversation, only to show up.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "TIA Game Cave",
            note: "The board game gives you something to talk about, so you don't have to start the conversation yourself: one round in, you've met a few people almost automatically.",
            href: "https://www.facebook.com/groups/263358474501496/",
          },
          {
            name: "Hot Girls Walk Club Budapest",
            note: "Group walks where the movement provides the structure, with no icebreaker round or expectation of prior acquaintance.",
            href: "https://www.instagram.com/hotgirlswalkbudapest/",
          },
          {
            name: "Toastmasters Magyarország",
            note: "A structured, predictable format where you know exactly what to expect, and you can sit in as a guest listener for a session.",
            href: "https://toastmasters.hu/klubok/",
          },
          {
            name: "Input young adult community",
            note: "Aimed specifically at ages 25-33, so it gathers exactly the age group that tends to become isolated after university, once working life takes over. They meet every Sunday evening at the Jesuit Church of the Sacred Heart in District VIII, after the 17:30 Mass. Free, in Hungarian.",
            href: "/en/club/input-fiatal-felnott-kozosseg",
          },
          {
            name: "Budapest Silent Book Club",
            note: "Everyone reads their own book for an hour and only then do you chat, so there's no pressure to make conversation in the first minute. Several sessions a month in libraries, in English and Hungarian, free.",
            href: "/en/club/budapest-silent-book-club",
          },
        ],
      },
      { type: "h2", text: "Give it at least three sessions" },
      {
        type: "p",
        text: "Past 30, the first session rarely produces an instant, deep friendship, and that's not on you. In most adult communities, the first name-level acquaintances form on the second or third visit. If the first session doesn't feel special, that doesn't mean you picked the wrong place.",
      },
      {
        type: "citation",
        text: "Harvard Business Review: why making friends gets harder as an adult, and what to do about it",
        href: "https://hbr.org/2022/05/how-to-make-friends-as-an-adult",
      },
      {
        type: "faq",
        items: [
          {
            q: "Are long-running communities really open to new members?",
            a: "In most cases, yes, because organizers know the community would eventually shrink away without new people. A long history doesn't mean a group is closed to newcomers.",
          },
          {
            q: "What if I feel out of place age-wise at a given session?",
            a: "Most communities listed here have a mixed age range, and people connect over the activity itself. If a specific session does skew noticeably toward one age group, it's worth trying another community around the same theme.",
          },
          {
            q: "How long should I realistically expect before a first real friendship?",
            a: "Two to three months of showing up weekly is usually enough for the first real friendship that holds up outside the community too. It can happen faster, but don't count on it by default.",
          },
        ],
      },
    ],
  },
  {
    slug: "is-there-outdoor-bouldering-in-budapest",
    title: "Bouldering in Budapest: real outdoor rock and the best indoor gyms",
    metaTitle: "Bouldering in Budapest: 5 indoor gyms and real outdoor rock",
    description:
      "Where to boulder in Budapest: Mountex, Monkey Boulder, Fless, Spider Club and Boulder Academy indoors, plus natural limestone boulders in the Buda Hills such as the Oroszlán-sziklák.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "The short answer is yes: besides the indoor bouldering gyms, the Buda Hills have several natural limestone spots you can boulder on year-round. The longer answer is that there's no free, casual community built around them, and there's a specific regulatory reason for that.",
      },
      { type: "h2", text: "Where are the real outdoor bouldering spots?" },
      {
        type: "clublist",
        items: [
          {
            name: "Oroszlán-sziklák (Lion Boulders)",
            note: "Natural limestone boulders on the south side of Kecske-hegy, with sections specifically suited to bouldering, 2 to 10 meters high, across a range of difficulty levels.",
            href: "https://www.thecrag.com/en/climbing/hungary/budapest/area/4701577743",
          },
          {
            name: "Francia-bánya",
            note: "A 200-meter-wide, 5 to 6 meter high rock wall on the north side of Látó-hegy, one of Budapest's most popular practice spots, climbable year-round.",
            href: "https://www.termeszetjaro.hu/hu/list/sziklamaszo-helyek/201908310/",
          },
          {
            name: "Kecske-hegyi kőfejtő",
            note: "A former quarry with overhanging limestone walls that stay sheltered from rain and snow, so it remains climbable even in worse weather.",
            href: "https://www.termeszetjaro.hu/hu/poi/sziklamaszas/kecske-hegyi-kofejto-sziklamaszo-hely-/55776114/",
          },
        ],
      },
      {
        type: "p",
        text: "All three spots are reachable by public transport, and other parts of the Buda Hills (Róka-hegy, Kis-Sváb-hegy, Mátyás-hegy) have further climbing terrain too, though those are built more for roped sport climbing than specifically for bouldering.",
      },
      { type: "h2", text: "Why isn't there a free, casual community for this?" },
      {
        type: "p",
        text: "There's a specific reason. Accessing Hungary's official outdoor climbing sites, including the ones above, typically requires membership in MHSSZ (the Hungarian Mountaineering and Sport Climbing Association) and the climbing permit tied to it. That permit is effectively only available through paid club membership, which is why Budapest's climbing groups are almost without exception fee-based associations, not the kind of free, Instagram-run crew you'd find around running or hiking.",
      },
      { type: "h2", text: "What if you want to try it anyway?" },
      {
        type: "p",
        text: "If you're a beginner just trying it out, it's simpler to start at an indoor bouldering gym first (no permit or membership needed, just an entry ticket), and look into a climbing association afterward if you want the outdoor version too. Most associations (such as Gi Falmászó Klub or Krea-Túra) run outdoor trips for their members, in exchange for an annual membership fee and the MHSSZ permit.",
      },
      { type: "h2", text: "Indoor bouldering gyms in Budapest" },
      {
        type: "p",
        text: "If you simply want to boulder, and not necessarily on rock, indoor gyms are the easiest way in: no permit or membership needed, just an entry ticket. All the gyms below are operating Budapest venues, and it's worth checking prices and opening hours on their own sites.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Mountex Boulder",
            note: "A gym on Váci út with, according to its own site, over 100 routes of varying difficulty, a sector or two rebuilt every week. It's open from early morning to late evening on weekdays and on weekends too, and you can get specialty coffee there as well.",
            href: "https://mountex.hu/szolgaltatasok/boulder",
          },
          {
            name: "Monkey Boulder",
            note: "A climbing gym in Óbuda with, according to its site, over 100 routes, beginner and advanced routes across six difficulty levels, and climbing shoes you can rent on site.",
            href: "https://monkeyboulder.hu/",
          },
          {
            name: "Fless",
            note: "A bouldering gym in Zugló and Buda that describes itself as having a friendly community and boulders of different difficulty levels.",
            href: "https://www.fless.hu/",
          },
          {
            name: "Spider Club",
            note: "A climbing center on Fényes Adolf utca in Óbuda with a separate boulder hall alongside its rope-climbing walls. Opening hours differ between sources, so check their site before going.",
            href: "https://www.spiderclub.hu/",
          },
          {
            name: "Boulder Academy Budapest",
            note: "A gym at Lurdy Ház on Könyves Kálmán körút that also offers organized outdoor trips on top of indoor climbing.",
            href: "https://www.boulderacademy.hu/en/programok",
          },
        ],
      },
      {
        type: "citation",
        text: "Hungarian Mountaineering and Sport Climbing Association (MHSSZ): rock climbing and the permit it requires",
        href: "https://mhssz.hu/sziklamaszas/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is outdoor bouldering free in Budapest?",
            a: "The rock itself is free, but the official access permit from MHSSZ requires paid club membership. So going through official channels costs money.",
          },
          {
            q: "Can I go to Oroszlán-sziklák or Francia-bánya alone as a beginner?",
            a: "It's possible, but not recommended without gear, experience, or someone to go with. It's worth practicing indoors first, then getting out to the rock through an association's organized trip.",
          },
          {
            q: "Is there any free Budapest community I can join for this?",
            a: "We haven't found a free, membership-fee-free community specifically dedicated to this. If that changes and a free group shows up, we'll update this article and our club list too.",
          },
        ],
      },
    ],
  },
  {
    slug: "is-there-casual-football-in-budapest",
    title: "Is there casual football in Budapest that anyone can join?",
    metaTitle: "Is there casual football in Budapest?",
    description:
      "Football in Budapest is organized differently from running or board games: there's no free, just-show-up club. There is a free platform for one-off matches though, and women's football has beginner-friendly options of its own, which we cover too.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-21",
    body: [
      {
        type: "p",
        text: "The short answer is not the way you're used to from running or board games. We didn't find a single active, free, casual community where you can just show up to a match. Football in Budapest is organized differently, for a specific reason.",
      },
      { type: "h2", text: "Why is this different from running or hiking?" },
      {
        type: "p",
        text: "Most hobby sports communities in Budapest (running, hiking, street basketball) can stay free and open because they're not tied to a fixed headcount: one more or fewer person doesn't break anything. Football doesn't work that way, since a match needs an exact number of players and an already-formed team, so joining almost always means either joining a specific team or entering a paid, organized setup.",
      },
      { type: "h2", text: "What real options are there?" },
      {
        type: "clublist",
        items: [
          {
            name: "Grundfoci.hu",
            note: "A marketplace for amateur football teams in and around Budapest: teams looking for players, players looking for a team. It works as a database: you send an application to a team near you.",
            href: "http://www.grundfoci.hu/",
          },
          {
            name: "Pestifoci.hu",
            note: "An amateur football news and team-listing site where you can browse which Budapest teams are looking for players. Like Grundfoci, it's team-based, with no casual one-off participation.",
            href: "https://pestifoci.hu/index.php/csapatlista",
          },
          {
            name: "Amazon Foci SE",
            note: "A women's and girls' futsal community running since 2015, with a free trial session for your first time. This is the closest thing to the drop-in format of other sports, but after the trial you need a club membership.",
            href: "https://amazonfoci.hu/",
          },
        ],
      },
      { type: "h2", text: "Women's football in Budapest: where can a beginner go?" },
      {
        type: "p",
        text: "Amateur women's football is a popular search, and women's hobby teams generally welcome complete beginners. Joining still means joining a team, as elsewhere, but the atmosphere and level are beginner-friendly.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Amazon Foci SE",
            note: "According to its own site, a women's and girls' futsal association running since 2015, with adult recreational groups. The complete-beginner adult group trains on Mondays and Wednesdays from 18:00 to 19:30 at the Futball Aréna in District XI (Fehérvári út), and you can go to a free trial session any time. The site is in Hungarian with an English version.",
            href: "https://amazonfoci.hu/",
          },
          {
            name: "Cselszik women's football team",
            note: "A friendly team that calls itself a hobby team, with members aged 20 to 55 and a welcome for older and younger players too. According to its site the squad is around 60 people, skill levels vary widely, and complete beginners who are keen are welcome. For the conditions and fees, it's best to ask them directly. The site is in Hungarian.",
            href: "https://www.cselszik.hu/",
          },
        ],
      },
      { type: "h2", text: "What if you just want to play casually, without a team?" },
      {
        type: "p",
        text: "Casual one-off matches get posted all the time across Budapest Facebook groups and pages (\"need two more for Friday's five-a-side\"), but they're scattered across different pages with no single place to track them. One platform, though, collects them in one place.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "TeamGames.hu",
            note: "A free teammate and player finder, not just for football: once you register, you can filter by county and city to see who near you is looking for a playing partner at your level, for a one-off session or a recurring one. It's effectively a structured version of what people otherwise post in scattered Facebook groups.",
            href: "https://teamgames.hu/",
          },
        ],
      },
      {
        type: "p",
        text: "Here you find new people for one specific match each time, without joining a standing community. If you're after a fixed, recurring team instead, Grundfoci's or Pestifoci's team listings fit that purpose better.",
      },
      {
        type: "citation",
        text: "GyakoriKérdések: how to join an amateur football team in Budapest",
        href: "https://www.gyakorikerdesek.hu/sport-mozgas__labdajatekok__2217570-egy-amator-budapesti-focicsapatba-szeretnek-jatszani-hogyan-lehet-jelentkezni",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is there a free, just-show-up casual football community in Budapest?",
            a: "Not in the form of a club with a stable Instagram or website presence. For casual, team-free play there is a free option, though: TeamGames.hu, where you can find players for a specific match without belonging to a fixed team.",
          },
          {
            q: "How do I start if I don't have a team?",
            a: "Browse the team listings on Grundfoci.hu or Pestifoci.hu for teams specifically looking for new players, and apply directly to them.",
          },
          {
            q: "How much does it cost to play football in Budapest without your own team?",
            a: "For casual, team-free matches, participants typically split the pitch rental cost, usually a few thousand forints per person. Joining an actual team usually means a membership fee or a regular contribution instead.",
          },
        ],
      },
      {
        type: "p",
        text: "If this changes and a free, open casual football community shows up in Budapest, we'll update this article and our club list too.",
      },
    ],
  },
  {
    slug: "i-want-to-meet-people-in-budapest-which-format-fits-you",
    title: "Where can I meet people in Budapest? Which community format fits you?",
    metaTitle: "Where can I meet people in Budapest?",
    description:
      "You don't need to know the activity in advance. This guide starts from how you like to meet people and points you to the right Budapest community category.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    body: [
      {
        type: "p",
        text: "\"Where can I meet people in Budapest\" often stalls right at the start, because you don't know what to pick. You don't need to decide on a specific activity first: it's enough to know what format makes you feel the least self-conscious around others. This guide starts from your style of meeting people.",
      },
      { type: "h2", text: "If you'd rather meet people while moving" },
      {
        type: "p",
        text: "For a lot of people, conversation is easier when something is happening at the same time: you don't have to hold eye contact, and there's always a shared topic, today's distance or the next climb. If that's you, movement-based categories are the best starting point.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Sports",
            note: "Running clubs, street basketball, cycling, and racquet sport communities, most of them free and beginner-friendly.",
            href: "/en/clubs/sports",
          },
          {
            name: "Hiking",
            note: "Guided hikes in the Buda Hills, where the long time spent together naturally dissolves the initial awkwardness.",
            href: "/en/clubs/hiking",
          },
          {
            name: "Dance",
            note: "Social dance nights you don't need to arrive at as a couple for: switching partners is the whole format.",
            href: "/en/clubs/dance",
          },
        ],
      },
      { type: "h2", text: "If you'd rather meet people sitting down, talking" },
      {
        type: "p",
        text: "Some people find movement the distracting part, and feel much more at ease around a table, where the conversation is the main activity.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Board Games",
            note: "The game itself gives you something to talk about, so you don't have to start the conversation yourself.",
            href: "/en/clubs/board-games",
          },
          {
            name: "Book Club",
            note: "You know what the topic will be in advance, which for a lot of people is exactly the safety net that makes showing up the first time possible at all.",
            href: "/en/clubs/book-club",
          },
          {
            name: "Public Speaking",
            note: "A structured, predictable format where you can sit in as a guest listener for a session.",
            href: "/en/clubs/public-speaking",
          },
        ],
      },
      { type: "h2", text: "If you'd rather meet people in an international crowd, practicing a language too" },
      {
        type: "p",
        text: "If you'd rather meet people who are themselves still building their social circle in Budapest, international communities mixing expats and locals are a good fit, because everyone there shows up with the same intention: talking to strangers.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Language Exchange / Networking",
            note: "Rotating conversations with locals and foreigners, regardless of your language level.",
            href: "/en/clubs/language-exchange",
          },
          {
            name: "Digital Nomads",
            note: "For people who just arrived in Budapest to work and want to meet people quickly and often.",
            href: "/en/clubs/digital-nomads",
          },
        ],
      },
      { type: "h2", text: "If you're looking for a community that fits a specific life situation" },
      {
        type: "p",
        text: "Sometimes what matters most is being around people in a similar life situation to yours. In these categories, that shared situation is itself the basis for meeting people.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Women's Community",
            note: "Group walks and conversation-focused meetups, specifically for women.",
            href: "/en/clubs/womens-community",
          },
          {
            name: "Parents / Families",
            note: "Daytime meetups you can bring your kid along to.",
            href: "/en/clubs/parents-families",
          },
          {
            name: "LGBTQ+ Community",
            note: "A safe, welcoming space where you don't have to explain yourself.",
            href: "/en/clubs/lgbtq",
          },
        ],
      },
      { type: "h2", text: "If inner recharge matters too, not just company" },
      {
        type: "clublist",
        items: [
          {
            name: "Yoga / Wellness",
            note: "Outdoor yoga sessions and wellness meetups, often followed by an alcohol-free social get-together.",
            href: "/en/clubs/yoga-wellness",
          },
          {
            name: "Meditation / Spirituality",
            note: "Self-discovery communities, independent of religion or organization.",
            href: "/en/clubs/meditation",
          },
          {
            name: "Catholic Communities",
            note: "Prayer groups, choirs, and discussion-based communities, many of which welcome newcomers.",
            href: "/en/clubs/catholic-communities",
          },
        ],
      },
      { type: "h2", text: "What if none of these categories immediately click?" },
      {
        type: "p",
        text: "That doesn't mean there's no format for you, just that you don't yet know exactly what you're looking for. In that case, start with whichever session has the lowest barrier to entry, one that's free and needs no gear or sign-up, and move on from there if the first group doesn't feel right.",
      },
      {
        type: "citation",
        text: "Harvard Business Review: why making friends gets harder as an adult, and what to do about it",
        href: "https://hbr.org/2022/05/how-to-make-friends-as-an-adult",
      },
      {
        type: "faq",
        items: [
          {
            q: "What if more than one category fits me?",
            a: "That's completely fine, and actually recommended: two or three parallel attempts show you faster which format fits you than waiting to finish one before trying the next.",
          },
          {
            q: "Do I have to pay to meet people in one of these communities?",
            a: "In most of the categories listed here, browsing and joining are free. Where there is a cost, for example court rental, the club states it on its own page.",
          },
          {
            q: "How long does it take to form a real acquaintance?",
            a: "Realistically two to three sessions with the same group. The first session almost never produces the first deep connection, and that's completely normal.",
          },
        ],
      },
    ],
  },
  {
    slug: "its-raining-or-cold-what-to-do-with-your-outdoor-community",
    title: "Outdoor communities in Budapest in bad weather: what to do when it's raining or cold",
    metaTitle: "Outdoor communities in Budapest in bad weather",
    description:
      "Running, hiking, and outdoor yoga are all weather-dependent. We cover which outdoor communities keep going in bad weather, and what to turn to when they don't.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "If your community is outdoors, autumn and winter will keep putting this question in front of you: go anyway in the rain, or skip it? One missed session is fine, but skipped sessions easily turn into a streak, and regular attendance is what makes it a community.",
      },
      { type: "h2", text: "Which outdoor communities hold up better in bad weather?" },
      {
        type: "p",
        text: "Running clubs are typically the most resilient: in light rain or cold, most groups keep going, and only call it off in extreme weather (icing, thunderstorms). Hiking is more sensitive, because the terrain matters as well as comfort: a muddy, slippery trail carries a different risk than a city sidewalk. Outdoor yoga and casual walking groups are the most weather-sensitive of all, because being outdoors is what they're for, and that's hard to enjoy in the rain.",
      },
      {
        type: "table",
        headers: ["Community type", "Weather resilience", "What to do"],
        rows: [
          ["Running club", "Fairly resilient", "Only check in advance for extreme weather"],
          ["Hiking", "Moderately sensitive", "Check trail conditions too, not just the sky"],
          ["Outdoor yoga, walking", "Very sensitive", "Expect it to be cancelled often in bad weather"],
          ["Street basketball, bike polo", "Moderately sensitive", "A wet court changes the nature of the game too"],
        ],
      },
      { type: "h2", text: "What to turn to when your outdoor session falls through?" },
      {
        type: "p",
        text: "Instead of skipping a week, it's worth having a backup: an indoor community you can slot in so your routine doesn't break entirely.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Board Games",
            note: "Completely weather-independent, always held at indoor venues, and usually weekly or more frequent. On Thursdays Andúril Társasjáték Klub, and on Tuesdays Casual Board Games and Beers, are both free.",
            href: "/en/clubs/board-games",
          },
          {
            name: "Book Club",
            note: "Not weekly, but still a good backup: an always-indoor fixed point if your weekly outdoor session falls through. Budapest Silent Book Club runs free sessions in libraries several times a month.",
            href: "/en/clubs/book-club",
          },
          {
            name: "Public Speaking",
            note: "Structured, indoor sessions that never depend on the weather.",
            href: "/en/clubs/public-speaking",
          },
          {
            name: "Yoga / Wellness",
            note: "If you want to move but not in the cold: H13 Kultpont's free weekly yoga and tai chi sessions are indoors, at fixed times, in District VIII. Register in advance, since places are limited.",
            href: "/en/clubs/yoga-wellness",
          },
        ],
      },
      {
        type: "p",
        text: "If you specifically want to move in bad weather too, sports like padel, tennis, or pickleball often have covered courts, so those communities are essentially weather-independent, though they come with a court fee. If bouldering interests you, an indoor gym (Fless, Mountex, Spider Club) is available year-round regardless of what's happening outside.",
      },
      { type: "h2", text: "Is it worth checking with the organizer in advance?" },
      {
        type: "p",
        text: "Yes, especially if you're traveling a distance to get there. Most communities post on Instagram stories or a short update if a given session is cancelled or moved due to bad weather, so it's worth checking their profile a couple of hours before heading out.",
      },
      {
        type: "citation",
        text: "Running Club Check-In: how to communicate a weather cancellation to your members",
        href: "https://runningclubcheckin.com/welcome-new-running-club-members/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do most running clubs cancel in the rain?",
            a: "Typically not, in light rain most groups keep going. They usually only cancel for extreme weather (thunderstorms, icing), and this is normally posted on Instagram in advance.",
          },
          {
            q: "What's the best indoor alternative if my outdoor community falls through?",
            a: "Board game communities are the most reliable, since they're completely weather-independent and most meet weekly.",
          },
          {
            q: "Is it worth pausing outdoor communities entirely for winter?",
            a: "Not necessarily. Many running clubs and hiking groups stay active all winter, only cancelling on the most extreme days. But if the activity itself depends on the weather (outdoor yoga, walks), it's more realistic to slot in an indoor community for those few months.",
          },
        ],
      },
    ],
  },
  {
    slug: "free-weekly-community-events-in-budapest",
    title: "Free weekly community events in Budapest, Monday to Sunday",
    metaTitle: "Free weekly community events in Budapest",
    description:
      "A day-by-day list of Budapest community sessions that are free, repeat at the same time every week, and that you can join alone as a beginner.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-26",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "It usually takes five or ten visits to become part of a community. According to a US study, it takes roughly 50 hours together to go from acquaintance to casual friend, and more than 200 hours to become close friends. That only happens if there's something you go back to at the same time every week.",
      },
      {
        type: "p",
        text: "So this list only includes sessions that are free or donation-based, happen weekly or fortnightly on a fixed day, and are open to beginners arriving alone. We checked every one in October 2026, but times can change, so check the community's own page before you go.",
      },
      { type: "h2", text: "Monday" },
      {
        type: "clublist",
        items: [
          {
            name: "H13 Kultpont yoga and tai chi",
            note: "Easy-to-follow yoga on Mondays and Thursdays from 18:30 at H13 Kultpont in District VIII, plus tai chi and qigong on Tuesdays from 17:30. No experience needed, but places are limited, so register in advance and bring your own mat. Classes are in Hungarian.",
            href: "/en/club/h13-kultpont-joga-es-tai-chi",
          },
          {
            name: "Cseppecskék Baba-Mama Klub",
            note: "Every other Monday from 10:30 in Óbuda, for children aged 0-4 and expecting mothers. The children sing and try out instruments, then the mothers swap experiences in a discussion circle; register on the website.",
            href: "/en/club/cseppecskek-baba-mama-klub",
          },
        ],
      },
      { type: "h2", text: "Tuesday" },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            note: "Coach-led runs on Tuesdays and Thursdays at 18:00 in Városliget, on the 2 km loop or the 200 m track, plus a trail run every other Saturday. Everyone from beginners to advanced runners is welcome, with slower and faster groups when needed.",
            href: "/en/club/garmin-running-club",
          },
          {
            name: "Óbudai közösségi futóedzés",
            note: "Tuesdays from 19:00 to 20:30 at the TVE track in District III, with a coach, running drills and supplementary strength work. The district council supports it, so it's free.",
            href: "/en/club/obudai-futoedzes",
          },
          {
            name: "Mozaik Med community run",
            note: "Every Tuesday from 18:00, usually on Margaret Island, in several pace groups for beginners and experienced runners. Free; current location and details are on their social pages.",
            href: "/en/club/mozaik-med-futas",
          },
          {
            name: "Casual Board Games and Beers",
            note: "Tuesdays from 17:00 at Beer People in District VI, in English and with no fixed start time, so you can drop in after work. No participation fee; you only pay for your own drinks.",
            href: "/en/club/casual-board-games-and-beers",
          },
        ],
      },
      { type: "h2", text: "Wednesday" },
      {
        type: "clublist",
        items: [
          {
            name: "New Balance Run Club Budapest",
            note: "Coach-led runs on Wednesdays at 18:30 and every other Saturday at 9:00, based at the University of Sports Science track on Csörsz utca. All levels welcome, no sign-up needed.",
            href: "/en/club/new-balance-run-club-budapest",
          },
          {
            name: "Budavári Baba-Mama Klub",
            note: "Wednesdays from 10:30 at the Márai Sándor Cultural Centre on Krisztina tér, for children aged 0-3. No booking needed, and the facilitators make a point of helping parents get to know each other.",
            href: "/en/club/budavari-baba-mama-klub",
          },
          {
            name: "Sant'Egidio Community",
            note: "Prayer evenings on Wednesdays and Fridays from 18:30 at the Gát utca church in District IX, followed by a shared dinner with guests in need. A good fit if you'd like hands-on helping alongside prayer.",
            href: "/en/club/sant-egidio-kozosseg-budapest",
          },
        ],
      },
      { type: "h2", text: "Thursday" },
      {
        type: "clublist",
        items: [
          {
            name: "Andúril Társasjáték Klub",
            note: "Thursdays from 18:00 to 23:00 on Visegrádi utca in District XIII, with nearly a thousand games and game masters who explain the rules. Check their Facebook page before going in case a session is cancelled.",
            href: "/en/club/anduril-tarsasjatek-klub",
          },
          {
            name: "Diamond Way English meditation",
            note: "Thursdays at 19:00 on Rózsák tere in District VII, in English, with 30-40 minutes of guided meditation. Newcomers can arrive at 18:30 for a short introduction, and nobody is expected to join anything.",
            href: "/en/club/gyemant-ut-angol-meditacio",
          },
          {
            name: "Runanas",
            note: "A social run every Thursday evening, with coffee afterwards, and a motto that every pace is welcome. The meeting point changes and the monthly plan is posted on Instagram.",
            href: "/en/club/runanas",
          },
        ],
      },
      { type: "h2", text: "Friday and Saturday" },
      {
        type: "clublist",
        items: [
          {
            name: "Szimpozion Klub",
            note: "An LGBTQ+ social evening every second Saturday from 19:30 in District VII, with music, conversation, film screenings and board games. No entry fee; they ask for a 1,500 Ft donation or some food or drink to share.",
            href: "/en/club/szimpozion-klub",
          },
          {
            name: "Gradient Hiking",
            note: "A full-day hike roughly every one to two weeks on Saturday or Sunday, to the Pilis, Börzsöny or Buda Hills, with an English-speaking group. You only pay for public transport; hikes are posted on Meetup.",
            href: "/en/club/gradient-hiking",
          },
        ],
      },
      {
        type: "p",
        text: "On Fridays the Sant'Egidio prayer evening mentioned under Wednesday repeats, and on alternate Saturday mornings both the Garmin Running Club trail run and the New Balance Run Club group run are free too.",
      },
      { type: "h2", text: "Sunday" },
      {
        type: "clublist",
        items: [
          {
            name: "Heti Betevő",
            note: "Sunday meal service for people in need: at Kisüzem in District VII they start preparing at 11:00 and serve from 13:00 to 15:30. You can sign up for individual Sundays, by email for the District VII group.",
            href: "/en/club/heti-betevo",
          },
          {
            name: "Input young adult community",
            note: "Sundays from 18:45 to 20:00 at the Jesuit Church of the Sacred Heart in District VIII, for ages 25-33, after the 17:30 Mass. A good way in if you're past university and looking for working people your own age. It runs in Hungarian.",
            href: "/en/club/input-fiatal-felnott-kozosseg",
          },
        ],
      },
      { type: "h2", text: "Not tied to one day, but regular" },
      {
        type: "clublist",
        items: [
          {
            name: "Óbudai Nordic Walking Klub",
            note: "Coach-led Nordic walking several times a week, all year round, from Óbuda and Hajógyári Island. They lend you the poles, and current times are on their website.",
            href: "/en/club/obudai-nordic-walking-klub",
          },
          {
            name: "Budapest Silent Book Club",
            note: "Several sessions a month, in English and Hungarian, including at the Szabó Ervin Library. Everyone reads their own book in silence, then you can chat; sign up on Meetup in advance.",
            href: "/en/club/budapest-silent-book-club",
          },
          {
            name: "DevBP",
            note: "One evening a month of English-language developer talks, then informal networking at Budapest tech company offices. Free, but places are limited, so sign up early.",
            href: "/en/club/devbp",
          },
        ],
      },
      { type: "h2", text: "How to get the most out of this" },
      {
        type: "list",
        items: [
          "Pick one: a fixed weekly session is worth more than five occasional ones",
          "Go at least three times before deciding whether it's for you",
          "Check the community's page before you set off, as times and venues can change",
          "Where registration is needed (H13, Silent Book Club, DevBP), sign up early, since places fill fast",
        ],
      },
      {
        type: "citation",
        text: "University of Kansas: how many hours it takes to make a friend",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      {
        type: "faq",
        items: [
          {
            q: "Are these really completely free?",
            a: "Yes, none of them charges a participation fee. Szimpozion Klub asks for a donation (1,500 Ft or some food to share), and at the bar-based session you pay for your own drinks.",
          },
          {
            q: "Which day has the most free events?",
            a: "Tuesday and Thursday: you can choose between coached runs, a board game night, yoga, tai chi and meditation.",
          },
          {
            q: "Can I go alone?",
            a: "Yes, every session here is open to people arriving alone and to beginners. Structured formats such as a coached run, a yoga class or board games with a game master are the easiest to start alone.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse every community, including paid ones and those that don't meet weekly, by category on the [Budapesti Közösségek list](/en/clubs).",
      },
    ],
  },
  {
    slug: "quiet-communities-for-introverts-in-budapest",
    title: "Quiet communities for introverts in Budapest: where you don't have to keep talking",
    metaTitle: "Communities for introverts in Budapest",
    description:
      "Silent reading, meditation, Nordic walking, board games and volunteering: free Budapest communities built around an activity, not small talk.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-26",
    updatedAt: "2026-10-26",
    body: [
      {
        type: "p",
        text: "As an introvert, you may well like being around people, while open-ended small talk, the round of introductions and a loud bar drain your energy fast, until you stop enjoying the evening.",
      },
      {
        type: "p",
        text: "In the communities below, the activity sets the frame: you read, meditate, walk, play or work, and conversation happens on the side, at your own pace. All of them are free, and you can go alone.",
      },
      { type: "h2", text: "Where you don't have to talk much" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Silent Book Club",
            note: "Here the silence is the programme: everyone reads their own book for about an hour, and you can chat afterwards only if you feel like it. Introductions are short and nobody quizzes you. There are English and Hungarian sessions, free, with sign-up on Meetup.",
            href: "/en/club/budapest-silent-book-club",
          },
          {
            name: "Diamond Way English meditation",
            note: "Every Thursday at 19:00, 30-40 minutes of shared, silent meditation on Rózsák tere, where being there is enough and you don't need to say a word. It's a Buddhist centre, but nobody expects you to join anything. Free, in English.",
            href: "/en/club/gyemant-ut-angol-meditacio",
          },
          {
            name: "Óbudai Nordic Walking Klub",
            note: "You walk side by side, which is a far less draining setting for conversation than sitting face to face. If you don't feel like talking, you just walk while the coach focuses on technique. Free, and they lend you the poles.",
            href: "/en/club/obudai-nordic-walking-klub",
          },
          {
            name: "Andúril Társasjáték Klub",
            note: "The rules of the game decide who talks when and about what, so you don't have to find a topic. Game masters explain the rules, and you sit at a table with four or five people. Thursdays, free entry.",
            href: "/en/club/anduril-tarsasjatek-klub",
          },
          {
            name: "Heti Betevő",
            note: "On Sundays you prepare and serve food with a team, so you have a concrete task, and conversation comes naturally while you work. Because of the shared goal, you don't need to actively mingle to end up knowing people. You can sign up for individual Sundays.",
            href: "/en/club/heti-betevo",
          },
          {
            name: "Gradient Hiking",
            note: "A full-day hike leaves plenty of time to walk in silence, and when you do talk, it's usually one-on-one on the trail. The group runs hikes on a volunteer basis; you only pay for public transport.",
            href: "/en/club/gradient-hiking",
          },
          {
            name: "H13 Kultpont yoga and tai chi",
            note: "In a yoga or tai chi session your attention turns inward, and nobody expects conversation while you practise. If you'd like to chat afterwards, the small group makes that easy too. Free, with registration in advance; classes are in Hungarian.",
            href: "/en/club/h13-kultpont-joga-es-tai-chi",
          },
        ],
      },
      { type: "h2", text: "Why are these formats easier?" },
      {
        type: "p",
        text: "According to a Harvard Health article, introverts do best in groups built around a shared interest that run on a predictable, set schedule. When you know exactly when something starts and ends, you can budget your energy and don't have to worry about being stuck in a conversation with no way out.",
      },
      {
        type: "citation",
        text: "Harvard Health: an introvert's guide to socializing",
        href: "https://www.health.harvard.edu/health/an-introverts-guide-to-socializing",
      },
      { type: "h2", text: "How to start without wearing yourself out" },
      {
        type: "list",
        items: [
          "Start with one session a week, in one community",
          "Arrive a few minutes before the start, not much earlier, so you're not stuck in a long unstructured wait",
          "Feel free to leave after the main part; nobody expects you to stay",
          "If a community turns out to be too loud, that's about the format, not you: try a quieter one",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Can I build a lasting community as an introvert?",
            a: "Yes. Introverts tend to want fewer but deeper connections, and a small, regular community is made for exactly that. Choose a format that doesn't drain you.",
          },
          {
            q: "What's the difference between being introverted and being scared to go alone?",
            a: "Introversion is about energy: social situations tire you even when you enjoy them. Fear is the anxiety before the situation. If that's the bigger hurdle, our post How to join a community if you're scared to go alone? will help.",
          },
          {
            q: "Do I have to talk at the first session?",
            a: "Not at any of the communities above. At the Silent Book Club and the meditation, silence is literally the programme.",
          },
        ],
      },
      {
        type: "p",
        text: "You can browse the full list by category on Budapesti Közösségek.",
      },
    ],
  },
  {
    slug: "what-is-a-silent-book-club",
    title: "What is a Silent Book Club? The quiet book club with no assigned reading",
    metaTitle: "What is a Silent Book Club?",
    description:
      "At a Silent Book Club everyone reads their own book in silence for about an hour, then chats if they like. What the format is, how it works in Budapest, and who it suits.",
    kind: "guide",
    category: "Könyvklub",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-29",
    body: [
      {
        type: "p",
        text: "Two things usually stand in the way of a classic book club: the deadline to finish the shared book, and having to discuss it with strangers straight away. Silent Book Club removes both. Everyone brings their own book, and for most of the evening you read together in silence.",
      },
      {
        type: "p",
        text: "The format started in 2012 and has spread worldwide: according to the organisers, more than 2,200 local chapters run in 70 countries, with over a million members. They call it an \"introvert happy hour\".",
      },
      { type: "h2", text: "How does a session work?" },
      {
        type: "list",
        items: [
          "You arrive and briefly introduce yourself: your name and what you're reading",
          "For about an hour everyone reads their own book in silence, on paper or an e-reader",
          "Afterwards, anyone who wants to can chat: about their books, recommendations or anything else",
          "If you'd rather leave after the quiet part, that's completely fine",
        ],
      },
      { type: "h2", text: "Where is there a silent book club in Budapest?" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Silent Book Club",
            note: "The Budapest group runs several sessions a month, in English and Hungarian, including at the central Szabó Ervin Library and the Körút Library, plus a monthly discussion book club around a shared title. It's free, but places are limited, so you need to RSVP on Meetup.",
            href: "/en/club/budapest-silent-book-club",
          },
        ],
      },
      { type: "h2", text: "How is it different from a classic book club?" },
      {
        type: "table",
        headers: ["", "Classic book club", "Silent Book Club"],
        rows: [
          ["Reading", "A shared, pre-assigned book", "Everyone brings their own"],
          ["Preparation", "Finish the book before the meeting", "None, you read there"],
          ["Conversation", "Most of the evening", "Only at the end, and optional"],
          ["Best for", "Anyone who likes to dig deep into one book", "Anyone who wants to read in company, no pressure"],
        ],
      },
      { type: "h2", text: "Who is it for?" },
      {
        type: "p",
        text: "People who want to read regularly but always get distracted at home, and people who find open-ended mingling draining. Here the shared silence is the connection, and conversation comes naturally afterwards because everyone has a book to talk about. Arriving alone won't make you stand out, since for most of the session everyone is in their own book anyway.",
      },
      {
        type: "citation",
        text: "Silent Book Club: the movement's official site",
        href: "https://silentbook.club/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to bring a book?",
            a: "Yes, your own: any book, or an e-reader. There's no shared title, and nobody judges what you read.",
          },
          {
            q: "Do I have to talk after the quiet part?",
            a: "No. Conversation is optional, and you can leave after the silent reading if you prefer.",
          },
          {
            q: "Does the Budapest silent book club cost anything?",
            a: "No, it's free, but you need to RSVP on Meetup because places are limited. If the venue is a café, you pay for your own order.",
          },
        ],
      },
      {
        type: "p",
        text: "You'll find the other Budapest book clubs, including classic shared-book ones, in our [Book clubs in Budapest post](/en/blog/book-clubs-in-budapest) and on the [Budapesti Közösségek list](/en/clubs/book-club).",
      },
    ],
  },
  {
    slug: "how-to-start-a-book-club-in-budapest",
    title: "How to start a book club in Budapest, step by step",
    metaTitle: "How to start a book club in Budapest",
    description:
      "How many people you need, where to meet, how to pick books and what the first meeting needs: a practical guide to starting your own book club in Budapest.",
    kind: "guide",
    category: "Könyvklub",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-29",
    body: [
      {
        type: "p",
        text: "Budapest has only a handful of public book clubs, and some of them are ticketed or fill up fast. The good news is that a book club is one of the easiest communities to start: no room, gear or money needed, just a few people, a book and a fixed date.",
      },
      { type: "h2", text: "1. Decide what kind of club you want" },
      {
        type: "list",
        items: [
          "Shared book or silent format: everyone reads the same title, or everyone brings their own, as at Silent Book Club",
          "Genre: literary fiction, non-fiction, crime, sci-fi, or a mix as members suggest",
          "Language: Hungarian, English, or a language-practice club reading in a foreign language",
          "Who it's for: friends, colleagues, or an open club for strangers",
        ],
      },
      { type: "h2", text: "2. How many people do you need?" },
      {
        type: "p",
        text: "Australia Reads' guide recommends around 8-10 members: enough that there's still a conversation when a few people can't make it, but small enough that everyone gets a say. You can start with fewer: three or four committed people are plenty for a first meeting, and others follow.",
      },
      { type: "h2", text: "3. Where to meet in Budapest" },
      {
        type: "list",
        items: [
          "A quieter café or tea house on a weekday evening, when big tables are free: book ahead",
          "A library: several Budapest libraries already host book clubs, so it's worth asking whether they have a community space",
          "At home: comfortable for friends, but for strangers a public place is better for the first few meetings",
          "Online or hybrid, if members live in different parts of the city",
        ],
      },
      { type: "h2", text: "4. How often?" },
      {
        type: "p",
        text: "Once a month is the most common rhythm: enough time to read an average book comfortably, and regular enough that you get to know each other within a few months. Pick a fixed pattern, such as the last Thursday of every month, so nobody has to coordinate dates every time.",
      },
      { type: "h2", text: "5. The first meeting" },
      {
        type: "list",
        items: [
          "Start with a short round of introductions: name, and the last book you loved",
          "Agree the ground rules: what you'll read, how often, and that it's fine to come having read only half",
          "Ask everyone to bring two book suggestions and pick the next one from those",
          "Before everyone leaves, fix the next book and date",
        ],
      },
      { type: "h2", text: "6. How to keep it going" },
      {
        type: "list",
        items: [
          "Rotate who leads the discussion: each time someone different brings three or four questions",
          "Books can be borrowed from a library, so taking part doesn't have to cost anything",
          "Criticise the book, not each other: worth saying out loud at the start",
          "Keep a shared group chat with the next date and book always pinned",
        ],
      },
      { type: "h2", text: "How to find members" },
      {
        type: "p",
        text: "If you're starting an open club, the best channels are Meetup, district and interest-based Facebook groups, and Instagram. As an open, free club you can also submit it to the [Budapesti Közösségek list](/en/clubs) with the List your club button, so people looking for exactly this can find you.",
      },
      {
        type: "citation",
        text: "Australia Reads: how to start and run a book club",
        href: "https://australiareads.org.au/?p=10727",
      },
      {
        type: "faq",
        items: [
          {
            q: "How much does it cost to start a book club?",
            a: "Practically nothing. If you meet in a café, everyone pays for their own order, and books can be bought or borrowed from a library.",
          },
          {
            q: "What if only two or three people turn up the first time?",
            a: "That's completely normal, and a small table often makes for a better conversation. Most clubs start small and grow because they meet regularly.",
          },
          {
            q: "Who picks the book?",
            a: "A proven approach is that everyone brings suggestions and you vote, or that a different person chooses each month. What matters is agreeing the rule up front so you don't have to debate it every time.",
          },
        ],
      },
      {
        type: "p",
        text: "If you'd rather join a club that already exists, you'll find the open Budapest book clubs in our [Book clubs in Budapest post](/en/blog/book-clubs-in-budapest) and on the [Budapesti Közösségek list](/en/clubs/book-club).",
      },
    ],
  },
  {
    slug: "how-language-exchange-works-in-budapest",
    title: "Language exchange in Budapest: how it works and where to practise",
    metaTitle: "Language exchange in Budapest: how it works, where to go",
    description:
      "Tandem partner or language exchange night? How to find a partner in Budapest, how to split the time, and what to expect at your first event.",
    kind: "guide",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "Language exchange is simple: you help someone with a language you speak well, and they help you with the one you are learning. You don't need a teacher or fees: a partner is enough, or a table where others came to practise too. In Budapest it comes in two main forms, and each has its own strengths.",
      },
      { type: "h2", text: "Tandem partner or language exchange night?" },
      {
        type: "table",
        headers: ["", "Tandem partner", "Language exchange or social night"],
        rows: [
          ["How many people?", "Two of you", "Ten to fifty people at smaller tables"],
          ["How often?", "Whenever you agree, usually weekly", "Fixed time, weekly or monthly"],
          ["Good for", "Focused practice, corrections, your own pace", "Speaking confidence, different accents, new friends"],
          ["Effort needed", "Finding a partner and agreeing on times", "Almost none, you just show up"],
          ["Best for", "People with a concrete goal, like an exam or work", "People who mainly want company and conversation"],
        ],
      },
      { type: "h2", text: "What makes a good tandem?" },
      {
        type: "p",
        text: "The tandem guide from the University of Münster's language centre names two principles: reciprocity and autonomy. Reciprocity, because both of you should get the same amount out of the time together. Autonomy, because each person decides what and how they want to practise; your partner helps but doesn't teach.",
      },
      {
        type: "list",
        items: [
          "Split the time evenly: in an hour, half an hour for each language",
          "Say up front how much correcting you want, every mistake or only the recurring ones",
          "Bring a topic: an article, an episode of a series or your week is enough to keep things going",
          "Pick a fixed time and place, since regular short sessions beat occasional long ones",
          "If the chemistry isn't there, it's completely normal to look for a new partner",
        ],
      },
      {
        type: "citation",
        text: "University of Münster language centre: tips for tandem learning",
        href: "https://www.uni-muenster.de/Sprachenzentrum/en/tandem/tipps.html",
      },
      { type: "h2", text: "Where to find a tandem partner in Budapest" },
      {
        type: "list",
        items: [
          "Language exchange sites and apps such as My Language Exchange, where you can search by language and city",
          "Language exchange and social nights, where many people meet their future tandem partner",
          "Universities: plenty of Hungarian students want an English, German or Spanish partner, so watch the student groups",
          "Expat Facebook groups, where tandem requests come up regularly",
        ],
      },
      { type: "h2", text: "Communities where you can practise right away" },
      {
        type: "clublist",
        items: [
          {
            name: "International Socializing in Budapest",
            href: "/en/club/international-socializing-budapest",
            note: "An English-language social night every Saturday from 20:00 at Kovász Kultúrbár in District VIII. A Meetup group with thousands of members, an easy first step into an international crowd.",
          },
          {
            name: "Kerek Perec Hungarian Club",
            href: "/en/club/kerek-perec-hungarian-club",
            note: "A Hungarian language club started by language teachers, with playful practice and group outings. The best fit on this list if you live in Budapest and want to actually speak Hungarian.",
          },
          {
            name: "unplugged club Budapest",
            href: "/en/club/unplugged-club-budapest",
            note: "A phone-free community for locals and expats with changing weekly events. Events run in English with a mixed crowd, without language exchange tables.",
          },
          {
            name: "Havervagy",
            href: "/en/club/havervagy",
            note: "Friendship evenings at small tables where conversation partners rotate every 25-30 minutes. Held in Hungarian, so good practice for advanced learners.",
          },
        ],
      },
      { type: "h2", text: "Tips for your first language exchange night" },
      {
        type: "list",
        items: [
          "Arrive early while it's still quiet: it's easier to start talking in a small group",
          "Prepare two or three sentences to introduce yourself in the language you're practising",
          "Don't get stuck at one table, moving on is completely normal at these events",
          "If a conversation goes well, swap contacts: a regular tandem partner speeds things up a lot",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Does language exchange cost money in Budapest?",
            a: "A tandem is free, since it's mutual help. At language exchange nights you usually just pay for your drinks, and some clubs ask for a small participation fee.",
          },
          {
            q: "What level do I need?",
            a: "It's worth starting from a basic level. As a beginner a tandem works better because your partner adapts to your pace; at a busy event you'll mostly practise listening.",
          },
          {
            q: "Can I practise Hungarian through language exchange in Budapest?",
            a: "Yes. Many Hungarians are looking for English or other native speakers, so offering your language in return works well. The Kerek Perec Hungarian Club is built specifically around practising Hungarian.",
          },
        ],
      },
      {
        type: "p",
        text: "For specific places, see our [Language exchange and networking communities in Budapest post](/en/blog/language-exchange-networking-communities-budapest) and the language exchange category on the [Budapesti Közösségek list](/en/clubs/language-exchange).",
      },
    ],
  },
  {
    slug: "how-long-does-it-take-to-make-friends",
    title: "How long does it take to make a friend? What research says, and how to use it in Budapest",
    metaTitle: "How long does it take to make friends? 50, 90, 200 hours",
    description:
      "Research suggests about 50 hours together to become casual friends and over 200 for a close friend. Here's how to use regular community meetups in Budapest to get there.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "Lots of people go to a social event, have a great chat with someone, and never see them again. That's normal: a single nice conversation rarely turns into a friendship on its own. It takes time and repetition, and research puts fairly concrete numbers on it.",
      },
      { type: "h2", text: "How many hours does a friendship take?" },
      {
        type: "p",
        text: "In 2018, Jeffrey Hall, a communication researcher at the University of Kansas, looked at how much time together it takes to reach each level of friendship. He found that it takes roughly 50 hours to go from acquaintance to casual friend, about 90 hours to become friends, and more than 200 hours before someone feels like a close friend. Time spent working together counts for much less than time spent hanging out, talking and playing.",
      },
      {
        type: "citation",
        text: "University of Kansas: study reveals the number of hours it takes to make a friend",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      {
        type: "table",
        headers: ["Level", "Roughly this much time together", "With a two-hour weekly meetup"],
        rows: [
          ["Casual friend", "about 50 hours", "around six months"],
          ["Friend", "about 90 hours", "roughly a year"],
          ["Close friend", "200+ hours", "several years, or several shared activities"],
        ],
      },
      {
        type: "p",
        text: "The table is only a rough estimate, since a coffee or a hike outside the regular meetup speeds things up a lot. One evening is still too little: you need to see the same people many times.",
      },
      { type: "h2", text: "Why a weekly club beats a big one-off event" },
      {
        type: "list",
        items: [
          "You see the same people again, so you don't start from zero every time",
          "There's a shared topic: running, a game or a book carries the conversation",
          "Because it's regular, nobody has to organise the next meeting, it's already there",
          "At a big one-off event you talk briefly to many people; at a small club you talk to fewer, but more deeply",
        ],
      },
      { type: "h2", text: "Weekly communities where the hours add up" },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            href: "/en/club/garmin-running-club",
            note: "Coached group training in Városliget on Tuesday and Thursday evenings. Two sessions a week add up quickly.",
          },
          {
            name: "Andúril Board Game Club",
            href: "/en/club/anduril-tarsasjatek-klub",
            note: "Every Thursday evening in District XIII, with game masters. Conversation flows naturally during a longer game.",
          },
          {
            name: "Casual Board Games and Beers",
            href: "/en/club/casual-board-games-and-beers",
            note: "A relaxed, English-language board game night every Tuesday in District VI; turn up whenever you can.",
          },
          {
            name: "Heti Betevő",
            href: "/en/club/heti-betevo",
            note: "Volunteer food distribution every Sunday. Working towards a shared goal often brings people together faster than a casual evening.",
          },
        ],
      },
      { type: "h2", text: "How to move past being acquaintances" },
      {
        type: "list",
        items: [
          "Go regularly for at least two or three months: after the first few times people start to recognise you",
          "Arrive a few minutes early or stay afterwards, since the best conversations often happen before and after",
          "Remember names and a detail or two people mentioned, and ask about it next time",
          "Take the initiative: a simple 'shall we grab a coffee after?' is far less awkward than you'd think",
          "If you click with someone, invite them to something else too; time outside the club speeds friendship up the most",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "How long does it take to make friends in a new community?",
            a: "According to Jeffrey Hall's research, about 50 hours together for a casual friendship and around 90 for a friendship. With one or two meetups a week that can mean a few months to a year, but time spent together outside the meetup speeds it up a lot.",
          },
          {
            q: "Why didn't I become friends with someone I had a great chat with at an event?",
            a: "Because one conversation is only a few minutes or hours out of the dozens needed. Without a next time, the connection stalls. That's why regularly meeting communities work better than one-off events.",
          },
          {
            q: "Does quantity or quality matter more?",
            a: "Both. Hours matter, but Hall's research suggests that relaxing, talking and playing together add far more than just sitting next to each other at work.",
          },
        ],
      },
      {
        type: "p",
        text: "If you're not sure which community suits you, our post on where to meet people in Budapest helps you choose, and the full list is on the [Budapesti Közösségek clubs page](/en/clubs).",
      },
    ],
  },
  {
    slug: "friendship-apps-and-dinners-with-strangers-in-budapest",
    title: "Friendship apps and dinners with strangers in Budapest: what actually works?",
    metaTitle: "Friendship apps in Budapest: Timeleft, Bumble For Friends, Meetup",
    description:
      "Timeleft dinners, Bumble For Friends, Meetup and friendship evenings: what each is good for in Budapest, and how to turn a first meeting into a lasting friendship.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    body: [
      {
        type: "p",
        text: "In recent years more and more apps and services are built for making friends. Several of them work in Budapest: in some an algorithm seats you at dinner with strangers, in others you swipe through profiles like on a dating app, only looking for friends. Here's what each is good for.",
      },
      { type: "h2", text: "The best-known options" },
      {
        type: "clublist",
        items: [
          {
            name: "Timeleft",
            href: "https://timeleft.com/budapest/",
            note: "The app matches four to six strangers by personality and books a table at a restaurant it picks. In Budapest there are dinners on Wednesday and Friday at 8 pm and coffee meetups on Saturday afternoons. You book through the app.",
          },
          {
            name: "Bumble For Friends",
            href: "https://bumble.com/bff",
            note: "Bumble's separate friend-finding app: you browse profiles and can message each other when the interest is mutual. Good if you prefer to get to know someone one-on-one by message first.",
          },
          {
            name: "Meetup",
            href: "https://www.meetup.com/find/hu--budapest/",
            note: "A site for groups: hikes, language exchange, board games, tech. Regularly meeting groups turn into lasting friendships more easily than a one-off dinner.",
          },
          {
            name: "Havervagy",
            href: "/en/club/havervagy",
            note: "Hungarian-language friendship evenings at small tables, with conversation partners rotating every 25-30 minutes, so you meet lots of people in one night.",
          },
        ],
      },
      { type: "h2", text: "Which format should you choose?" },
      {
        type: "table",
        headers: ["Format", "Upside", "Downside"],
        rows: [
          ["Dinner with strangers", "Everything is organised, you just show up", "A new group every time, you rarely meet the same people again"],
          ["Friendship app", "You can see who you're meeting in advance", "Lots of messaging, many meetups never happen"],
          ["Friendship evening", "Many people in one night", "Short conversations, following up is on you"],
          ["Weekly hobby club", "The same people again and again, a shared topic", "Slower start, it takes a few sessions to settle in"],
        ],
      },
      { type: "h2", text: "How to get the most out of it" },
      {
        type: "p",
        text: "Apps and one-off events help with the first step: they get you out and sit you at a table with strangers. Friendship, though, depends on meeting again. Research suggests it takes about 50 hours together for someone to become a casual friend, and a single dinner can't provide that.",
      },
      {
        type: "list",
        items: [
          "If you clicked with someone, ask for their contact that same day and suggest a concrete next plan",
          "Use the app as a way in, but also pick a weekly club where you'll see the same faces",
          "Don't judge a format by one evening: one awkward table doesn't mean it isn't for you",
          "Make first meetings in public places and tell someone where you're going, especially with apps",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Is Timeleft available in Budapest?",
            a: "Yes, Timeleft runs dinners in Budapest, typically on Wednesday and Friday at 8 pm, plus coffee meetups on Saturday afternoons. Current dates and booking are in the app.",
          },
          {
            q: "What's the best app to make friends in Budapest?",
            a: "It depends on what you want. If you don't want to organise anything, a Timeleft dinner is the easiest. If you'd rather message first, Bumble For Friends. If you want a lasting circle, a regularly meeting club on Meetup or on the Budapesti Közösségek list is the safest bet.",
          },
          {
            q: "Isn't it awkward to have dinner with strangers?",
            a: "The first few minutes can feel unusual, but everyone came for the same reason, so it loosens up quickly. If you're unsure, start with a shorter coffee meetup or a club where an activity, such as a board game or a run, carries the conversation.",
          },
        ],
      },
      {
        type: "p",
        text: "If you'd rather find a community that meets regularly, browse our [social clubs in Budapest](/en/clubs) by category, and read our [post on how long it takes to make friends](/en/blog/how-long-does-it-take-to-make-friends) to see why sticking with it pays off.",
      },
    ],
  },
  {
    slug: "christmas-volunteering-in-budapest",
    title: "Christmas volunteering in Budapest: December drives and one-off shifts",
    metaTitle: "Christmas volunteering in Budapest 2026: where to help in December",
    description:
      "Shoebox gifts, donation coupons, food handouts and an animal shelter: December volunteering and donation options in Budapest, with deadlines and how to sign up.",
    kind: "guide",
    category: "Önkéntesség / Közösségi akció",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Lots of people want to help in December, but some of the big national drives already happen in November. In 2026 the Hungarian Food Bank's collection ran from 13 to 15 November and the Red Cross winter collection on 6 and 7 November. This post lists what you can still join in December, most of it for a single occasion.",
      },
      { type: "h2", text: "December drives with deadlines" },
      {
        type: "clublist",
        items: [
          {
            name: "Shoebox appeal (Baptista Szeretetszolgálat)",
            href: "https://www.ciposdoboz.hu/gyujtopontok/",
            note: "You pack a shoebox gift for a child aged 0-18 and drop it at a collection point, with no sign-up needed. According to the official site, the last day is 20 December. We cover the deadline, what not to pack and Budapest drop-off points by district in a separate post: Christmas shoebox appeal 2026 in Budapest.",
          },
          {
            name: "Szeretet éhség campaign (Hungarian Interchurch Aid)",
            href: "https://segelyszervezet.hu/kampanyok/szeretet-ehseg/",
            note: "The organisation's 31st Advent campaign. From 16 November to 31 December you can buy 300 forint donation coupons at Tesco checkouts, and you can also give through the 1353 donation line or online. They also have a donation point at the Advent Bazilika market on Szent István tér.",
          },
          {
            name: "Animals' Santa day (Rex Állatsziget)",
            href: "https://allatsziget.hu/programok/allatok-mikulasa-az-allatszigeten/",
            note: "On Saturday 5 December the Rex animal shelter holds a family event with Santa at 11:00 and crafts. They collect dog and cat food and cat litter for the shelter animals.",
          },
          {
            name: "Csillagszóró (Hungarian Maltese Charity Service)",
            href: "https://www.maltai.hu/",
            note: "You put together a named gift for a child in one of the 113 disadvantaged villages the charity supports, based on the child's wish. Details and sign-up are on the Maltese Charity's site, in Hungarian.",
          },
        ],
      },
      { type: "h2", text: "Places where you can help once in December" },
      {
        type: "p",
        text: "These communities work all year, December included. More people sign up in December, so message them a week or two in advance.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Heti Betevő",
            href: "/en/club/heti-betevo",
            note: "Hot meals are cooked and handed out every Sunday. At Kisüzem in District VII cooking starts around 11:00 and the handout runs from 13:00 to 15:30. Sign up for this one at onkentesek@hetibetevo.hu; for Gólya in District VIII, sign up through their Facebook group.",
          },
          {
            name: "Budapest Bike Maffia: Vitamin Kommandó",
            href: "/en/club/budapest-bike-maffia",
            note: "Every Tuesday and Thursday from 18:00 volunteers make sandwiches and deliver them by bike to people in need, starting from Budapest School in District XIII (Pozsonyi út 10). You can join for one evening, but places fill up, so sign up about two weeks ahead.",
          },
          {
            name: "Hungarian Food Bank",
            href: "/en/club/magyar-elelmiszerbank",
            note: "Beyond the November drive, you can sign up for one-off warehouse shifts (sorting, packing) at their District XVII warehouse or for rescuing food after events, using the form on their site. They contact you with current openings.",
          },
          {
            name: "Rex Kutyaotthon",
            href: "https://rex.hu/hu/onkentesseg/onkenteseknek/onkentes-jelentkezes/",
            note: "Volunteers can walk dogs at the shelter, with walking slots published in a calendar. You can sign up from age 16, with parental consent under 18.",
          },
        ],
      },
      { type: "h2", text: "Christmas meals for people in need" },
      {
        type: "p",
        text: "The Ételt az Életért Foundation, linked to the Hare Krishna community, has held a Christmas meal in Népliget park for many years. In 2025 it was the 35th edition: from 24 to 26 December about ten thousand people were served, with help from many volunteers. The 2026 dates have not been announced yet.",
      },
      {
        type: "p",
        text: "The Sant'Egidio Community holds Christmas lunches with the poor around the world, and the Budapest group counts it among its main events of the year. They meet at the Kaniziusz Szent Péter church in District IX. If you'd like to help, ask them in person at one of their Wednesday or Friday evening gatherings.",
      },
      {
        type: "citation",
        text: "Economx (Hungarian): Christmas meal in Népliget, 2025",
        href: "https://www.economx.hu/befektetes/2025/12/23/nyugdijas-karacsony-etelosztas-raszorulo-821398/",
      },
      { type: "h2", text: "Tips for December" },
      {
        type: "list",
        items: [
          "Sign up early: more people volunteer in December, so popular slots fill weeks ahead",
          "If a date is full, ask when the next free slot is: Heti Betevő cooks every Sunday in January too",
          "Dress in layers for holiday events, since food handouts are often outdoors",
          "If you're short on time, a shoebox or a donation coupon helps without any shift",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Where can I volunteer at Christmas in Budapest?",
            a: "In December you can help on Sundays with Heti Betevő, on Tuesday and Thursday evenings with Bike Maffia's Vitamin Kommandó, in one-off shifts at the Food Bank, or at the Rex dog shelter. The Christmas meal in Népliget ran from 24 to 26 December in 2025.",
          },
          {
            q: "What is the deadline for the shoebox appeal?",
            a: "According to the official site, 20 December at the latest. The Millenáris AdományPark collection point in Budapest takes boxes from 1 to 20 December.",
          },
          {
            q: "Can I volunteer just once?",
            a: "Yes. You can sign up for a single Sunday with Heti Betevő, a single evening with Bike Maffia, or a one-off warehouse shift with the Food Bank, without membership.",
          },
        ],
      },
      {
        type: "p",
        text: "For options that run all year, see our [Volunteer opportunities in Budapest post](/en/blog/volunteer-opportunities-in-budapest) and the volunteering category on the [Budapesti Közösségek list](/en/clubs/volunteering).",
      },
    ],
  },
  {
    slug: "alone-for-the-holidays-in-budapest",
    title: "Alone for the holidays in Budapest? Community events in December",
    metaTitle: "Christmas alone in Budapest: December community events",
    description:
      "Spending Christmas in Budapest on your own? Announced December club meetups, Christmas market hours on 24-26 and 31 December, and where you can help out.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-23",
    body: [
      {
        type: "p",
        text: "Plenty of people spend the holidays in Budapest on their own: expats who don't fly home, students, or anyone for whom it worked out that way this year. Some communities pause at the end of December, but a few have already listed events over the holidays. We collected them from the organisers' own pages.",
      },
      { type: "h2", text: "Announced December events" },
      {
        type: "table",
        headers: ["When", "What", "Where", "Language"],
        rows: [
          ["Friday 4 December, 18:00", "Budapest Silent Book Club, December Hungarian session", "Venue on Meetup", "Hungarian"],
          ["Sunday 6 December, 13:00", "unplugged club: group entry to the PENNY Santa Run", "Kinizsi utca, District IX", "English"],
          ["Until 18 December, Wed and Fri 20:00", "Timeleft: dinner with strangers", "Restaurant picked by the app", "English"],
          ["Every Tuesday 17:00, incl. 22 and 29 December", "Casual Board Games and Beers", "Beer People, District VI", "English"],
          ["Every Saturday 20:00, incl. 26 December", "International Socializing in Budapest", "Kovász Kultúrbár, District VIII", "English"],
        ],
      },
      {
        type: "p",
        text: "The 26 December and late-December Meetup events are recurring listings, and organisers may still change them before the holidays. Check the event page before you go.",
      },
      { type: "h2", text: "Christmas days: what's open?" },
      {
        type: "p",
        text: "The two big Christmas markets in the city centre stay open over the holidays and make an easy meeting point if you just want a mulled wine with someone. The Vörösmarty tér market is open from 10:00 to 14:00 on 24 December and from 11:00 to 18:00 on 25 and 26 December. The Advent Bazilika market on Szent István tér is open from 11:00 to 15:00 on 24 December and from 11:00 to 20:00 on 25 and 26 December.",
      },
      {
        type: "p",
        text: "St Columba's Church of Scotland in District VI (Vörösmarty utca 51) holds an English-language service every Sunday at 11:00.",
      },
      { type: "h2", text: "New Year's Eve" },
      {
        type: "p",
        text: "On 31 December both markets stay open until 3:00. According to the Vörösmarty tér market's own site, there's a New Year's Eve party on the square until dawn, so you can arrive alone and still be among people.",
      },
      {
        type: "citation",
        text: "Vörösmarty Classic Xmas: opening hours (Hungarian)",
        href: "https://vorosmartyclassicxmas.hu/nyitvatartas",
      },
      {
        type: "citation",
        text: "Advent Bazilika: opening hours (Hungarian)",
        href: "http://adventbazilika.hu/",
      },
      { type: "h2", text: "If you'd rather help out" },
      {
        type: "p",
        text: "Volunteering is a good option if you don't want to spend the holidays alone: there's a shared task and it's easy to start talking. Heti Betevő cooks and hands out food every Sunday, and the Christmas meal in Népliget relies on many volunteers every year. We collected the details in our [Christmas volunteering in Budapest post](/en/blog/christmas-volunteering-in-budapest).",
      },
      { type: "h2", text: "Tips if you're alone for the holidays" },
      {
        type: "list",
        items: [
          "Put the events between 24 and 31 December in your calendar in advance",
          "Join the clubs' group chats, such as International Socializing's WhatsApp group, since spontaneous plans often come up there over the holidays",
          "Message the organiser if you're coming alone; most are happy to introduce you to someone",
          "If you got on well with someone in December, invite them to the next meetup in January",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What can I do alone at Christmas in Budapest?",
            a: "On Saturday 26 December International Socializing in Budapest has a social evening listed on Meetup at Kovász Kultúrbár, and the Christmas markets are open on the morning of 24 December and during the day on 25 and 26 December. If you'd like to help, Christmas volunteering also puts you in good company.",
          },
          {
            q: "Are the Christmas markets open on 24 December?",
            a: "Yes, with shorter hours: the Vörösmarty tér market from 10:00 to 14:00, the Advent Bazilika from 11:00 to 15:00.",
          },
          {
            q: "Where is there an English-language church service in Budapest?",
            a: "St Columba's Church of Scotland (District VI, Vörösmarty utca 51) holds an English-language service every Sunday at 11:00.",
          },
        ],
      },
      {
        type: "p",
        text: "From January the clubs return to their usual rhythm. You'll find the full list by category on the Budapesti Közösségek site.",
      },
    ],
  },
  {
    slug: "christmas-shoebox-appeal-budapest",
    title: "Christmas shoebox appeal 2026 in Budapest: deadline, drop-off points, what to pack",
    metaTitle: "Shoebox appeal 2026 in Budapest: deadline and drop-off points",
    description:
      "How to join Hungary's Cipősdoboz Christmas shoebox appeal from Budapest in 2026: the deadline, what to pack and what not to, and drop-off points by district.",
    kind: "guide",
    category: "Önkéntesség / Közösségi akció",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-27",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "The Cipősdoboz (shoebox) appeal run by the Hungarian Baptist Aid started its 23rd edition on 24 November 2026. You pack a shoebox gift for a child aged 0 to 18 and drop it at one of more than four hundred collection points across the country. Last year 62,450 boxes were collected. No sign-up is needed, and it's an easy way to take part if you live in Budapest but don't speak Hungarian.",
      },
      { type: "h2", text: "What is the deadline?" },
      {
        type: "p",
        text: "By 20 December at the latest, according to the official 2026 announcement, the FAQ and the how-to page. In the last days some collection points have shorter hours or are closed at the weekend, so don't leave it to the last minute. The Millenáris AdományPark collection point in Budapest takes boxes from 1 to 20 December.",
      },
      {
        type: "citation",
        text: "Cipősdoboz (Hungarian): 2026 appeal launch announcement",
        href: "https://ciposdoboz.hu/hirek/all-az-ajandek-elindult-az-idei-ciposdoboz-akcio/",
      },
      { type: "h2", text: "What to pack" },
      {
        type: "list",
        items: [
          "Storybooks, books for young people or colouring books",
          "Toys: board games, cards, building toys, dolls, toy cars, balls, skipping ropes",
          "Toiletries such as a toothbrush, toothpaste, shampoo, shower gel, comb or hand cream, each in its own sealable bag in case it leaks",
          "Sweets: candy, lollipops, chocolate, biscuits",
          "Stationery and school supplies: notebooks, pens, felt-tips, crayons, coloured pencils, watercolours, erasers, sharpeners",
          "A card or family photo with a few kind words, but leave out your postal or email address",
        ],
      },
      { type: "h2", text: "What not to pack" },
      {
        type: "list",
        items: [
          "Toys or pictures that encourage aggression, such as toy guns, knives or computer games",
          "Canned food, perishable food or fruit",
          "Fragile items such as mirrors or porcelain dolls",
          "Medicine",
          "Broken or unusable toys",
        ],
      },
      { type: "h2", text: "How to wrap it" },
      {
        type: "list",
        items: [
          "Use an empty shoebox in good condition, or a box that fits your gift",
          "Wrap it in colourful paper, ideally the lid and the base separately, because boxes are opened for a safety check",
          "Close it with clear tape or string so it stays shut in transport",
          "Write clearly on it who it's for, in Hungarian: fiú 12 for a 12-year-old boy, lány 8 for an 8-year-old girl",
        ],
      },
      { type: "h2", text: "Drop-off points in Budapest" },
      {
        type: "p",
        text: "The official list has 115 collection points in Budapest, across all 23 districts. The table lists all of them by district, based on the Cipősdoboz site as of 9 December 2026. Opening hours can change, so check the official list before you go.",
      },
      {
        type: "table",
        headers: ["District", "Collection point", "Address", "Open"],
        rows: [
          ["I", "Buda Center", "Hegyalja út 7-13.", "Mon-Fri 07-18"],
          ["I", "Czakó utcai Sport- és Szabadidőközpont", "Czakó u. 2-4", "Mon-Sun 08-20"],
          ["I", "Márai Sándor Művelődési Ház", "Krisztina tér 1.", "Mon-Fri 09-18"],
          ["I", "Oxygen Wellness Naphegy", "Naphegy utca 67.", "Mon-Fri 06-22:30, Sat-Sun 08-20"],
          ["II", "BKK Ügyfélközpont Széll Kálmán tér", "Metróállomás", "Mon-Sun 07-19"],
          ["II", "Budagyöngye Gyógyszertár (Budagyöngye Üzletház Földszintjén)", "Szilágyi Erzsébet Fasor 121", "Mon-Fri 08-19, Sat 08-15"],
          ["II", "Klebelsberg Kastély Budapest", "Templom utca 12.", "Mon-Sun 07-21"],
          ["II", "Millenáris AdományPark 2026.12.01.-12.20.", "Kis Rókus utca 16-20. C épület/porta", "Mon-Thu 13-17, Fri-Sat 11-19, Sun 11-15"],
          ["II", "Óbuda Gate Regus", "Árpád Fejedelem útja 26-28., 5. emelet", "Mon-Fri 09:30-17:30"],
          ["III", "BGSZC Varga István Közgazdasági Technikum", "iii. Hatvany Lajos utca 7", "Mon-Fri 08-19, Sat-Sun 09-16"],
          ["III", "BKK Ügyfélközpont Szentlélek tér", "HÉV megálló", "Mon-Sun 07-19"],
          ["III", "Hipp-Hopp Ház", "iii. Tavasz utca 5.", "Mon 08-18, Tue 09-19, Wed 08-18, Thu 13-19, Fri 09-17"],
          ["III", "Közös képviseleti iroda", "iii. Szérűskert u. 7.", "Mon-Wed 10-16, Thu 10-18, Fri 10-14"],
          ["III", "Magyar Kereskedelmi és Vendéglátóipari Múzeum", "Korona tér 1", "Tue-Sun 10-17:30"],
          ["III", "Szépvölgyi Business Park", "Szépvölgyi út 35-37.", "Mon-Fri 07-17"],
          ["III", "fless! Buda mászóterem", "Áldomás utca 2.", "Mon-Wed 08-22, Thu 14-22, Fri 08-22, Sat-Sun 10-20"],
          ["IV", "Megyeri Klub - Újpesti Kulturális Központ", "Megyeri út 207/D", "Mon-Thu 08-18, Fri 08-17"],
          ["V", "24FitClub Budapest", "Szemere utca 19.", "Mon 10-19, Tue-Wed 09-19, Thu 10-19, Fri 09-19"],
          ["V", "Belvárosi Közösségi Tér", "Mérleg utca 9.", "Mon-Fri 08-20"],
          ["V", "Cipősdoboz Központ", "Városháza Park", "Mon-Sun 10-20"],
          ["V", "Rododendron Art&Design Shop", "Semmelweis utca 19", "Mon-Sun 10-17:30"],
          ["V", "Silverline Cruises Kikötő", "Jane Haining Rakpart, Dokk 11", "Mon-Sun 10-22"],
          ["VI", "Andrássy Palota", "Andrássy út 9.", "Mon-Fri 08-18"],
          ["VI", "Baptista Ház", "Munkácsy Mihály u. 1.", "Mon-Fri 09-18"],
          ["VI", "Illúziók Múzeuma", "Bajcsy-Zsilinszky út 3", "Mon-Thu 10-19, Fri-Sat 10-20, Sun 10-19"],
          ["VI", "Life1 Fitness Nyugati", "vi. Nyugati tér 1-2. 2. em.", "Mon-Fri 06-22, Sat-Sun 08-22"],
          ["VI", "Madhouse Budapest", "Anker köz 1-3.", "Mon-Tue 12-01, Wed-Thu 12-02, Fri-Sat 12-04, Sun 12-01"],
          ["VI", "Omorovicza üzlet", "Andrássy út 45.", "Mon-Fri 10-19, Sat 10-18"],
          ["VI", "Pódium", "Nagymező utca 44.", "see website"],
          ["VI", "Vegan Garden Kft", "vi. Király utca 8-10", "Mon-Wed 12-22, Thu 12-23, Fri-Sat 11-23, Sun 11-22"],
          ["VI", "Zaj Café", "Jókai utca 11", "Mon-Fri 08-20, Sat-Sun 09-20"],
          ["VII", "EduSmart Hungary Kft.", "Dembinszky utca 34. 1/4.", "Mon-Tue 10-17:30, Thu 10-17:30"],
          ["VII", "Hari Kebap István utca", "vii. kerület István utca 6.", "Mon-Sun 11-21"],
          ["VII", "Ivy Coffee", "vii. Péterfy Sándor utca 42", "Mon-Fri 08-18, Sat 09-17"],
          ["VII", "Mind-Diák Szövetkezet / Humán Centrum Kft. - Budapest", "Dohány utca 27", "Mon-Wed 09-17, Thu 09-17:30, Fri 09-15:30"],
          ["VII", "Varázsdoboz Fejlesztő Központ és Játszóház", "Dob utca 27.", "Mon-Thu 09-18, Fri 11-19"],
          ["VII", "myhive Greenpoint 7", "Kéthly Anna tér 1.", "Mon-Thu 07:30-17:30, Fri 07:30-15:30"],
          ["VIII", "Arena Corner", "Hungária körút 40-44.", "Mon-Fri 07-19"],
          ["VIII", "BKK Ügyfélközpont Keleti Pályaudvar", "Kerepesi út 2-4.", "Mon-Sun 07-19"],
          ["VIII", "Europeum Bevásárlóközpont", "Blaha Lujza tér 3.", "Mon-Sat 09-20, Sun 09-18"],
          ["VIII", "Józsefvárosi Óvodák", "viii. Tolnai Lajos u. 7-9", "Mon-Fri 07-17"],
          ["VIII", "Life1 Fitness Corvin", "viii. Futó u. 48-50.", "Mon-Fri 06-22, Sat-Sun 08-22"],
          ["VIII", "Plazma Pont Corvin", "Kisfaludy u. 38. IV. em.", "Mon-Fri 08-18, Sat 08-13"],
          ["VIII", "Szent Péter Benu Gyógyszertár", "Német U. 2.", "Mon-Fri 07-20, Sat 08-13"],
          ["VIII", "Spaces Corvin Towers", "Futó utca 35-37. 6. emelet", "Mon-Fri 09:30-17:30"],
          ["IX", "BREDEX Hungary Kft.", "ix Tinódi u. 1-3-B. épület, 4 em, 1 ajtó, kapucsengő: 167", "Mon-Thu 10-17, Fri 09-17"],
          ["IX", "Biolife Budapest - Lurdy Ház", "Könyves Kálmán krt. 12-14.", "Mon-Tue 09-19, Thu-Fri 09-19"],
          ["IX", "Park KoriPark", "Fábián Juli tér 1", "Mon-Thu 16-20:30, Fri 16-21:30, Sat-Sun 10-21:30"],
          ["IX", "LilyMed termékenységi és nőgyógyászati magánrendelő", "Tinódi utca 1-3. C ép. fsz. 4.", "Mon 08-16, Tue-Thu 08-18, Fri 08-17:30"],
          ["IX", "Little Grandma Fotóstúdió", "Üllői út 121., II. emelet 6", "Fri-Sat 09-19, Sun 09-18"],
          ["IX", "Plazma Pont Studium", "Czuczor u. 10. III. em.", "Mon-Fri 08-18, Sat 08-13"],
          ["IX", "myhive Haller Gardens", "Soroksári út 30-34.", "Mon-Fri 07-18:30"],
          ["X", "Fitness 5 Kőbánya", "Liget tér 1.", "Mon-Fri 06-23, Sat-Sun 08-20"],
          ["X", "PP Kozmetika-Pál Petra", "10 Nagyicce utca 35.", "Mon-Fri 18-20, Sat 08-11"],
          ["X", "Plazma Pont Árkád", "Örs vezér tere 25/B", "Mon-Fri 08-18, Sat 08-13"],
          ["X", "Utcafront Menedék Hajléktalan Személyek és Szenvedélybetegek Integrált Intézménye", "Bánya utca 1.", "Mon-Sun 08-20"],
          ["XI", "BKK Ügyfélközpont Kelenföld", "Metróállomás aluljáró szint, őrmezői kijárat", "Mon-Sun 07-19"],
          ["XI", "BudaPart Gate", "Buda-part tér 2.", "Mon-Sun 07-19"],
          ["XI", "Gazdagréti Összefogás Egyesület", "xi. Pecz Samu utca 2/A", "Mon-Fri 08-16:30"],
          ["XI", "Hari Kebap Móricz", "11. kerület Móricz Zsigmond körtér 16. fsz. 10", "Mon-Sun 11-21"],
          ["XI", "Life1 Fitness Allee", "xi. Október Huszonharmadika u. 8-10. 2.em.", "Mon-Fri 06-22, Sat-Sun 08-22"],
          ["XI", "Life1 Fitness Etele", "xi. Etele út 68. 3. em", "Mon-Fri 06-22, Sat-Sun 08-22"],
          ["XI", "Montázs Art Café", "Etele út 55", "Mon-Fri 08:30-19:30"],
          ["XI", "Pannon-Work Zrt.", "Villányi út 91.", "Mon-Fri 09-17"],
          ["XI", "Plazma Pont Kelenföld", "Boldizsár u. 2.", "Mon-Fri 08-18, Sat 08-13"],
          ["XII", "F&M fitness and more", "Csörsz utca 14-16.", "Mon-Fri 06-22, Sat-Sun 08-20"],
          ["XII", "Magyar Testnevelési és Sporttudományi Egyetem", "Alkotás utca 42-48", "Mon-Sun 08-20"],
          ["XII", "Valentina Cipőbolt Outlet", "Magyar Jakobinusok tere 6/a.", "Mon-Fri 10-18, Sat 09-13"],
          ["XIII", "Aesthetica Orvosi Központ", "Váci út 76. 2. Torony 2. emelet (jobbra)", "Mon 07-19, Tue-Wed 08-19:30, Thu 07-19, Fri 08:30-18, Sat 08-15"],
          ["XIII", "Agora Budapest", "Esztergomi út 31-39 HUB 3 ép.", "Mon-Fri 07-19"],
          ["XIII", "BLUE iroda", "Váci út 135-139. A. épület 6.emelet", "Mon 09-17, Tue-Fri 09-16"],
          ["XIII", "Balance Building", "Váci út 99-105.", "Mon-Fri 07-17"],
          ["XIII", "Balance Building - Trenkwalder", "Váci út 99-105.", "Mon-Thu 08-16:30, Fri 08-16"],
          ["XIII", "Balance Hall", "Váci út 99-105.", "Mon-Fri 07-17"],
          ["XIII", "Balance Loft", "Váci út 99-105.", "see website"],
          ["XIII", "Blue Cube", "Váci út 182.", "Mon-Fri 06-20"],
          ["XIII", "BrosCafé", "xiii Csanády u. 4/b", "Mon-Fri 07:30-18, Sat 07:30-17"],
          ["XIII", "FLOORBYBLUE iroda", "Váci út 135-139. A. épület 6.emelet", "Mon 09-17, Tue-Fri 09-16"],
          ["XIII", "Gateway Office Park", "Dunavirág utca 2-6.", "Mon-Fri 07-19"],
          ["XIII", "Life1 Fitness Prestige", "Fáy utca 45.", "Mon-Fri 06-22:30, Sat-Sun 08-20"],
          ["XIII", "Life1 Fitness Váci35", "Váci út 35", "Mon-Fri 06-22, Sat-Sun 08-20"],
          ["XIII", "Meló-Diák Iroda Budapest (Északi Szomszédok Közérdekű Nyugdíjas Szövetkezet)", "Kassák Lajos utca 50.", "Mon-Fri 08-16"],
          ["XIII", "Quadra", "Váci út 30.", "Mon-Fri 08-18"],
          ["XIII", "River Estates", "Váci út 35.", "Mon-Fri 06-20"],
          ["XIII", "Spaces White House", "Váci út 47 E", "Mon-Fri 09:30-17:30"],
          ["XIII", "Valentina Cipőbolt - Szent István krt.", "Szent István kőrút.6.", "Mon-Fri 10-18, Sat 10-14"],
          ["XIII", "Valentina Cipőbolt - Váci út 46/b", "Váci út 46/B", "Mon-Fri 10-18, Sat 08:30-12:30"],
          ["XIII", "myhive Thirteen | Globe", "Teve utca 1.", "Mon-Fri 07-19"],
          ["XIII", "myhive Átrium Park", "Váci út 45.", "Mon-Fri 07-18:30"],
          ["XIV", "A Profitakarítók raktár", "Egressy út 110.", "Mon-Sun 18-21"],
          ["XIV", "Baptista Szeretetszolgálat Központi Iroda", "Hungária körút 69.", "Mon-Thu 09-16:30, Fri 09-14"],
          ["XIV", "IKEA Örs vezér tere", "Örs vezér tere 22.", "Mon-Sat 10-19, Sun 10-18"],
          ["XIV", "RundO", "Mimóza domb 1", "Mon-Thu 08:30-18, Fri-Sat 08:30-20, Sun 08:30-18"],
          ["XIV", "Sugár Játszóház", "Örs vezér tere 24. Sugár Üzletközpont 1. emelet", "Mon-Sun 10-19"],
          ["XIV", "Sxl Fitness Fogarasi", "Fogarasi út 47-51 b", "Mon-Fri 06-22, Sat-Sun 08-21"],
          ["XIV", "Viktória-Med Benu Gyógyszertár", "Telepes U. 119.", "Mon-Fri 08-19, Sat 08-13"],
          ["XIV", "Valentina Cipőbolt - Sugár Üzletközpont", "Örs Vezér tere 24.", "Mon-Fri 09-20, Sat 10-20, Sun 10-18"],
          ["XIV", "Városligeti Műjégpálya", "Olof Palme sétány 5.", "Mon-Sun 06-23:30"],
          ["XIV", "Zuglói Ifjúsági Centrum", "Uzsoki utca 57. tetőtér", "Mon-Fri 09-18:30"],
          ["XIV", "fless! mászóterem", "Kövér Lajos utca 23.", "Mon 08-22, Tue 14-22, Wed-Fri 08-22, Sat-Sun 10-20"],
          ["XV", "Borhy Kertészet", "xv. kerület Régi Fóti út 77.", "Mon-Sat 09-16:30, Sun 09-15"],
          ["XV", "Borhy Kertészet", "xv. Régi Fóti út 77", "Mon-Sat 09-16:30, Sun 09-15"],
          ["XV", "Pólus Bevásárlóközpont", "Szentmihályi út 131.", "Mon-Sun 10-20"],
          ["XVI", "Corvin Művelődési Ház", "Hunyadvár u. 43/c", "Mon-Tue 09-20:30, Wed 09-21, Thu-Fri 09-20"],
          ["XVII", "Fitness 5 KÖKI", "Flamingó köz 6.", "Mon-Sun 06-23"],
          ["XVII", "Fitness5 Home Center", "Pesti út 237f 1.em.", "Mon-Fri 06-22, Sat-Sun 08-20"],
          ["XVII", "Napkelet Állatorvosi Rendelő", "Széchenyi utca 36.", "Mon-Fri 08-20, Sat 08-13, Sun 09-13"],
          ["XVIII", "Fitness 5 Sallai", "Cziffra György utca 15/b", "Mon-Fri 06-23, Sat-Sun 08-20"],
          ["XIX", "Lantos Johnny Fitness", "xix. ker üllői út 243", "Mon-Fri 06-22, Sat-Sun 08-20"],
          ["XX", "Csili Művelődési Központ", "Baross u. 55.", "Mon-Sun 07-20"],
          ["XXI", "LaGuna Étterem & Mori Sushi", "xxi. Bajcsy-Zsilinszky Endre utca 47", "Mon-Thu 11-22, Fri-Sat 11-23, Sun 11-22"],
          ["XXII", "Campona Bevásárló- és Szórakoztatóközpont", "Nagytétényi út 37-43.", "Mon-Sat 10-20, Sun 10-19"],
          ["XXII", "Klauzál Gábor Budafok-Tétényi Művelődési Központ", "Nagytétényi út 31-33.", "Mon-Fri 08-20"],
          ["XXIII", "Eperfa Családi Bölcsőde", "Templom utca 117", "Mon-Fri 07:30-15:30"],
          ["XXIII", "IKEA Soroksár", "Vecsési út", "Mon-Sat 10-19, Sun 10-18"],
        ],
      },
      {
        type: "citation",
        text: "Cipősdoboz (Hungarian): full list of collection points",
        href: "https://ciposdoboz.hu/gyujtopontok/",
      },
      { type: "h2", text: "Gift ideas by age group" },
      {
        type: "table",
        headers: ["Age", "What to pack"],
        rows: [
          ["0-2", "Board or cloth book, soft toy, large building blocks, baby cream or shampoo in a sealed bag"],
          ["3-5", "Storybook, colouring book and chunky crayons, toy car or doll, ball, child's toothbrush and toothpaste"],
          ["6-8", "Activity or colouring book, coloured pencils, notebook, simple card or board game, skipping rope, sweets"],
          ["9-12", "Book for young readers, stationery, eraser and sharpener, card game, ball, shower gel, sweets"],
          ["13-18", "Novel for teens, notebook and a good pen, shampoo or deodorant, dice or card game, sweets, a kind note"],
        ],
      },
      { type: "h2", text: "No time to pack a box?" },
      {
        type: "p",
        text: "The Cipősdoboz homepage has an online option: choose whether the box is for a boy or a girl and the age group, then give 2,000, 5,000, 10,000 or 25,000 forints, or any amount, by card. You can also post a box to Baptista Szeretetszolgálat Alapítvány, 1143 Budapest, Hungária körút 69.",
      },
      {
        type: "p",
        text: "For other ways to help this month, see our [Christmas volunteering in Budapest post](/en/blog/christmas-volunteering-in-budapest).",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the deadline for the 2026 shoebox appeal?",
            a: "By 20 December, according to both the official 2026 announcement and the FAQ. The Millenáris AdományPark point takes boxes from 1 to 20 December.",
          },
          {
            q: "Where can I drop off a shoebox in Budapest?",
            a: "At more than a hundred points, for example the Cipősdoboz Központ in Városháza Park (District V, daily 10-20), BKK customer centres, IKEA stores and the Baptist Aid office on Hungária körút. The full list is on ciposdoboz.hu.",
          },
          {
            q: "Can I take part if I don't speak Hungarian?",
            a: "Yes. You only need to pack the box, label it in Hungarian (fiú for boy, lány for girl, plus the age) and drop it off. No registration or conversation is needed.",
          },
        ],
      },
    ],
  },
  {
    slug: "english-speaking-communities-in-budapest",
    title: "English-speaking communities in Budapest: where to go every day of the week",
    metaTitle: "English-speaking communities in Budapest, day by day",
    description:
      "Board games, running, book clubs, meditation, hiking and social nights in English: Budapest communities for expats and newcomers, organised by day of the week.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    body: [
      {
        type: "p",
        text: "Dozens of communities in Budapest run in English, but most are hard to find because they're scattered across Facebook groups, Meetup and Instagram. This post collects the ones on the [Budapesti Közösségek list](/en/clubs) that meet regularly. It's a good starting point if you've just moved here or want to practise English in company.",
      },
      { type: "h2", text: "Which day can you go where?" },
      {
        type: "table",
        headers: ["Day", "Community", "What happens", "Where"],
        rows: [
          ["Monday or Wednesday", "Board Games in English", "Board game night, from 18:00", "Rotating board game bars"],
          ["Tuesday", "Casual Board Games and Beers", "Relaxed board games, from 17:00", "Beer People, District VI"],
          ["Wednesday", "Budapest Ex-Pat & English Language Meetup", "Social night with beer tasting, from 19:00", "Beer People, District VI"],
          ["Wednesday", "Running Latte Club", "Group run, then coffee", "Varies"],
          ["Thursday", "Diamond Way English meditation", "Guided meditation, from 19:00", "Rózsák tere, District VII"],
          ["Saturday", "International Socializing in Budapest", "Social night, from 20:00", "Kovász Kultúrbár, District VIII"],
          ["Sunday", "Okūma silent meditation", "Tea ceremony and silent sit, from 19:00", "Okūma teahouse, District VI"],
        ],
      },
      { type: "h2", text: "Once a month" },
      {
        type: "clublist",
        items: [
          {
            name: "Közkincs English Book Club",
            href: "/en/club/kozkincs-english-book-club",
            note: "An English-language book club at Közkincs Library, usually on the last Wednesday of the month from 19:00. You don't need to have finished the book to join.",
          },
          {
            name: "Budapest Silent Book Club",
            href: "/en/club/budapest-silent-book-club",
            note: "A silent book club with no assigned reading: everyone brings their own book and you read together, several times a month.",
          },
          {
            name: "Budapest Hikers",
            href: "/en/club/budapest-hikers",
            note: "An international, English-speaking hiking group with one organised hike a month around Budapest and sometimes further away.",
          },
          {
            name: "Startup Hungary: First Monday",
            href: "/en/club/startup-hungary",
            note: "A monthly evening for founders, investors and anyone curious at Create26 in District VI, from 18:00, ticketed.",
          },
          {
            name: "DevBP and GDG Budapest",
            href: "/en/club/devbp",
            note: "Free English-language developer meetups with talks, roughly monthly. GDG Budapest events are mostly held at BME.",
          },
        ],
      },
      { type: "h2", text: "Sports in English" },
      {
        type: "p",
        text: "WeMove Budapest (BAIS) is a volunteer-run sports association that organises events mainly for internationals living in Budapest: a free run on Margaret Island on Wednesdays at 8:00, plus tennis and bowling. Running Latte Club runs on Wednesdays and weekends, followed by coffee, with 80-120 people at a session. See our [Best running clubs in Budapest post](/en/blog/best-running-clubs-budapest) for the full list.",
      },
      { type: "h2", text: "Tips if you've just arrived" },
      {
        type: "list",
        items: [
          "Pick one weekly event and go at least three times in a row: by the third visit you'll recognise faces",
          "RSVP on Meetup events, since organisers book tables based on the numbers",
          "After your first evening, join the group chat too, as many spontaneous plans start there",
          "A few Hungarian words, such as hello and thank you, go a long way with locals",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Where can I meet people in English in Budapest?",
            a: "On Wednesdays from 19:00 at Budapest Ex-Pat & English Language Meetup at Beer People, and on Saturdays from 20:00 at International Socializing in Budapest at Kovász Kultúrbár. RSVP for both on Meetup.",
          },
          {
            q: "Is there an English book club in Budapest?",
            a: "Yes. Közkincs English Book Club meets monthly at Közkincs Library, and at the Budapest Silent Book Club everyone reads their own book.",
          },
          {
            q: "Which sports can I do in English in Budapest?",
            a: "Running with Running Latte Club or WeMove Budapest (BAIS) on Wednesday mornings, tennis and bowling with WeMove, and hiking with Budapest Hikers.",
          },
        ],
      },
      {
        type: "p",
        text: "You'll find every community by category in our [list of Budapest social clubs](/en/clubs), with each club's own link on its page.",
      },
    ],
  },
  {
    slug: "find-a-running-or-workout-buddy-in-budapest",
    title: "How to find a running or workout buddy in Budapest: 5 ways that work",
    metaTitle: "Find a running or workout buddy in Budapest: 5 ways",
    description:
      "How to find a running, hiking or workout buddy in Budapest: clubs, Strava and Meetup, teammate-finder groups, friendship apps and our Find a buddy programme.",
    kind: "guide",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    body: [
      {
        type: "p",
        text: "It's harder to exercise regularly on your own: after bad weather, a tiring day or a long shift it's easy to skip a session when nobody is waiting for you. A 2024 study found that older adults who talked with peers about their exercise increased and sustained their activity better than those relying on self-motivation. There are several ways to find a buddy in Budapest, listed here from the easiest to the one that takes the most organising.",
      },
      {
        type: "citation",
        text: "Harvard Health Publishing: why exercising with others helps your motivation more than going it alone",
        href: "https://www.health.harvard.edu/heart-health/need-more-inspiration-to-exercise-dont-go-it-alone",
      },
      { type: "h2", text: "1. Join a regular club, the buddies are already there" },
      {
        type: "p",
        text: "The simplest route is to look for an event rather than one specific person, somewhere the same people turn up every week. After a few weeks you're running with familiar faces, and arranging a weekend run together comes naturally.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            href: "/en/club/garmin-running-club",
            note: "Coached runs in Városliget on Tuesdays and Thursdays from 18:00, with slower and faster groups.",
          },
          {
            name: "Mozaik Med community run",
            href: "/en/club/mozaik-med-futas",
            note: "Every Tuesday from 18:00, usually on Margaret Island, in several pace groups.",
          },
          {
            name: "Running Latte Club",
            href: "/en/club/running-latte-club",
            note: "Wednesday evenings and weekend mornings, followed by coffee, with 80-120 people per run.",
          },
          {
            name: "Budapest Hikers",
            href: "/en/club/budapest-hikers",
            note: "One organised hike a month in English, if you're after a hiking buddy.",
          },
        ],
      },
      { type: "h2", text: "2. Strava clubs and Meetup groups" },
      {
        type: "p",
        text: "Many Budapest running groups post their runs on Strava or Meetup; Pace & Pour, for example, uses Strava. Once you join a club you can see who runs at a similar pace and in your area, and who is going to each event.",
      },
      { type: "h2", text: "3. Teammate-finder Facebook groups" },
      {
        type: "p",
        text: "For football, basketball, volleyball or tennis, lots of people look for players in hobby teammate-finder Facebook groups when someone drops out. It's quick but irregular: good for a one-off game, less so for a steady training partner.",
      },
      { type: "h2", text: "4. Friendship apps" },
      {
        type: "p",
        text: "Bumble For Friends and similar apps match people by profile, and many list sport as an interest. You see who you're meeting in advance, but lots of messaging often leads to few actual meetups. We cover them in our [post on friendship apps in Budapest](/en/blog/friendship-apps-and-dinners-with-strangers-in-budapest).",
      },
      { type: "h2", text: "5. Find a buddy: we connect you with someone looking for the same" },
      {
        type: "p",
        text: "If you'd rather not join a club but want one running partner, hiking buddy or friend, you can sign up for Budapesti Közösségek' [Find a buddy programme](/en/find-a-buddy) and tell us what you'd like to do. We go through sign-ups by hand, and when we find someone looking for something similar, at similar times and in a similar area, we send you both an intro email. We only share contact details once you've both said yes. It's free, and you sign up on the Find a buddy page.",
      },
      { type: "h2", text: "Tips for your first session together" },
      {
        type: "list",
        items: [
          "Make the first meetup in a public place, such as a club session or a busy running loop",
          "Agree on pace and distance in advance so nobody feels uncomfortable",
          "A fixed time works better than \"let's message each other\"",
          "If you don't click, that's fine: there's always someone else at the club",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Where can I find a running buddy in Budapest?",
            a: "The easiest way is a regular running club with several pace groups, such as Garmin Running Club, the Mozaik Med community run or Running Latte Club. If you'd rather have one specific running partner, our Find a buddy programme connects you with someone looking for the same.",
          },
          {
            q: "Is there a free workout buddy finder in Budapest?",
            a: "Yes, Budapesti Közösségek' Find a buddy programme is free: you sign up, and when we find someone looking for something similar, we introduce you by email.",
          },
          {
            q: "Is it safe to exercise with strangers?",
            a: "It's safest when the first meetup is in a busy public place, such as a club session or a popular running loop, and you tell someone where you're going. That's what we recommend for Find a buddy matches too.",
          },
        ],
      },
    ],
  },
  {
    slug: "new-year-new-community-budapest",
    title: "New year, new community: what to join in Budapest in January",
    metaTitle: "New year, new community: start in Budapest in January",
    description:
      "A New Year's resolution that sticks: regular Budapest communities for running, hiking, folk dance, board games, book clubs and meditation that you can join in January.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    body: [
      {
        type: "p",
        text: "January is when most people decide to move more, stay home less, or finally meet new people. Joining a community makes a good resolution because it doesn't rely on willpower alone: a fixed time and a few familiar faces get you out mid-week, even when you don't feel like it.",
      },
      { type: "h2", text: "What does research say about New Year's resolutions?" },
      {
        type: "p",
        text: "In a 2020 Swedish experiment with more than a thousand participants, 55 percent said a year later that they had kept their resolution. People who set approach-oriented goals, such as running regularly, did better (58.9 percent) than those trying to avoid something (47.1 percent). Those who received some support also did better.",
      },
      {
        type: "citation",
        text: "PLOS ONE: a large-scale experiment on New Year's resolutions",
        href: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0234097",
      },
      {
        type: "p",
        text: "In practice, \"I won't be alone so much\" works less well than a concrete goal such as \"I'll go to board game night every Thursday\". A regular community provides exactly the kind of support the research points to.",
      },
      { type: "h2", text: "Communities you can join in January" },
      {
        type: "clublist",
        items: [
          {
            name: "Garmin Running Club",
            href: "/en/club/garmin-running-club",
            note: "Running: Tuesdays and Thursdays from 18:00 in Városliget, coached, with slower and faster groups.",
          },
          {
            name: "Mozaik Med community run",
            href: "/en/club/mozaik-med-futas",
            note: "Running: every Tuesday from 18:00, usually on Margaret Island, in several pace groups.",
          },
          {
            name: "Budapest Hikers",
            href: "/en/club/budapest-hikers",
            note: "Hiking: one organised hike a month in English.",
          },
          {
            name: "Hungarian Heritage House folk dance house",
            href: "/en/club/hagyomanyok-haza-tanchaz",
            note: "Dance: Saturday evening beginner classes with live music. After a December break it restarts on 23 January 2027, a good moment to start.",
          },
          {
            name: "Fonó Wednesday folk dance house",
            href: "/en/club/fono-szerda-tanchaz",
            note: "Dance: every Wednesday from 19:00 with a beginner class and rotating partners, so you can come alone.",
          },
          {
            name: "Casual Board Games and Beers",
            href: "/en/club/casual-board-games-and-beers",
            note: "Board games: every Tuesday from 17:00 in English, drop in whenever you can.",
          },
          {
            name: "Közkincs English Book Club",
            href: "/en/club/kozkincs-english-book-club",
            note: "Book club: monthly in English, usually on the last Wednesday of the month.",
          },
          {
            name: "Okūma Sunday silent meditation",
            href: "/en/club/okuma-csendes-meditacio",
            note: "Meditation: Sunday evenings, a tea ceremony and 30 minutes of silent sitting, no experience needed.",
          },
          {
            name: "International Socializing in Budapest",
            href: "/en/club/international-socializing-budapest",
            note: "Meeting people: every Saturday from 20:00 at Kovász Kultúrbár, in English.",
          },
        ],
      },
      { type: "h2", text: "How to still be going in February" },
      {
        type: "list",
        items: [
          "Pick one community, not five: one weekly habit beats five abandoned ones",
          "Put the first three sessions in your calendar, since after a few visits you'll see familiar faces",
          "Make it concrete: not \"exercise more\" but \"run on Margaret Island on Tuesdays at 18:00\"",
          "If you'd rather not go alone, our Find a buddy page connects you with someone looking for the same",
          "See the weekly events day by day on our This week page",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What New Year's resolution helps if I want to meet new people?",
            a: "A concrete, regular plan, such as going to the same run, board game night or folk dance house every week. Research suggests concrete, approach-oriented goals are kept more often, and a community adds the support.",
          },
          {
            q: "Can I join as a beginner in January?",
            a: "Yes. Most communities listed here welcome beginners all year, and the Hungarian Heritage House folk dance house restarts on 23 January specifically for beginners.",
          },
          {
            q: "What if I don't want to go alone?",
            a: "Lots of people arrive alone at most clubs. If you'd still like company, sign up on our Find a buddy page and we'll connect you with someone who wants to do the same.",
          },
        ],
      },
    ],
  },
  {
    slug: "no-one-to-go-to-concerts-or-events-with-budapest",
    title: "No one to go to concerts, shows or exhibitions with? How to find a culture buddy in Budapest",
    metaTitle: "No one to go to concerts with? Find a culture buddy in Budapest",
    description:
      "What to do when you have no one to go to a concert, exhibition or show with in Budapest: going alone, culture communities where you meet the same people, and Find a buddy.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    body: [
      {
        type: "p",
        text: "A concert, an exhibition or a comedy night comes up that you'd like to see, but your friends are busy or not interested. Most people end up staying home. There are three better options: go alone, join a culture community where there's always company, or find someone who wants to go to the same things.",
      },
      { type: "h2", text: "1. Go alone, it's more common than you think" },
      {
        type: "list",
        items: [
          "Going to exhibitions and the cinema alone is completely normal, and often better because you go at your own pace",
          "At a concert, stand near the bar or the front, where it's easiest to start talking to people next to you",
          "At comedy nights and open mics everyone chats in the break, and a simple question about the show is enough",
          "Pick smaller venues: it's easier to meet people in a small club than in an arena",
        ],
      },
      { type: "h2", text: "2. Join a culture community where there's always company" },
      {
        type: "p",
        text: "If you want to go to this kind of event regularly, a community is the easiest route: you see the same people, and shared interests make conversation easy. A few from our list:",
      },
      {
        type: "clublist",
        items: [
          {
            name: "Hot Paprika Comedy",
            href: "/en/club/hot-paprika-comedy",
            note: "An English-language stand-up community with three nights a week of open mics and comedy shows in the city centre.",
          },
          {
            name: "Budapest Philosophy Group",
            href: "/en/club/budapest-philosophy-group",
            note: "An English-language philosophy discussion group on Thursday evenings in a café, no prior knowledge needed.",
          },
          {
            name: "Sketch Circle Budapest",
            href: "/en/club/sketch-circle-budapest",
            note: "Drawing together one Saturday a month, for example at Millenáris or on Margaret Island, beginners welcome.",
          },
          {
            name: "Take a Photo Walk Budapest",
            href: "/en/club/take-a-photo-walk-budapest",
            note: "Photo walks every few months in different locations, phones welcome.",
          },
          {
            name: "Budapest Writers Circle",
            href: "/en/club/budapest-writers-circle",
            note: "A monthly writing evening in a city-centre café, with short writing sprints and optional reading aloud.",
          },
          {
            name: "Fonó Wednesday folk dance house",
            href: "/en/club/fono-szerda-tanchaz",
            note: "A folk dance house with live music every Wednesday, a beginner class and rotating partners, so you can come alone.",
          },
        ],
      },
      { type: "h2", text: "3. Find someone who'd go to the same things" },
      {
        type: "p",
        text: "If you want a specific event partner, such as someone to go to a concert or exhibition with once a month, you can sign up on Budapesti Közösségek' [Find a buddy page](/en/find-a-buddy). Tell us what you're into and when you're free, and we'll connect you with someone looking for something similar. We only share contact details once you've both said yes. It's free, and it's not a dating service.",
      },
      {
        type: "p",
        text: "If you'd rather meet people in a small group, dinners with strangers are a good way in too; we cover them in our [post on friendship apps in Budapest](/en/blog/friendship-apps-and-dinners-with-strangers-in-budapest).",
      },
      { type: "h2", text: "Tips for going to an event with someone new" },
      {
        type: "list",
        items: [
          "Make the first meetup in a busy public place, and tell someone where you're going",
          "Agree in advance who buys the tickets, so it isn't awkward at the box office",
          "If it went well, plan the next one right there",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Is it awkward to go to a concert or the theatre alone?",
            a: "No, plenty of people go alone, especially to exhibitions, the cinema and smaller gigs. At a small venue or a comedy night it's also easier to start talking to people in the break.",
          },
          {
            q: "Where can I find someone to go to events with in Budapest?",
            a: "In a culture community, such as a comedy, philosophy, drawing or writing group, where you see the same people regularly. If you want a specific partner, our Find a buddy page connects you with someone who'd go to similar events.",
          },
          {
            q: "Is Find a buddy a dating service?",
            a: "No. The aim is to find an event partner or a friend who enjoys the same things. We only share contact details after a mutual yes.",
          },
        ],
      },
    ],
  },
  {
    slug: "communities-by-district-in-budapest",
    title: "Budapest communities by district: what's near you?",
    metaTitle: "Budapest communities and clubs by district",
    description:
      "Budapest communities by district: running, board games, folk dance, book clubs, meditation and social nights in Districts I, III, VI, VII, VIII, IX, XI, XIII and XIV.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "It's easier to keep going to a community if it's close by. This post groups the communities on the [Budapesti Közösségek list](/en/clubs) that meet at a fixed venue by district. Groups that move around or meet outdoors, such as many running clubs and hiking groups, are covered at the end.",
      },
      { type: "h2", text: "District I (Castle District)" },
      {
        type: "clublist",
        items: [
          { name: "Hungarian Heritage House folk dance house", href: "/en/club/hagyomanyok-haza-tanchaz", note: "Saturday evening beginner classes with live music on Corvin tér, restarting in January." },
          { name: "Budapest Hash House Harriers", href: "/en/club/budapest-hash-house-harriers", note: "Sunday social runs, meeting at Batthyány tér." },
          { name: "International Meeting Point Budapest", href: "/en/club/international-meeting-point-budapest", note: "Social evening for internationals and locals, usually on Saturdays." },
        ],
      },
      { type: "h2", text: "District III (Óbuda)" },
      {
        type: "clublist",
        items: [
          { name: "Óbuda Nordic Walking Club", href: "/en/club/obudai-nordic-walking-klub", note: "Coached nordic walking several times a week, free, poles provided." },
          { name: "Óbuda community running session", href: "/en/club/obudai-futoedzes", note: "Free coached running on Tuesday evenings." },
          { name: "Applied AI Budapest", href: "/en/club/applied-ai-budapest", note: "Free AI meetups with talks every few months." },
        ],
      },
      { type: "h2", text: "District VI (Terézváros)" },
      {
        type: "clublist",
        items: [
          { name: "Budapest Ex-Pat & English Language Meetup", href: "/en/club/budapest-expat-english-language-meetup", note: "English-language social night every Wednesday from 19:00 at Beer People." },
          { name: "Casual Board Games and Beers", href: "/en/club/casual-board-games-and-beers", note: "Relaxed board games in English every Tuesday from 17:00." },
          { name: "Okūma Sunday silent meditation", href: "/en/club/okuma-csendes-meditacio", note: "Tea ceremony and silent sitting on Sunday evenings." },
          { name: "Hot Paprika Comedy", href: "/en/club/hot-paprika-comedy", note: "English stand-up nights and open mics three times a week." },
        ],
      },
      { type: "h2", text: "District VII (Erzsébetváros)" },
      {
        type: "clublist",
        items: [
          { name: "Közkincs English Book Club", href: "/en/club/kozkincs-english-book-club", note: "Monthly English-language book club at Közkincs Library." },
          { name: "Diamond Way English meditation", href: "/en/club/gyemant-ut-angol-meditacio", note: "Guided meditation every Thursday from 19:00 on Rózsák tere." },
          { name: "Heti Betevő", href: "/en/club/heti-betevo", note: "Volunteer cooking and food handouts every Sunday." },
        ],
      },
      { type: "h2", text: "District VIII (Józsefváros)" },
      {
        type: "clublist",
        items: [
          { name: "International Socializing in Budapest", href: "/en/club/international-socializing-budapest", note: "English-language social night every Saturday from 20:00 at Kovász Kultúrbár." },
          { name: "Milonga del Angel", href: "/en/club/milonga-del-angel", note: "Tango milonga with live music on Tuesday evenings." },
          { name: "weMove Budapest (BAIS)", href: "/en/club/wemove-budapest-bais", note: "Sport and social events in English, with a community space on Víg utca." },
        ],
      },
      { type: "h2", text: "District XI (Újbuda)" },
      {
        type: "clublist",
        items: [
          { name: "Fonó Wednesday folk dance house", href: "/en/club/fono-szerda-tanchaz", note: "Folk dance house with live music and a beginner class every Wednesday." },
          { name: "Budapest Philosophy Group", href: "/en/club/budapest-philosophy-group", note: "English philosophy discussion group on Thursdays on Bartók Béla út." },
          { name: "Budapest Badminton Group", href: "/en/club/budapest-badminton-group", note: "Badminton during the week and at weekends at Tüskecsarnok." },
        ],
      },
      { type: "h2", text: "District XIII (Angyalföld, Újlipótváros)" },
      {
        type: "clublist",
        items: [
          { name: "Andúril Board Game Club", href: "/en/club/anduril-tarsasjatek-klub", note: "Board game club night every Thursday from 18:00 on Visegrádi utca." },
          { name: "Free morning qigong", href: "/en/club/ingyenes-reggeli-csikung", note: "Qigong on Monday and Wednesday mornings at Váci út 99." },
          { name: "Angyalföld Running Club", href: "/en/club/angyalfoldi-futoklub", note: "Neighbourhood running club on Monday and Tuesday evenings and Saturday mornings." },
        ],
      },
      { type: "h2", text: "District XIV (Zugló)" },
      {
        type: "clublist",
        items: [
          { name: "Garmin Running Club", href: "/en/club/garmin-running-club", note: "Free coached runs on Tuesdays and Thursdays in Városliget." },
          { name: "Budapest Bike Polo", href: "/en/club/budapest-bike-polo", note: "Bike polo on Wednesday evenings and Sunday mornings by Puskás Aréna." },
          { name: "Kwan Um Zen Budapest", href: "/en/club/kvan-um-zen-budapest", note: "Zen practice several times a week, with a monthly open day for newcomers." },
        ],
      },
      { type: "h2", text: "Not tied to one district" },
      {
        type: "p",
        text: "Many communities move around: several running clubs meet on Margaret Island or in changing spots (Mozaik Med, Running Latte Club, Runners High), hiking groups head to the hills (Gradient Hiking, Budapest Hikers), and many board game and social nights change venue. See the full list by category on [the clubs page](/en/clubs), and the next 7 days on our [This week page](/en/this-week).",
      },
      {
        type: "faq",
        items: [
          {
            q: "Which Budapest district has the most communities?",
            a: "On our list, the inner districts, especially VI, VIII, XI and XIII, have the most communities meeting at a fixed venue, from board games to folk dance.",
          },
          {
            q: "What if there's nothing in my district?",
            a: "Look at the communities not tied to a district, such as running and hiking groups, or check your local community centre and library. If you know a local group, send it to us and we'll add it.",
          },
        ],
      },
    ],
  },
  {
    slug: "hobby-ideas-for-adults-in-budapest",
    title: "Hobby ideas for adults that come with company: 15 ideas with Budapest communities",
    metaTitle: "Hobby ideas for adults in Budapest, with a community",
    description:
      "Looking for a new hobby and new people at the same time? 15 hobby ideas for adults, from running to folk dance, each with a Budapest community where beginners are welcome.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Starting a new hobby as an adult is hard: there's no time, you don't know where to begin, and it's less motivating on your own. Starting with a community turns the hobby into company too, and makes it far more likely you'll still be doing it a few months later. Every idea below comes with a Budapest community that welcomes beginners.",
      },
      { type: "h2", text: "Movement" },
      {
        type: "clublist",
        items: [
          { name: "Running: Garmin Running Club", href: "/en/club/garmin-running-club", note: "Free coached sessions on Tuesdays and Thursdays, with a slower group." },
          { name: "Nordic walking: Óbuda Nordic Walking Club", href: "/en/club/obudai-nordic-walking-klub", note: "Free and coached, with poles provided, so you can try it without gear." },
          { name: "Hiking: Gradient Hiking", href: "/en/club/gradient-hiking", note: "Volunteer-run hikes every week or two in the Pilis, Börzsöny or Buda Hills." },
          { name: "Bike polo: Budapest Bike Polo", href: "/en/club/budapest-bike-polo", note: "Sunday mornings are beginner-friendly, and you can borrow gear." },
          { name: "Badminton: Budapest Badminton Group", href: "/en/club/budapest-badminton-group", note: "Games during the week and at weekends at Tüskecsarnok." },
        ],
      },
      { type: "h2", text: "Dance" },
      {
        type: "clublist",
        items: [
          { name: "Folk dance: Fonó Wednesday folk dance house", href: "/en/club/fono-szerda-tanchaz", note: "Beginner class with live music and rotating partners, so you can come alone." },
          { name: "Swing: PepitaKlub Monday swing night", href: "/en/club/pepitaklub-swing-party", note: "Lindy Hop, Balboa and Charleston, with beginner-friendly nights." },
          { name: "Tango: Milonga del Angel", href: "/en/club/milonga-del-angel", note: "Live-music milonga on Tuesday evenings once you know the basics." },
        ],
      },
      { type: "h2", text: "Creative hobbies" },
      {
        type: "clublist",
        items: [
          { name: "Drawing: Sketch Circle", href: "/en/club/sketch-circle-budapest", note: "Monthly drawing meetups, complete beginners welcome." },
          { name: "Photography: Take a Photo Walk Budapest", href: "/en/club/take-a-photo-walk-budapest", note: "Photo walks, phones welcome." },
          { name: "Creative writing: Creative Writing Budapest", href: "/en/club/creative-writing-budapest", note: "English-language writing workshop every other Monday." },
        ],
      },
      { type: "h2", text: "Thoughtful and calm hobbies" },
      {
        type: "clublist",
        items: [
          { name: "Reading: Közkincs English Book Club", href: "/en/club/kozkincs-english-book-club", note: "Monthly English-language book club; you don't need to finish the book." },
          { name: "Board games: Andúril Board Game Club", href: "/en/club/anduril-tarsasjatek-klub", note: "Thursday evenings, with nearly a thousand games and game masters." },
          { name: "Philosophy: Budapest Philosophy Group", href: "/en/club/budapest-philosophy-group", note: "English discussion group on Thursdays, no prior knowledge needed." },
          { name: "Meditation: Okūma Sunday silent meditation", href: "/en/club/okuma-csendes-meditacio", note: "Tea ceremony and 30 minutes of silent sitting, no experience needed." },
        ],
      },
      { type: "h2", text: "How to choose" },
      {
        type: "list",
        items: [
          "Think about what's missing, movement, creativity or calm, and pick from that group",
          "Check when and where it is: a nearby weekday session beats a far-off one",
          "Go at least three times before deciding whether it's for you",
          "If you'd rather not go alone, our Find a buddy page connects you with someone starting the same hobby",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What hobby should I start as an adult to meet new people?",
            a: "One done in a group that meets regularly: a running club, folk dance house, board game club or book club. You see the same people every week, which makes it easier to get to know them.",
          },
          {
            q: "Are there free hobbies in Budapest?",
            a: "Yes, several on our list are free, such as Garmin Running Club sessions, the Óbuda Nordic Walking Club and Gradient Hiking.",
          },
        ],
      },
    ],
  },
  {
    slug: "find-a-hiking-buddy-in-budapest",
    title: "How to find a hiking buddy in Budapest",
    metaTitle: "Find a hiking buddy in Budapest: groups, clubs and tips",
    description:
      "Where to find a hiking buddy in Budapest: free and guided hiking groups, evening walks, nordic walking, National Blue Trail Day and Find a buddy, plus safety tips for your first hike together.",
    kind: "guide",
    category: "Túra / Természetjárás",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "You can hike alone, but many people stay home because they have no one to go with or don't want to try an unfamiliar trail on their own. Several hiking groups in Budapest welcome people who arrive alone, and if you want one specific hiking partner, we can help with that too.",
      },
      { type: "h2", text: "Hiking groups you can join alone" },
      {
        type: "clublist",
        items: [
          { name: "Gradient Hiking", href: "/en/club/gradient-hiking", note: "Volunteer-run, every week or two at weekends, from easy walks to 20 km+ hikes. Free, you only pay for transport." },
          { name: "Budapest Hikers", href: "/en/club/budapest-hikers", note: "One guided English-language hike a month with 30-70 people. Paid, including transport and a guide." },
          { name: "Budapest Outdoor Lovers", href: "/en/club/budapest-outdoor-lovers", note: "Evening city walks during the week and hikes at weekends, free, in several languages." },
          { name: "Óbuda Nordic Walking Club", href: "/en/club/obudai-nordic-walking-klub", note: "If you want to build fitness first: free coached nordic walking several times a week." },
        ],
      },
      { type: "h2", text: "A big shared hiking day: National Blue Trail Day" },
      {
        type: "p",
        text: "The Hungarian Hiking Association organises Kéktúrázás Napja (National Blue Trail Day) every year, with free guided hikes on sections of the National Blue Trail across the country. In 2026 about 3,800 people registered for 143 guided sections. It's a good way to try group hiking and meet regular hiking partners.",
      },
      {
        type: "citation",
        text: "MTSZ (Hungarian): National Blue Trail Day participants walked 50,000 km in one day",
        href: "https://www.mtsz.org/hir/egy-nap-alatt-50-ezer-km-t-gyalogoltak-a-kekturazas-napjanak-resztvevoi",
      },
      { type: "h2", text: "If you want one specific hiking partner" },
      {
        type: "p",
        text: "If you'd rather hike regularly with one or two people than with a group, sign up on Budapesti Közösségek' [Find a buddy page](/en/find-a-buddy). Tell us what kind of hikes you like and when you're free, and we'll connect you with someone looking for something similar. We only share contact details once you've both said yes. It's free and not a dating service.",
      },
      { type: "h2", text: "Safety tips for your first hike together" },
      {
        type: "list",
        items: [
          "Make the first hike on a well-known, busy route, such as in the Buda Hills, not a remote long section",
          "Tell someone where you're going and when you'll be back",
          "Agree on distance and pace in advance",
          "Download the route offline; you can check it beforehand in the Hungarian Hiking Association's map database",
        ],
      },
      {
        type: "citation",
        text: "Természetjáró (Hungarian, Hungarian Hiking Association's trail database)",
        href: "https://www.termeszetjaro.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Where can I find a hiking buddy in Budapest?",
            a: "In a regular hiking group, such as Gradient Hiking's free hikes or Budapest Hikers' guided monthly hikes. If you want one specific partner, our Find a buddy page connects you with someone who'd go on similar hikes.",
          },
          {
            q: "Are there free hiking groups in Budapest?",
            a: "Yes. Gradient Hiking's hikes are free apart from public transport, and Budapest Outdoor Lovers' walks and hikes are free too.",
          },
          {
            q: "Is it safe to hike with strangers?",
            a: "It's safest with an organised group or on a busy route, telling someone your plan. Don't make your first hike with someone new long and remote.",
          },
        ],
      },
    ],
  },
  {
    slug: "living-alone-in-budapest-weekly-social-routine",
    title: "Living alone in Budapest? How to have company every day of the week",
    metaTitle: "Living alone in Budapest? A weekly social routine",
    description:
      "If you live alone in Budapest, a weekly routine is the best fix for loneliness: a community event for each day, from running to board games, plus Find a buddy if you want an activity partner.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    body: [
      {
        type: "p",
        text: "Living alone has plenty of upsides, but a week can easily pass without a real conversation outside work. A weekly routine helps most: if you have somewhere fixed to go on one or two evenings, you don't have to decide every time whether to leave the house.",
      },
      { type: "h2", text: "Why regularity is the key" },
      {
        type: "p",
        text: "A University of Kansas researcher found it takes roughly 50 hours together for someone to become a casual friend and about 90 hours to become friends. One-off events can't provide that, but a weekly meetup adds it up within a few months.",
      },
      {
        type: "citation",
        text: "University of Kansas: study reveals the number of hours it takes to make a friend",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      { type: "h2", text: "A sample week: one community a day" },
      {
        type: "table",
        headers: ["Day", "Community", "What happens"],
        rows: [
          ["Monday", "PepitaKlub swing night", "Swing dancing from 19:30, with beginner-friendly nights"],
          ["Tuesday", "Casual Board Games and Beers", "Relaxed board games in English from 17:00"],
          ["Wednesday", "Budapest Ex-Pat & English Language Meetup", "English-language social night from 19:00"],
          ["Thursday", "Andúril Board Game Club or Budapest Philosophy Group", "Board games from 18:00, or a philosophy discussion"],
          ["Saturday", "International Socializing in Budapest", "Social night from 20:00"],
          ["Sunday", "Okūma silent meditation", "Tea ceremony and silent sitting in the evening"],
        ],
      },
      {
        type: "p",
        text: "You don't need to go to all of them. Pick one or two that are close and interest you, and stick with them for at least a month. The exact events for the next 7 days are on our [This week page](/en/this-week).",
      },
      { type: "h2", text: "If you want an activity partner" },
      {
        type: "p",
        text: "If you'd rather go to the cinema, an exhibition, a run or a hike with one person, sign up on Budapesti Közösségek' [Find a buddy page](/en/find-a-buddy). Tell us what you're into and when you're free, and we'll connect you with someone looking for the same. We only share contact details after a mutual yes, and it's not a dating service.",
      },
      { type: "h2", text: "Small habits that make a big difference" },
      {
        type: "list",
        items: [
          "Put community events in your calendar like an important meeting",
          "Arrive a few minutes early, when it's quieter and easier to start talking",
          "If you got on well with someone, suggest a coffee or the next event together",
          "Plan at least one thing for the weekend too, as long empty weekends are the hardest",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "How can I avoid loneliness living alone in Budapest?",
            a: "A weekly routine helps most: one or two regular community events where you see the same people, such as a running club, folk dance house or board game night. If you want an activity partner, our Find a buddy page can connect you with someone.",
          },
          {
            q: "Where can I meet people if I moved to Budapest alone?",
            a: "At English-language social nights, such as Wednesdays at Beer People or Saturdays at Kovász Kultúrbár, and at any regular hobby club. See the full list by category on the clubs page.",
          },
        ],
      },
    ],
  },
  {
    slug: "budapest-communities-2026-in-numbers",
    title: "Budapest communities in 2026 by the numbers: what 95 clubs tell us",
    metaTitle: "Budapest social clubs 2026 in numbers: data on 95 clubs",
    description:
      "What is the most popular type of club in Budapest, how many communities run in English, which district has the most, and which day is busiest? A yearly roundup based on the 95 clubs on our list.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    body: [
      {
        type: "p",
        text: "At the end of the year we counted what is on our list. In December 2026 we track 95 Budapest clubs and communities in 20 categories, each collected by hand from the club's own pages. The figures below cover these 95 clubs, not every community in Budapest, but they show well where to start if you want to meet new people.",
      },
      { type: "h2", text: "The most popular types of club" },
      {
        type: "p",
        text: "Sport leads by a long way: one in four clubs on the list is a running, cycling, ball game or other sports community. [Language exchange and networking](/en/clubs/language-exchange) evenings and [book clubs](/en/clubs/book-club) share second place.",
      },
      {
        type: "table",
        headers: ["Category", "Clubs", "Share"],
        rows: [
          ["Sport", "23", "24%"],
          ["Language exchange / Networking", "9", "9%"],
          ["Book club", "9", "9%"],
          ["Dance", "6", "6%"],
          ["Meditation / Spirituality", "6", "6%"],
          ["Startup / Tech", "6", "6%"],
          ["Hiking", "5", "5%"],
          ["Board games", "5", "5%"],
          ["Other 12 categories", "26", "27%"],
        ],
      },
      { type: "h2", text: "Almost a third of clubs run in English" },
      {
        type: "p",
        text: "28 clubs (29%) describe themselves as English-language or international. That is good news for newcomers and for anyone who wants to practise English in person. They are mostly board game, book, writing and social clubs. On the clubs page you can now filter them with one click using the \"In English\" tag.",
      },
      {
        type: "list",
        items: [
          "28 clubs are English-language or international",
          "22 clubs explicitly say they are beginner-friendly",
          "7 clubs are specifically for women",
        ],
      },
      { type: "h2", text: "Districts VIII and XI have the most clubs" },
      {
        type: "p",
        text: "Half of the clubs (50) aren't tied to one district: they meet at changing venues, on Margaret Island or in the Buda hills. Of the 45 with a fixed venue, Districts VIII and XI have the most (7 each), followed by District VI (6) and District XIII (5). See them all in our [communities by district](/en/blog/communities-by-district-in-budapest) post.",
      },
      {
        type: "table",
        headers: ["District", "Clubs"],
        rows: [
          ["District VIII", "7"],
          ["District XI", "7"],
          ["District VI", "6"],
          ["District XIII", "5"],
          ["District VII", "4"],
          ["District I", "4"],
          ["District III", "4"],
          ["Changing venues", "50"],
        ],
      },
      { type: "h2", text: "Tuesday is the busiest day, Friday the quietest" },
      {
        type: "p",
        text: "18 clubs have a regular weekly event whose time we have checked, 23 events a week in total. Tuesday has the most (6), Thursday 5, Monday and Wednesday 4 each. There is not a single regular event on a Friday on our list: Friday nights seem to belong to friends. For exactly what is on over the next seven days, see [This week](/en/this-week).",
      },
      {
        type: "table",
        headers: ["Day", "Regular weekly events"],
        rows: [
          ["Monday", "4"],
          ["Tuesday", "6"],
          ["Wednesday", "4"],
          ["Thursday", "5"],
          ["Friday", "0"],
          ["Saturday", "2"],
          ["Sunday", "2"],
        ],
      },
      { type: "h2", text: "Where clubs are online" },
      {
        type: "p",
        text: "80 clubs have their own website or a Meetup, Facebook or Linktree page, and 31 are on Instagram. Most clubs still post their events on a website or event page rather than only on social media, which helps newcomers: dates are easier to find there.",
      },
      { type: "h2", text: "How we made this roundup" },
      {
        type: "p",
        text: "The figures reflect our list on 15 December 2026. We only added tags (in English, beginner-friendly, for women) where the club's own description says so, so the real numbers may be higher. If you run a club and see missing or wrong details, use the \"Is this your club?\" section on its page. Feel free to quote the data with a link to the source.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How many social clubs are there in Budapest?",
            a: "There is no exact figure, because many communities exist only as Facebook groups or on Meetup. Our hand-curated list has 95 open clubs in 20 categories as of December 2026.",
          },
          {
            q: "What is the most popular type of club in Budapest?",
            a: "On our list, sport: 23 clubs, or one in four. Language exchange and networking evenings and book clubs follow with 9 each.",
          },
          {
            q: "Which day has the most community events?",
            a: "Tuesday, with 6 regular weekly events. There are no regular Friday events on our list.",
          },
        ],
      },
    ],
  },
  {
    slug: "folk-dance-house-tanchaz-for-beginners-budapest",
    title: "Táncház for beginners in Budapest: where to go first and what to expect",
    metaTitle: "Táncház (folk dance house) for beginners in Budapest",
    description:
      "Never been to a Hungarian táncház? How an evening works, what to wear, whether you need a partner, and which Budapest dance houses teach complete beginners.",
    kind: "guide",
    category: "Tánc",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "A táncház (dance house) is one of the friendliest community nights in Budapest, yet many people skip it because they think they need to know how to dance. You don't. Good dance houses start every evening with a class, beginners are taught separately, and partners rotate during teaching, so it's fine to come alone.",
      },
      {
        type: "p",
        text: "In 2011 UNESCO added the Hungarian táncház method to its Register of Good Safeguarding Practices. The idea is simple: you don't watch folk dance on a stage, you learn it to live music, together with everyone else.",
      },
      { type: "h2", text: "How a táncház evening works" },
      {
        type: "list",
        items: [
          "Dance class: a teaching couple takes you step by step through dances from one region. The same dances are usually taught for a few weeks, so you notice progress if you come back.",
          "Singing class: many places also teach folk songs, the easiest part of the night.",
          "Open dancing: then the band plays and anyone can ask anyone to dance. If you're tired, just sit and watch.",
        ],
      },
      { type: "h2", text: "Two Budapest dance houses that teach beginners separately" },
      {
        type: "clublist",
        items: [
          {
            name: "Fonó Wednesday dance house",
            note: "At Fonó Budai Zeneház (Sztregova utca 3) every Wednesday from 19:00, with live music, separate beginner and advanced classes and a singing class. Partners rotate during teaching, so coming alone works well. Dances from one region are taught over several weeks, and entry is ticketed.",
            href: "/en/club/fono-szerda-tanchaz",
          },
          {
            name: "Hungarian Heritage House introductory dance house",
            note: "On Saturday evenings at the Hungarian Heritage House (Corvin tér 8), aimed at complete beginners and returners. A dance class from 19:00, then singing, then live music late into the night. It paused in December and restarts on 23 January 2027.",
            href: "/en/club/hagyomanyok-haza-tanchaz",
          },
        ],
      },
      { type: "h2", text: "What to wear and bring" },
      {
        type: "list",
        items: [
          "Comfortable layers: you will sweat, and the room warms up fast.",
          "Stable closed shoes you can turn in. Smooth soles are better than rubber ones, which grip the floor.",
          "Water, and a spare T-shirt if you plan to stay late.",
        ],
      },
      {
        type: "p",
        text: "If you'd rather not go alone the first time, our [Find a buddy](/en/find-a-buddy) page can connect you with someone. For swing, tango and other social dance, see our [dance communities post](/en/blog/dance-communities-in-budapest).",
      },
      {
        type: "citation",
        text: "UNESCO: the Táncház method on the Register of Good Safeguarding Practices",
        href: "https://ich.unesco.org/en/BSP/tanchaz-method-a-hungarian-model-for-the-transmission-of-intangible-cultural-heritage-00515",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do I need to know how to dance to go to a táncház?",
            a: "No. Both the Fonó Wednesday dance house and the Hungarian Heritage House introductory dance house teach beginners separately at the start of the evening.",
          },
          {
            q: "Can I go without a partner?",
            a: "Yes. Partners rotate during the class, so everyone dances with everyone. Most people come alone or with friends.",
          },
          {
            q: "Is táncház suitable if I don't speak Hungarian?",
            a: "Mostly yes: dance teaching is largely shown rather than explained, and many dancers speak English. The singing class is in Hungarian.",
          },
        ],
      },
    ],
  },
  {
    slug: "where-to-practise-hungarian-in-budapest",
    title: "Where to practise Hungarian in Budapest: clubs and exchange nights",
    metaTitle: "Where to practise Hungarian in Budapest",
    description:
      "Learning Hungarian but everyone switches to English? These Budapest communities help you speak it out loud: a Hungarian club for foreigners and exchange nights full of locals.",
    kind: "guide",
    category: "Nyelvcsere / Networking",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "Most people learning Hungarian don't struggle most with grammar. They struggle with having no one to speak to, because Budapest locals often switch to English the moment they hear an accent. That's why communities built around speaking Hungarian are so valuable.",
      },
      { type: "h2", text: "A Hungarian club for foreigners" },
      {
        type: "clublist",
        items: [
          {
            name: "Kerek Perec Hungarian Club",
            note: "Founded by language teachers for foreigners who want to practise Hungarian in a relaxed, social way. Everyone from beginner to advanced is welcome, and besides conversation evenings there are outings such as hikes or a picnic on Margaret Island. Events are posted on Meetup and there is a small contribution.",
            href: "/en/club/kerek-perec-hungarian-club",
          },
        ],
      },
      { type: "h2", text: "Exchange nights where you'll meet Hungarians" },
      {
        type: "p",
        text: "Plenty of Hungarians go to international social nights to practise English or other languages. That makes them ideal for a swap: half an hour in English, half an hour in Hungarian. Say early on that you'd like to speak Hungarian too.",
      },
      {
        type: "clublist",
        items: [
          {
            name: "International Meeting Point Budapest",
            note: "A social evening for foreigners and locals who want to meet people or practise English, French and other languages, usually on Saturday evenings on Hunyadi János út. Attendance is free.",
            href: "/en/club/international-meeting-point-budapest",
          },
          {
            name: "Budapest Ex-Pat & English Language Meetup",
            note: "Every Wednesday from 19:00 at Beer People (Lázár utca 7, District VI). Expats and locals practising English come along, usually 10 to 20 people, so finding a Hungarian to chat with is easy.",
            href: "/en/club/budapest-expat-english-language-meetup",
          },
          {
            name: "International Socializing in Budapest",
            note: "Every Saturday from 20:00 at Kovász Kultúrbár (Krúdy utca 8), for locals, expats and travellers. A big, lively night with a mostly twenty- and thirty-something crowd.",
            href: "/en/club/international-socializing-budapest",
          },
        ],
      },
      { type: "h2", text: "Tips to actually speak Hungarian" },
      {
        type: "list",
        items: [
          "Ask your conversation partner not to switch to English, even when you get stuck.",
          "Pick activities with something to do together (hiking, board games, táncház), where short, simple sentences are enough.",
          "Go back to the same place regularly: you'll speak far more confidently with familiar faces.",
        ],
      },
      {
        type: "p",
        text: "For more on language exchange, see our [language exchange in Budapest page](/en/clubs/language-exchange) and [how language exchange works](/en/blog/how-language-exchange-works-in-budapest).",
      },
      {
        type: "citation",
        text: "Kerek Perec Hungarian Club on Meetup",
        href: "https://www.meetup.com/kerek-perec-magyar-klub/",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is there a Hungarian conversation club in Budapest?",
            a: "Yes. Kerek Perec Hungarian Club was founded by language teachers for foreigners, is open to all levels and posts its events on Meetup.",
          },
          {
            q: "Where can I find a Hungarian language exchange partner?",
            a: "At international social nights such as International Meeting Point or the Wednesday Ex-Pat & English Language Meetup, where many Hungarians practise English and are happy to swap.",
          },
        ],
      },
    ],
  },
  {
    slug: "deep-conversation-clubs-in-budapest",
    title: "Conversation clubs in Budapest: where people skip the small talk",
    metaTitle: "Deep conversation clubs in Budapest, no small talk",
    description:
      "Tired of \"so what do you do?\" A philosophy group, no-small-talk afternoons and a phone-free community in Budapest, with times and venues.",
    kind: "listicle",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "A lot of people avoid social nights because the same three questions go round: where are you from, what do you do, how long have you been in Budapest. Some communities make the conversation itself the programme, with a topic, a question, or simply a rule that phones stay in pockets. Here they are.",
      },
      {
        type: "p",
        text: "Friendship takes time: research from the University of Kansas found it takes roughly 50 hours together to become casual friends and around 200 hours to become close friends. A regular conversation circle gives you that time, and makes it interesting.",
      },
      { type: "h2", text: "Conversation communities in Budapest" },
      {
        type: "clublist",
        items: [
          {
            name: "Budapest Philosophy Group",
            note: "An English-language philosophy discussion group on Thursday evenings from 18:00, for sessions of up to two hours, usually at Művház Kávézó (Bartók Béla út). Each session has a topic and no background in philosophy is needed. It costs 1,000 HUF per session.",
            href: "/en/club/budapest-philosophy-group",
          },
          {
            name: "Curiosity Connection Club",
            note: "An English-language community running playful, informal weekend events, such as afternoons of conversation with no small talk. Locals, expats and newcomers all come along; tickets are booked in advance.",
            href: "/en/club/curiosity-connection-club",
          },
          {
            name: "Unplugged Club Budapest",
            note: "An offline community for locals and expats where phones stay in pockets. There are several events a week: film nights with discussion, reading evenings, hikes and co-working breakfasts. Some are free and some have a small fee; sign-up is on Meetup.",
            href: "/en/club/unplugged-club-budapest",
          },
          {
            name: "Szimpozion Klub",
            note: "An LGBTQ+ social club running since 2002 as an alternative to bars, every other Saturday from 19:30, with music, conversation, film screenings and board games. Everyone is welcome, with no entry fee; donations are appreciated.",
            href: "/en/club/szimpozion-klub",
          },
        ],
      },
      {
        type: "p",
        text: "Book clubs are another great place for real conversation, because there's always a shared topic. See our [book clubs in Budapest](/en/clubs/book-club) page.",
      },
      {
        type: "citation",
        text: "University of Kansas: how many hours it takes to make a friend",
        href: "https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is there a philosophy discussion group in Budapest?",
            a: "Yes. Budapest Philosophy Group meets on Thursday evenings from 18:00, usually at Művház Kávézó, for topic-based discussions in English. No prior knowledge is needed.",
          },
          {
            q: "Where can I meet people in Budapest without small talk?",
            a: "At Curiosity Connection Club's weekend conversation afternoons and Unplugged Club's phone-free events. Both are in English and open to newcomers.",
          },
        ],
      },
    ],
  },
  {
    slug: "valentines-day-alone-in-budapest-community-events",
    title: "Valentine's Day alone in Budapest: community events, no date required",
    metaTitle: "Valentine's Day alone in Budapest: no-date plans",
    description:
      "Single on Valentine's Day, or just not into dates? Weekly community events in Budapest you can go to alone or with friends: swing, táncház, board games and meditation.",
    kind: "guide",
    category: null,
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "In mid-February everything seems to be about couples, and if you're single it's easy to feel left out. But Valentine's week is a week like any other: Budapest communities run their usual weekly events, and you can go to all of them on your own. This isn't a list of date ideas. It's a list of evenings where you'll be in company, whether or not you know anyone there.",
      },
      { type: "h2", text: "Dance nights you can go to without a partner" },
      {
        type: "clublist",
        items: [
          {
            name: "Pepita swing dance night",
            note: "Pepita Dance Association runs a swing night every Monday from 19:30 to 22:30, with lindy hop, balboa and solo jazz. Some nights are slower, beginner-friendly parties. Swapping partners is normal in swing, so nobody expects you to arrive as a couple.",
            href: "/en/club/pepitaklub-swing-party",
          },
          {
            name: "Fonó Wednesday dance house",
            note: "A folk dance house with live music at Fonó every Wednesday from 19:00, with a separate beginner class. Partners rotate during teaching, so it's easy to join alone. Entry is ticketed.",
            href: "/en/club/fono-szerda-tanchaz",
          },
        ],
      },
      { type: "h2", text: "If you'd rather talk or play" },
      {
        type: "clublist",
        items: [
          {
            name: "Casual Board Games & Beers",
            note: "A relaxed English-language board game night every Tuesday from 17:00 at Beer People on Lázár utca, with no fixed start time. The game gives you something to share even before the conversation gets going.",
            href: "/en/club/casual-board-games-and-beers",
          },
          {
            name: "International Socializing in Budapest",
            note: "An English-language social night every Saturday from 20:00 at Kovász Kultúrbár (Krúdy utca 8), for locals, expats and travellers. A big, lively crowd where everyone has come to meet new people.",
            href: "/en/club/international-socializing-budapest",
          },
        ],
      },
      { type: "h2", text: "If you want a quieter evening" },
      {
        type: "clublist",
        items: [
          {
            name: "Okūma silent meditation",
            note: "Sunday evenings from 19:00 at Okūma teahouse (Vörösmarty utca 19): a tea ceremony, 30 minutes of silent sitting, then relaxed conversation over tea. No experience needed; suggested donation 1,500 HUF, mostly in English.",
            href: "/en/club/okuma-csendes-meditacio",
          },
          {
            name: "Heti Betevő",
            note: "Every Sunday volunteers cook and hand out hot meals to people in need at Kisüzem in District VII, and you can join for a single session. A good choice if you'd like the day to be about giving something.",
            href: "/en/club/heti-betevo",
          },
        ],
      },
      {
        type: "p",
        text: "If you'd rather not go anywhere alone, our [Find a buddy](/en/find-a-buddy) page can connect you with someone who wants to go to the same kind of event. Everything on over the next seven days is on [This week](/en/this-week).",
      },
      {
        type: "citation",
        text: "Pepita Dance Association: swing nights",
        href: "https://pepitaklub.hu/",
      },
      {
        type: "faq",
        items: [
          {
            q: "What can I do alone on Valentine's Day in Budapest?",
            a: "Go to a weekly community event: swing on Monday with Pepita, táncház on Wednesday at Fonó, board games on Tuesday or a social night on Saturday. You can go to all of them alone.",
          },
          {
            q: "Are there Valentine's events for singles in Budapest?",
            a: "There are ticketed singles nights, but if you're not after a date, regular community events are a better fit: the point is the company, not finding a partner, so there's less pressure.",
          },
        ],
      },
    ],
  },
  {
    slug: "bouldering-gyms-in-budapest-for-beginners",
    title: "Bouldering gyms in Budapest for beginners: where to start climbing",
    metaTitle: "Bouldering gyms in Budapest for beginners",
    description:
      "Which Budapest bouldering gym should you start at? Five climbing gyms with beginner courses, introductions or community nights, with addresses, based on the gyms' own sites.",
    kind: "listicle",
    category: "Sport",
    author: DEFAULT_AUTHOR_EN,
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    body: [
      {
        type: "p",
        text: "Bouldering is the simplest form of climbing: short walls, no ropes, thick mats below. You don't need a partner, gear or experience, so it's a good sport to start on your own. And in a gym you quickly end up chatting with people, because you're all working on the same problem.",
      },
      {
        type: "p",
        text: "We collected these gyms from their own websites (as of January 2027). We don't list prices because they change often, so check each gym's site before you go. For outdoor rock, see our [outdoor bouldering post](/en/blog/is-there-outdoor-bouldering-in-budapest).",
      },
      { type: "h2", text: "Five Budapest climbing gyms where beginners can start" },
      {
        type: "clublist",
        items: [
          {
            name: "Flow Boulder (Districts XI and XIII)",
            note: "Two gyms: in Újbuda Center (Hengermalom út 19-21) and at Váci út 95. Their beginner course runs regardless of previous climbing experience, and their site says it's also a way to meet people with similar interests. Lots of new problems are set every week.",
            href: "https://www.flowboulder.hu/hu/kurzusaink",
          },
          {
            name: "Boulder Academy Budapest (District IX)",
            note: "On the first floor of Lurdy Ház (Könyves Kálmán körút 12-14), with more than 200 problems. They run community events too: Color Night with music and coloured lights, JAM sessions and a footwork workshop for beginners and advanced climbers. Private sessions can include a beginner introduction.",
            href: "https://www.boulderacademy.hu/programok",
          },
          {
            name: "Monkey Boulder (District III)",
            note: "In Óbuda at Szentendrei út 89-95, with 100+ problems for beginners and advanced climbers. You can rent climbing shoes, and they run adult training sessions and competitions.",
            href: "https://monkeyboulder.hu/arak/",
          },
          {
            name: "Big Wall (District IV)",
            note: "In Újpest at Károlyi István utca 10, mainly for rope climbing but with a bouldering wall too. Their site says complete beginners are welcome: there's a beginner course and an instructor-led taster session, shoes and harnesses can be rented at reception, and auto-belays let you climb alone. Adult training runs on Wednesdays.",
            href: "http://bw2.bigwall.hu/",
          },
          {
            name: "MAG47 (District X)",
            note: "At Kada utca 144, with a 17-metre hall for rope climbing, bouldering and speed. On arrival they check your level and give a short safety introduction if needed. There's also a full-day introductory course for people new to climbing.",
            href: "https://mag47.hu/",
          },
        ],
      },
      { type: "h2", text: "Tips for your first session" },
      {
        type: "list",
        items: [
          "Ask at reception which colours or grades are meant for beginners.",
          "Fall well: land with bent knees and roll back, don't put your hands out.",
          "Don't climb for hours on day one: your forearms tire fast, an hour is plenty.",
          "If you're going alone, a beginner course or community night is the easiest way in, because everyone there is new.",
        ],
      },
      {
        type: "p",
        text: "Looking for a climbing partner? Our [Find a buddy](/en/find-a-buddy) page can connect you with someone. For more solo-friendly sports, see [sports you can do alone in Budapest](/en/blog/sports-you-can-do-alone-in-budapest).",
      },
      {
        type: "citation",
        text: "Flow Boulder: courses for beginners",
        href: "https://www.flowboulder.hu/hu/kurzusaink",
      },
      {
        type: "faq",
        items: [
          {
            q: "Where should I start bouldering in Budapest?",
            a: "A beginner course or introduction is the easiest start. Flow Boulder runs a beginner course that needs no experience, and MAG47 and Big Wall offer introductions and beginner courses.",
          },
          {
            q: "Do I need my own gear for bouldering?",
            a: "No. You only need climbing shoes, which you can rent at several gyms, including Monkey Boulder and Big Wall.",
          },
          {
            q: "Can I go bouldering alone?",
            a: "Yes. Bouldering needs no partner because you climb low walls without a rope. At Big Wall, auto-belays even let you rope-climb alone.",
          },
        ],
      },
    ],
  },
];