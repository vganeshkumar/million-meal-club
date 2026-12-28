// Static, founder-authored content — same precedent as Faq.tsx's FAQS and
// HowItWorks's copy (see specs/features/035-monthly-newsletter/design.md):
// publishing a new issue is a code change, not an admin-editable record,
// since issues are quarterly and founder-written rather than generated.

export type StatTile = { value: string; label: string };

export type PhotoItem = {
  photo: string;
  alt: string;
  caption: string;
  sub?: string;
};

export type NewsletterBlock =
  | { kind: "heroStat"; value: string; label: string; note?: string }
  | { kind: "statGrid"; tiles: StatTile[] }
  | {
      kind: "photoFeature";
      date: string;
      title: string;
      body: string;
      photo: string;
      alt: string;
    }
  | {
      kind: "photoMosaic";
      date: string;
      heading: string;
      body: string;
      items: PhotoItem[];
    }
  | { kind: "photoGrid"; heading: string; body: string; items: PhotoItem[] }
  | { kind: "cardGrid"; cards: { title: string; meta: string; body: string }[] }
  | { kind: "note"; text: string };

export type NewsletterSection = {
  id: string;
  eyebrow: string;
  heading?: string;
  intro?: string;
  altBackground?: boolean;
  blocks: NewsletterBlock[];
};

export type NewsletterLetter = {
  eyebrow: string;
  headline?: string;
  paragraphs: string[];
  signoff: string;
  transition?: string;
};

export type NewsletterIssue = {
  slug: string;
  title: string;
  period: string;
  publishedDate: string;
  teaser: string;
  opening: NewsletterLetter;
  sections: NewsletterSection[];
  closing: NewsletterLetter & { bigStat?: string; bigStatLabel?: string };
};

