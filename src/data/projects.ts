import type { Access, Project, Shot } from "./types";

const privateSource =
  "Commercial project. Source code is private. I can discuss the architecture and engineering decisions in an interview.";

export const shots = {
  okelcorShop: {
    src: "/images/okelcor-shop-1280.webp",
    srcSet: "/images/okelcor-shop-720.webp 720w, /images/okelcor-shop-1280.webp 1280w",
    alt: "Okelcor online shop with filters for vehicle type, tyre size and season beside a grid of tyres with prices, stock status and quote buttons.",
    width: 1280,
    height: 820,
    frame: "browser",
    caption: "The public Okelcor shop",
  },
  okelcorHome: {
    src: "/images/okelcor-home-1280.webp",
    srcSet: "/images/okelcor-home-720.webp 720w, /images/okelcor-home-1280.webp 1280w",
    alt: "Okelcor home page with the headline Tyres by the container, from Munich to your market, and a tyre search by size, category or brand.",
    width: 1280,
    height: 820,
    frame: "browser",
    caption: "The public Okelcor home page and tyre search",
  },
  partner: {
    src: "/images/okelcor-partner.webp",
    alt: "Okelcor Partner sign-in screen asking for country, phone number and PIN.",
    width: 520,
    height: 1067,
    frame: "phone",
    caption: "Okelcor Partner sign-in. Screens behind it hold business data and are not shown.",
  },
  wellapath: {
    src: "/images/wellapath-home.webp",
    alt: "WellaPath home screen inviting the user to take a quick symptom assessment.",
    width: 332,
    height: 739,
    frame: "phone",
    caption: "WellaPath home screen, from the team's interface design",
  },
} satisfies Record<string, Shot>;

export const projects: Project[] = [
  {
    id: "okelcor",
    name: "Okelcor GmbH",
    category: "B2B commerce, logistics and payments",
    role: "Software Engineer",
    engagement: "Full-time · Munich, Germany, remote from Uganda",
    period: "Mar 2026 – Present",
    status: "Live",
    summary:
      "A commerce and operations platform for a German tyre exporter that serves customers in more than 40 countries.",
    challenge:
      "Quotes, invoices and customs paperwork moved by email and spreadsheet, and someone assembled the documents for every order by hand.",
    contribution: [
      "Built the Next.js storefront, from the product catalogue to checkout and quote requests",
      "Built the Laravel API for quotes, orders, VAT, EU trade documents and container tracking",
      "Integrated Stripe and Adyen payments",
      "Built the React Native app the operations team uses",
    ],
    evidence: [
      { value: "Sole engineer", label: "responsible for the platform" },
      { value: "~1,180", label: "automated API tests" },
    ],
    stack: ["TypeScript", "Next.js", "Laravel", "PostgreSQL", "React Native", "Stripe", "Adyen"],
    shot: shots.okelcorHome,
    caseStudy: {
      problem:
        "Okelcor ships tyres from Europe to buyers around the world. Each order needs a quote, payment milestones, the right VAT treatment and a set of export documents. Doing that by email made orders slow and hard to follow.",
      constraints:
        "One engineer, several audiences and strict paperwork. Buyers, sales partners and operations staff each need their own application, but a price or a VAT rule has to mean the same thing in all of them.",
      responsibility:
        "I am the only software engineer on the platform: the storefront, the API, the two mobile applications, their tests and their releases.",
      decision:
        "Keep every business rule in the Laravel API. The storefront, the partner app and the operations app all use the same endpoints, so a change to VAT handling ships once.",
      implementation: [
        "Pricing, VAT treatment and document generation run only on the server.",
        "Proforma invoices, commercial invoices and packing lists are generated as PDFs from the order itself.",
        "The storefront reaches the API through a thin server-side layer, which keeps credentials out of the browser.",
        "Permissions, authentication, payment webhooks and sales sync are covered by automated tests.",
      ],
      tradeOffs:
        "Every application depends on one API, so a mistake there reaches all of them. That is why the API carries most of the automated testing.",
      evidence:
        "The storefront is public. Around 1,180 automated tests cover the API, and buyers can follow payments and download their export documents themselves.",
    },
    access: { links: [{ label: "Visit okelcor.com", href: "https://www.okelcor.com" }], note: privateSource },
  },
  {
    id: "partner",
    name: "Okelcor Partner",
    category: "Offline-first mobile sales",
    role: "Software Engineer",
    engagement: "Part of my work at Okelcor GmbH",
    period: "Aug 2026 – Present",
    status: "In use by partners in Ghana and Nigeria",
    summary: "A sales app that lets partners record what they sold with or without a connection.",
    challenge:
      "Partners reported daily sales on paper. The replacement had to run on inexpensive Android phones and never count a sale twice when someone presses send again.",
    contribution: [
      "Designed local storage and sync so sales are saved on the phone first",
      "Added client-generated IDs, so the server recognises a retry",
      "Kept amounts in the currency they were entered in",
      "Packaged the web app for Android",
    ],
    evidence: [
      { value: "Offline", label: "recording and cold start" },
      { value: "1 sale", label: "stored, however many retries" },
    ],
    stack: ["TypeScript", "Next.js", "IndexedDB", "Service Workers", "Laravel"],
    shot: shots.partner,
    caseStudy: {
      problem:
        "A sales representative records a sale, presses send, and the connection drops. Did it arrive? If they send again, the business may count it twice. If they don't, it may never be counted.",
      constraints:
        "Low-end Android phones, unreliable mobile data, several currencies, and phones that are sometimes shared between people.",
      responsibility: "I designed and built the app, its sync process and the API behind it.",
      decision:
        "Give every sale its ID on the phone, before the first attempt to send it. The server treats that ID as unique, so it can always tell a retry from a new sale.",
      implementation: [
        "Sales are written to IndexedDB first, and the screen confirms straight away.",
        "Queued sales are sent when a connection returns, and retried until the server confirms them.",
        "Stored data is separated by partner, so a shared phone does not show one person's figures to another.",
        "The development build fails some uploads on purpose, so the retry path is exercised every day.",
      ],
      tradeOffs:
        "Head office sees a sale only after the phone reconnects, so the figures there can lag behind the day's real sales.",
      evidence:
        "The app is used by partners in Ghana and Nigeria. When a partner reported a data isolation issue on a shared phone, I fixed it within a day.",
    },
    access: {
      links: [],
      note: "Restricted application: partners sign in with accounts created by Okelcor. Source code is private.",
    },
  },
  {
    id: "cinemax",
    name: "Century Cinemax",
    category: "Cinema management and ticketing",
    role: "Full-Stack Developer",
    engagement: "Two-person engineering team · Kampala, Uganda",
    period: "Jul 2026 – Present",
    status: "In development",
    summary:
      "A multi-tenant platform for running cinemas: schedules, prices, seats, bookings, ticket sales and entry.",
    challenge:
      "A cinema can't stop selling because a tax service is slow, a payment confirmation is late or the branch has lost its connection.",
    contribution: [
      "Own the catalogue, scheduling, pricing, seating and booking modules",
      "Built head-office and branch console screens",
      "Built offline ticket scanning and point-of-sale tools",
      "Moved Mobile Money callbacks and tax invoices into background queues",
    ],
    evidence: [
      { value: "2 engineers", label: "with separate module ownership" },
      { value: "Multi-tenant", label: "one platform, several cinemas" },
    ],
    stack: ["Laravel", "PostgreSQL", "Redis", "Next.js", "TypeScript", "Docker"],
    diagram: "tenancy",
    caseStudy: {
      problem:
        "Selling a cinema ticket involves a seat, a price, a payment and a fiscal invoice for the Uganda Revenue Authority. Several of those depend on services the cinema does not control.",
      constraints:
        "Branch internet can fail during a busy evening, customers browse on slow mobile connections, and sales must reach the authority's EFRIS invoicing system.",
      responsibility:
        "I own the catalogue, scheduling, pricing, seating inventory and booking modules, along with the console screens and the offline sales tools. The other engineer owns the remaining modules.",
      decision:
        "Complete the sale first, then talk to outside services. Tax invoicing and Mobile Money confirmations run on Redis queues with retries, so their speed never sets the speed of the counter.",
      implementation: [
        "The Laravel backend is divided into modules, with the boundaries between them checked automatically.",
        "The point of sale and ticket scanner keep a local queue and sync when the branch reconnects.",
        "Seat selection and booking work from one shared seat inventory.",
        "TypeScript types are generated from the API specification, which keeps the front ends in step with the backend.",
      ],
      tradeOffs:
        "A tax invoice can be issued slightly after the ticket. Staff therefore need to see what is still waiting.",
      evidence: "The platform is in active development. It has not been announced as publicly deployed.",
    },
    access: { links: [], note: privateSource },
  },
  {
    id: "wellapath",
    name: "WellaPath",
    category: "Health technology and offline mobile",
    role: "Mobile and Platform Developer",
    engagement: "Volunteer, collaborative project · Remote, Nigeria",
    period: "Mar 2026 – Present",
    status: "In testing: Google Play internal testing and TestFlight",
    summary:
      "A Flutter app that guides people through a symptom assessment on the phone itself, including when there is no connection.",
    challenge:
      "The app has to start and complete an assessment without a network, while its content continues to change between app releases.",
    contribution: [
      "Built the Flutter app for Android and iOS",
      "Built the on-device decision engine and offline start-up",
      "Set up versioned content that updates without an app release",
      "Built the automated checks that run on every change",
    ],
    evidence: [
      { value: "1,400+", label: "automated tests in CI" },
      { value: "234 cases", label: "in the software validation suite" },
    ],
    stack: ["Flutter", "Dart", "Hive", "GitHub Actions"],
    shot: shots.wellapath,
    diagram: "on-device",
    caseStudy: {
      problem:
        "People with poor connections still need the app to open and work. Waiting for a server at start-up, or in the middle of an assessment, would make it unusable for them.",
      constraints:
        "Unreliable networks, inexpensive phones, two mobile platforms, and content that is reviewed and versioned separately from the code.",
      responsibility:
        "I volunteer as the team's mobile and platform developer. I built the app and its test infrastructure. It is a collaborative project, and clinical content is reviewed separately from the code.",
      decision:
        "Run the whole assessment on the device, and treat the network as a way to refresh configuration instead of a requirement.",
      implementation: [
        "The last configuration that loaded successfully is stored on the phone and used when there is no connection.",
        "The decision engine reads versioned content files, so content and code can be released separately.",
        "Answers are processed on the phone and are not sent to a server to complete an assessment.",
        "A 234-case suite checks that a change to the content or the engine does not alter expected results.",
      ],
      tradeOffs:
        "A phone that has been offline for a long time may use older content, so each version has to be identifiable and safe to keep using.",
      evidence:
        "Continuous integration runs more than 1,400 automated tests. The app is in internal testing and is not available in public app stores.",
    },
    access: {
      links: [
        { label: "View the mobile code", href: "https://github.com/Wellapath-org/wellapath-mobile" },
        { label: "Visit wellapath.org", href: "https://wellapath.org" },
      ],
    },
  },
];