export const NEWSLETTER_ISSUES: NewsletterIssue[] = [
  {
    slug: "2026-year-end",
    title: "2026 Year in Review",
    period: "Year-End 2026",
    publishedDate: "2026-12-27",
    teaser:
      "A founder's letter, 10,744 meals and essentials delivered, 25 donation events, three new partner charities, and the 2027 goal.",
    opening: {
      eyebrow: "A letter from the founder",
      headline:
        "We kept watching the news. This year, we stopped just watching.",
      paragraphs: [
        "For a long time, my routine first thing every morning was the same: turn on the news, watch another report from a part of the world where people were running out of food, feel something tighten in my chest, and then go on with my day. I told myself that noticing was doing something.",
        "One story stayed with me longer than the others. A mother had set out to collect food for her children and never came home — she was shot along the way. Her children never saw their mother again. She is not an isolated case. Every day, quietly, in places far from any camera, people go without enough to eat, and some lose everything just trying to find a meal. No one should have to risk their life for food.",
        "Watching wasn't enough. It never is. In December 2023, that discomfort turned into one small, unannounced delivery of food packets in Chennai — no name, no website, just packets handed to people who needed them. The Million Meal Club grew out of that first delivery.",
        "A year on, it is still a volunteer effort — built one Thursday at a time, one packet, one partner, one donor at a time. What follows is a look back at what that one quiet decision turned into in 2026, and an honest account of how far we still have to go.",
      ],
      signoff: "— Ganesh Venkataraman, Founder",
      transition: "Here's what showed up when we added it all up.",
    },
    sections: [
      {
        id: "stats",
        eyebrow: "2026, by the numbers",
        blocks: [
          {
            kind: "heroStat",
            value: "10,744",
            label: "meals, school supplies, and essential items delivered this year",
            note: "That figure counts every packet and item handed over — including the same families reached again and again through our weekly deliveries, not a one-time headcount.",
          },
          {
            kind: "statGrid",
            tiles: [
              { value: "5,524", label: "Food packets" },
              { value: "4,500", label: "Education supplies" },
              { value: "720", label: "Clothing items" },
              { value: "27", label: "Donation events organized" },
              { value: "5", label: "Donors, from Chennai to the Bay Area" },
              { value: "3", label: "Partner charities" },
              { value: "8+", label: "Towns and cities reached" },
            ],
          },
        ],
      },
      {
        id: "photos",
        eyebrow: "The year, in photos",
        intro:
          "Twenty-five deliveries this year, each one with photo proof. Here are a few that stood out, and the quiet weekly rhythm underneath all of them.",
        altBackground: true,
        blocks: [
          {
            kind: "photoFeature",
            date: "Dec 1, 2023",
            title: "Where it started",
            body: "Before there was a name or a website, there was this: 250 food packets delivered in Arumbakkam, Chennai, through My Helping Hands (Udavum Karangal). No one called it a club yet.",
            photo: "/photos/approved/f489f1b2e6f84487a44431f05ba1597d/ce11d0860df740c5b5eaf4c3fb1e0cec",
            alt: "First donation delivery, Arumbakkam, Chennai, December 2023",
          },
          {
            kind: "photoFeature",
            date: "Aug 7, 2025",
            title: "A Thursday habit begins",
            body: "With my wife and our friend Uma Maheswari, we started showing up outside Sai Baba Temple in Mylapore with food packets — roughly fifty each time. Neither of us noticed the pattern it would become.",
            photo: "/photos/approved/df9470b4c0364a3183e1cf0e2e88e623/71c9137ea1db4617bac40bf44e23d4d6",
            alt: "Weekly food packet distribution, Sai Baba Temple, Mylapore",
          },
          {
            kind: "photoFeature",
            date: "Oct 20, 2025",
            title: "First Diwali, first clothing drive",
            body: "500 food packets and new clothes for families on Alamelu Manga Puram Road — a small Diwali tradition we've kept every year since.",
            photo: "/photos/approved/9b976bd2f66248848f91ae4757525d8e/6aa0b3f546d44f398faf8b7c3e9deea8",
            alt: "Diwali clothing donation drive, Mylapore, Chennai",
          },
          {
            kind: "photoFeature",
            date: "Jan 1, 2026",
            title: "A new year, the same Thursday",
            body: "From January to August, the Thursday deliveries kept going — roughly 1,600 packets over those months, mostly undocumented one by one, simply because showing up mattered more than photographing it.",
            photo: "/photos/approved/1ce9cfda379d4420b5d25f67c49bcf66/650f4ebef17746e19a75d8ce9988387d",
            alt: "New Year food packet distribution, Sai Baba Temple, Mylapore",
          },
          {
            kind: "photoFeature",
            date: "Oct 24, 2026",
            title: "An investment that outlasts a single meal",
            body: "4,500 units of education supplies, including laptops, to Hunnar Gurukul — a vocational training program near Pune. The gift was sized to benefit roughly 80 schools in the region, not just one afternoon.",
            photo: "/photos/approved/528d5393aa6b47fca23c95d469eae990/78125bf744484516b29044ff59f083a1",
            alt: "Education supplies and laptop donation, Hunnar Gurukul, Maharashtra",
          },
          {
            kind: "photoMosaic",
            date: "Nov 9, 2026",
            heading: "One Diwali, six cities",
            body: "In a single coordinated day, volunteers delivered food and clothing across six locations at once — Chennai, Kodaikanal, Chengalpattu, Thanjavur, Trichy, and Kanchipuram. It remains the widest single-day reach in the club's short history.",
            items: [
              { photo: "/photos/approved/1f84d225172d4fcd8a3b2bd2ed7dd132/1c8aaf13cea44043b97089b85ae1fcf8", alt: "Chennai Diwali delivery", caption: "Chennai", sub: "720 clothing items" },
              { photo: "/photos/approved/69bd296ef5f346b1a454ff0022fce525/89556a04d9234e509725b4a2ea9d53c6", alt: "Kodaikanal Diwali delivery", caption: "Kodaikanal", sub: "100 food packets" },
              { photo: "/photos/approved/d62545b0776a4cc5b38356fa9fefbd55/4bc63ec1ddff49ad96e2393663f93f49", alt: "Chengalpattu Diwali delivery", caption: "Chengalpattu", sub: "Food packets" },
              { photo: "/photos/approved/83619abb5b6540c39304d8735d90b775/bf73d76c92af4972a8e259f2038d5332", alt: "Thanjavur Diwali delivery", caption: "Thanjavur", sub: "100 units, for Diwali" },
              { photo: "/photos/approved/410833d5feeb43a885d7956fed4b1374/c76c42ad07734f008990b398e41c7114", alt: "Trichy Diwali delivery", caption: "Trichy", sub: "150 units" },
              { photo: "/photos/approved/731726c0cc784587a97cad04a11460c1/948874201ec248f2b8b748527e738530", alt: "Kanchipuram Diwali delivery", caption: "Kanchipuram", sub: "200 food packets" },
            ],
          },
          {
            kind: "photoFeature",
            date: "Nov 20, 2026",
            title: "Meals for a classroom",
            body: "200 food packets became mid-day meals for students at RVN school, delivered with My Helping Hands — the same partner who hosted our very first delivery, three years earlier.",
            photo: "/photos/approved/60812d64ca4146aca7c40c3ff625ab1c/708527b84cb94c4dbc547e388a27fe16",
            alt: "Mid-day meal delivery for students, RVN school, Thiruverkadu",
          },
          {
            kind: "photoGrid",
            heading: "The weekly rhythm",
            body: "Thirteen more Thursdays (and a few extra stops) this year, the same way: show up outside Sai Baba Temple in Mylapore, hand out food packets, take a photo, go home.",
            items: [
              { photo: "/photos/approved/67a049fdffab4ed6ac48fe15deef3b60/6151ecb0cd06458f965c8f73f66abd88", alt: "Weekly delivery, Mylapore, Aug 13 2026", caption: "Aug 13, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/bef1b30252ed4befad8706ea98a55ba5/05541a05e71a40e2adcbe7c968d3c0ab", alt: "Weekly delivery, Mylapore, Aug 20 2026", caption: "Aug 20, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/23a4b88be97d4b318ef256f0e296c4e3/e40482d9373240dc85143a9e5559ef98", alt: "Weekly delivery, Mylapore, Aug 27 2026", caption: "Aug 27, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/7466b98356ff47de9d70bd258c59d61a/459802f990c246689d0277155b66bba0", alt: "Weekly delivery, Mylapore, Sep 3 2026", caption: "Sep 3, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/66846c6d86434eeebb12ef4a082f7ad7/22610e0590a74676a0ec11da96141459", alt: "Weekly delivery, Mylapore, Sep 10 2026", caption: "Sep 10, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/4947c9fb06294bb7a5c7a4f775c89e3d/fb2404fa820e43088ca5c3863a4cb890", alt: "Weekly delivery, Mylapore, Sep 17 2026", caption: "Sep 17, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/a8edeb88d5304c22a619369898c6d865/50d1edd474e9414e8610b47d2131a986", alt: "Weekly delivery, Mylapore, Sep 24 2026", caption: "Sep 24, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/b2ea058d6d2a495680d90c1572145293/a056bd538839458d89896bf5056cbf77", alt: "Weekly delivery, Mylapore, Oct 1 2026", caption: "Oct 1, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/819d0d8280e4468285196f847bc53694/1b08ae76fd10407ab920e1c93d116314", alt: "Weekly delivery, Mylapore, Oct 22 2026", caption: "Oct 22, 2026", sub: "50 food packets" },
              { photo: "/photos/approved/699ff17288674bb5a155911bbb67657c/e0854135c6654ea19d0f58345b7b8518", alt: "Weekly delivery, Mylapore, Oct 29 2026", caption: "Oct 29, 2026", sub: "50 delivered" },
              { photo: "/photos/approved/5c992d68fded459eb08c92815e2094ec/ec5bdedb83e04f33a36078f1e0071db5", alt: "Weekly delivery, Mylapore, Nov 1 2026", caption: "Nov 1, 2026", sub: "54 food packets" },
              { photo: "/photos/approved/4a964059e07049ebb33baab3163f0dbb/d8717845a1f643e58f6df0e73b38902c", alt: "Delivery, Chennai, Nov 8 2026", caption: "Nov 8, 2026", sub: "500 food packets" },
              { photo: "/photos/approved/b14fa6288f50413293937ec00cf51261/ba2f5f906ad045219eb99d6e7fd25f81", alt: "Weekly delivery, Mylapore, Nov 13 2026", caption: "Nov 13, 2026", sub: "70 food packets" },
            ],
          },
          {
            kind: "note",
            text: "Two more deliveries are already on the calendar, waiting on their own photo proof before they join this list.",
          },
        ],
      },
      {
        id: "charities",
        eyebrow: "Who we worked with",
        intro:
          "Three organizations carried this year's donations the rest of the way — vetted partners who do the hard, daily work on the ground.",
        blocks: [
          {
            kind: "cardGrid",
            cards: [
              {
                title: "Rise Against Hunger",
                meta: "Raleigh, North Carolina",
                body: "An international hunger-relief nonprofit, founded in 1998, built on volunteer-packaged meals, school feeding programs, and emergency crisis response.",
              },
              {
                title: "Cause to Connect — Hunnar Gurukul",
                meta: "Near Pune, Maharashtra, India",
                body: "A residential vocational-training program giving disadvantaged youth a hands-on path into carpentry and masonry trades — and, this year, 80 schools' worth of education supplies from us.",
              },
              {
                title: "My Helping Hands (Udavum Karangal)",
                meta: "Chennai, Tamil Nadu, India",
                body: "Running since 1983, sheltering and educating abandoned children, the elderly, and the destitute — and the partner who hosted our very first delivery, back in 2023.",
              },
            ],
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Looking ahead to 2027",
      bigStat: "100,000",
      bigStatLabel: "our target for 2027 — about 9× where we stand today",
      paragraphs: [
        "We're a little over one-tenth of the way to that number. The honest plan for getting the rest of the way there is the same one that got us here: show up, keep showing up, and bring along anyone who wants to help.",
        "Whether or not we ever reach it, my goal hasn't changed — to help a million people or more in my lifetime, alongside anyone who believes, like I do, that no one should go without a meal.",
      ],
      signoff: "— Ganesh Venkataraman, Founder",
    },
  },
];