export type MobileApp = {
  name: string;
  platform: string;
  built: string;
  detail: { label: string; text: string };
  decision: string;
  availability: string;
  shot?: Shot;
};

export const mobileApps: MobileApp[] = [
  {
    name: "Okelcor Partner",
    platform: "Installable web app, packaged for Android",
    built: "Sales entry, local storage, sync and phone-and-PIN sign-in.",
    detail: { label: "Offline", text: "Starts and records sales with no connection." },
    decision: "Each sale gets its ID on the phone, so a retry is never a second sale.",
    availability: "Restricted to Okelcor partners",
    shot: shots.partner,
  },
  {
    name: "WellaPath",
    platform: "Flutter for Android and iOS",
    built: "The app, its on-device decision engine and its test pipeline.",
    detail: { label: "Offline", text: "Runs a full assessment on the phone." },
    decision: "Start from the last saved configuration when the network is down.",
    availability: "Internal testing on Google Play and TestFlight",
    shot: {
      src: "/images/wellapath-onboarding.webp",
      alt: "WellaPath onboarding screen titled Check your symptoms, with a Continue button.",
      width: 332,
      height: 739,
      frame: "phone",
      caption: "WellaPath onboarding, from the team's interface design",
    },
  },
  {
    name: "Okelcor Ops",
    platform: "React Native and Expo for Android and iOS",
    built: "Orders, quotes and customer messages for the operations team.",
    detail: { label: "Security", text: "Biometric lock, two-factor sign-in and tokens kept in secure storage." },
    decision: "A notification opens the exact order or quote it is about, so staff don't have to search for it.",
    availability: "Internal to Okelcor. Screens contain customer data, so none are shown.",
  },
];

export type AdditionalProject = {
  name: string;
  kind: string;
  what: string;
  stack: string;
  image?: string;
  access: Access;
};

export const additionalProjects: AdditionalProject[] = [
  {
    name: "Vitorra Holdings",
    kind: "Contract",
    what: "Moving a distribution company from React and Firebase to Next.js, Laravel and PostgreSQL, from requirements to implementation.",
    stack: "Next.js, Laravel, PostgreSQL",
    image: "/images/vitorra.webp",
    access: {
      links: [
        { label: "Website", href: "https://vitorraweb.vercel.app" },
        { label: "Code", href: "https://github.com/vitorraweb/vitorraweb" },
      ],
    },
  },
  {
    name: "Uganda Health Information Exchange",
    kind: "Hackathon prototype",
    what: "My entry for the Bank of Uganda BoU@60 hackathon: six role-based portals, patient consent, and emergency record access that leaves an audit trail. It uses synthetic data.",
    stack: "Next.js, TypeScript",
    image: "/images/hie.webp",
    access: {
      links: [
        { label: "Demo", href: "https://cool-smakager-893ca4.netlify.app/moh" },
        { label: "Code", href: "https://github.com/Uganda-Hie/uganda-hie" },
      ],
    },
  },
  {
    name: "Healthy Steps Foundation",
    kind: "Nonprofit website",
    what: "A website for a mental health nonprofit in Uganda, with validated donation pledges and PDF receipts generated on the server.",
    stack: "Next.js, Supabase",
    image: "/images/healthy.webp",
    access: {
      links: [
        { label: "Website", href: "https://healthystepsfoundation.org" },
        { label: "Code", href: "https://github.com/healthystepfoundation/healthy-steps-foundation" },
      ],
    },
  },
  {
    name: "Humble Vessel Foundation",
    kind: "Freelance, 2025",
    what: "A bilingual clinic website that emails donors instructions for Airtel Money or a bank transfer, and lets staff match each pledge to a payment.",
    stack: "Next.js, TypeScript, WordPress",
    access: { links: [{ label: "Code", href: "https://github.com/johnseyi/humble-vessel-web" }] },
  },
  {
    name: "Let's Talk About Autism",
    kind: "Community website",
    what: "An autism awareness site whose team can update resources and articles themselves through WordPress.",
    stack: "Next.js, TypeScript, WordPress",
    access: {
      links: [
        { label: "Website", href: "https://letstalkaboutautism.vercel.app" },
        { label: "Code", href: "https://github.com/johnseyi/letstalkaboutautism" },
      ],
    },
  },
  {
    name: "Takeover Creatives FC",
    kind: "Community project",
    what: "A football club website with an admin panel, role-based access and an automated test suite.",
    stack: "Next.js, Laravel, Filament",
    access: { links: [{ label: "Code", href: "https://github.com/takeover-org/takeover-fc-website" }] },
  },
  {
    name: "Chicken Tonight",
    kind: "Concept prototype",
    what: "An ordering concept for a restaurant group, with a Mobile Money checkout flow, a kitchen display and rider tracking.",
    stack: "Next.js, TypeScript",
    access: {
      links: [
        { label: "Prototype", href: "https://chicken-tonight.vercel.app" },
        { label: "Code", href: "https://github.com/centurycinemax6/chicken-tonight" },
      ],
    },
  },
];
