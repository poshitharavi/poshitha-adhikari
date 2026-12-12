// Projects: four sample projects, shown as cards on the home page (docs/sections.md, section 3), on
// the all projects page (/projects) and as one detail page each at /projects/<slug>.
// DRAFT: facts from each project's docs, mockups, repo and live site (2026-12-07). The owner
// curates the final list later.
// Screens live in public/work/ (cover) and public/work/<slug>/ (gallery), captured with headless
// Chrome from the owner's own mockups and live sites; other people's names are blurred.

import type { Tech } from "@/lib/tech";

export type ProjectStatus = "Live" | "In build" | "In design" | "Delivered";

/** One screen. Captured at 1.5 to 2×. Taller than wide means a phone screen. */
export type Shot = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  /** Short label under the screen on the detail page. */
  readonly caption: string;
  /** A cut out scene on black (illustrations): no frame, so it floats on the page, with a step number. */
  readonly bare?: boolean;
  /** In a sideways story row, show the picture this tall (svh) instead of 68: for low resolution
   *  pictures, which look soft when enlarged. */
  readonly displaySvh?: number;
  /** Labels pinned on the picture, at x and y as fractions of its size (left edge, vertical centre). */
  readonly notes?: readonly { readonly x: number; readonly y: number; readonly text: string }[];
};

/**
 * A project told on one page (ProjectStory): the facts, one large description, then its pictures.
 * In the description, words wrapped in *asterisks* are the special points, highlighted.
 */
export type Story = {
  /** The setting, shown as a tag above the name (an internship, a contract). */
  readonly context: string;
  readonly facts: readonly { readonly label: string; readonly value: string }[];
  /** Paragraphs: what the application is, the technologies, what the work gave. */
  readonly description: readonly string[];
  readonly shots: readonly Shot[];
  /** How the pictures are shown: down a dashed line (default), or in a row that slides sideways
   *  as the page scrolls down. */
  readonly layout?: "flow" | "sideways";
};

export type Project = {
  readonly slug: string;
  /** Full name: page title, screen readers, image context. */
  readonly name: string;
  /** Shorter display name for the card and the detail heading. */
  readonly title: string;
  /** One word for the kind of product, first in the card's tag line. */
  readonly category: string;
  readonly year: string;
  readonly status: ProjectStatus;
  /** First paragraph: what it is. Also the meta description. */
  readonly summary: string;
  /** Second paragraph: what is in it. */
  readonly story: string;
  readonly role: string;
  /** Shown with logos (lib/tech.ts names them). */
  readonly stack: readonly Tech[];
  /** Public link, when there is one. */
  readonly link?: { readonly href: string; readonly label: string };
  /** The card's picture. */
  readonly cover: Shot;
  /** The detail page's sideways gallery, in order. */
  readonly gallery: readonly Shot[];
  /** When present, the page tells the project as a story (ProjectStory) instead of the gallery. */
  readonly storyline?: Story;
};

const panchiCover: Shot = {
  src: "/work/panchikawaththa.jpg",
  width: 780,
  height: 1688,
  alt: "Panchikawaththa's feed on a phone, with posts of a computer part and an off road truck. Names are blurred.",
  caption: "The feed on a phone",
};

const inviteCover: Shot = {
  src: "/work/invitations.jpg",
  width: 2400,
  height: 1500,
  alt: "The Invitation Portal sign in screen beside a sample card reserved for one guest.",
  caption: "Sign in: Google only, no passwords",
};

const sedShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/sed/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

const sedCover = sedShot(
  "register",
  1460,
  974,
  "Illustration: a tailor in a small workshop registers the business online on a laptop, and the form is accepted.",
  "Register the business online",
);

const sedForm = sedShot(
  "form",
  1632,
  822,
  "Illustration: hands at a laptop filling in a registration form in three steps.",
  "Registration, step by step",
);

const sedMessages = sedShot(
  "messages",
  1080,
  802,
  "Illustration: the business owner reads a message on a phone in the shop while an SED officer replies from the office.",
  "Owners and officers in one conversation",
);

const sedOperations = sedShot(
  "operations",
  1218,
  912,
  "Illustration: an SED officer reviews a list of applications with their status, and one is stamped approved.",
  "Internal operations",
);

const sedStack: Shot = {
  ...sedShot(
    "stack",
    1542,
    832,
    "Illustration: a laptop with code beside four stacked layers: Bootstrap and jQuery screens, Laravel 5.2 and PHP, the Eloquent ORM, and MySQL.",
    "Under the hood",
  ),
  notes: [
    { x: 0.64, y: 0.13, text: "Bootstrap · jQuery" },
    { x: 0.64, y: 0.29, text: "Laravel 5.2 · PHP" },
    { x: 0.64, y: 0.41, text: "Eloquent ORM" },
    { x: 0.64, y: 0.53, text: "MySQL" },
  ],
};

const seylanShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/seylan/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

const seylanLogging = seylanShot(
  "logging",
  1528,
  832,
  "Illustration: a mail clerk in the mail room scans the barcode on an envelope, and the screen shows it logged.",
  "Logging mail in the mail room",
);

const seylanRoutes = seylanShot(
  "routes",
  1676,
  784,
  "Illustration: an envelope travels from the mail room to several bank buildings, each with a status: sent, on the way, received.",
  "Mail to departments and branches",
);

const seylanHandover = seylanShot(
  "handover",
  1136,
  872,
  "Illustration: a courier hands an envelope to a branch officer, who confirms it received on a laptop.",
  "Received at the other end",
);

const seylanVehicles = seylanShot(
  "vehicles",
  1324,
  848,
  "Illustration: a transport officer assigns a car to an employee's work trip on a planner of office hours, with the bank's van and cars beside the screen.",
  "Vehicles for work trips",
);

const seylanStack: Shot = {
  ...seylanShot(
    "stack",
    1034,
    704,
    "Illustration: a laptop with code beside three stacked layers: Bootstrap screens, CodeIgniter and PHP, and a MySQL database.",
    "Under the hood",
  ),
  notes: [
    { x: 0.92, y: 0.11, text: "Bootstrap" },
    { x: 0.92, y: 0.27, text: "CodeIgniter · PHP" },
    { x: 0.92, y: 0.5, text: "MySQL" },
  ],
};

const gbShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/gb-garments/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

const gbWarehouse = gbShot(
  "warehouse",
  1032,
  952,
  "Illustration: warehouse racks of folded high visibility jackets in yellow and orange, with cartons on a pallet and a stock card ticked.",
  "Safety wear in the warehouse",
);

const gbScanning = gbShot(
  "scanning",
  1180,
  960,
  "Illustration: a warehouse worker in a high visibility vest scans a carton of jackets with a rugged Android handheld, and the item shows as updated.",
  "Scanning on the warehouse floor",
);

const gbOffice = gbShot(
  "office",
  1132,
  824,
  "Illustration: an office worker at a desk works in a web dashboard of warehouse stock, with a folded high visibility jacket and a clipboard beside her.",
  "The office web application",
);

const gbTeam = gbShot(
  "team",
  1636,
  946,
  "Illustration: a project lead and two developers around a laptop in a factory office, with the sewing floor behind the window.",
  "A team of three, on site",
);

const gbStack: Shot = {
  ...gbShot(
    "stack",
    1752,
    826,
    "Illustration: a laptop with code and a rugged Android handheld scanner beside three stacked layers: JSP screens, Spring Boot and Java, and a MySQL database.",
    "Under the hood",
  ),
  notes: [
    { x: 0.95, y: 0.11, text: "JSP" },
    { x: 0.95, y: 0.37, text: "Spring Boot · Java" },
    { x: 0.95, y: 0.61, text: "MySQL" },
  ],
};

const yogoShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/yogo-corporate/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// UI designs the owner made with an AI tool to show the portal's screens (2026-12-09).
const yogoDashboard = yogoShot(
  "dashboard",
  1428,
  1100,
  "Portal design on a laptop: the company dashboard with rides this month, active employees, amount due, upcoming bookings, rides per week and recent trips.",
  "Dashboard",
);
const yogoBooking = yogoShot(
  "booking",
  1428,
  1100,
  "Portal design on a laptop: booking a taxi for an employee, with pickup and drop off, date and time, vehicle type and the route on a map of Colombo.",
  "Book a taxi",
);
const yogoProfile = yogoShot(
  "profile",
  1056,
  876,
  "Portal design on a laptop: the company profile with registration, address, billing contact and cost centres, and the employees allowed to book rides.",
  "Company profile",
);
const yogoBilling = yogoShot(
  "billing",
  1008,
  876,
  "Portal design on a laptop: billing and payments with the outstanding balance, a Pay now button, monthly invoices and payment history.",
  "Billing and payments",
);
const yogoTrips = yogoShot(
  "trips",
  1052,
  876,
  "Portal design on a laptop: trip history filtered by date, employee and cost centre, with fares, distances and drivers.",
  "Trip history",
);

const yogoAppShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/yogo-apps/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// App designs the owner made with an AI tool to show the apps' screens (2026-12-09).
const yogoAppRider = yogoAppShot(
  "rider",
  640,
  1092,
  "App design on a phone: the rider app's map of Colombo with nearby taxis, a Where to search, vehicle types with fares and a Book now button.",
  "Rider app: booking",
);
const yogoAppTrip = yogoAppShot(
  "trip",
  616,
  1092,
  "App design on a phone: the rider app during a trip, the route on the map and the driver's card with arrival time, call and cancel.",
  "Rider app: on the way",
);
const yogoAppDriver = yogoAppShot(
  "driver",
  624,
  1092,
  "App design on a phone: the driver app with an online switch, a new trip request with pickup, drop off, distance and fare, accept and decline, and today's earnings.",
  "Driver app: a new trip",
);
const yogoAppKiosk = yogoAppShot(
  "kiosk",
  740,
  1420,
  "App design on a standing kiosk: choose a destination, pick a vehicle type with its fare and book the taxi.",
  "Kiosk: book a taxi",
);
const yogoAppConfirmed = yogoAppShot(
  "confirmed",
  616,
  904,
  "App design: the booking confirmed, with the taxi number, a QR code and the estimated arrival.",
  "Booking confirmed",
);
const yogoAppStack = yogoAppShot(
  "stack",
  1920,
  840,
  "Illustration: the rider, trip and driver screens on three phones beside three stacked layers: Android and Java, Spring Boot and MySQL.",
  "Under the hood",
);

const huaweiShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/yogo-huawei/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// Illustrations the owner made with an AI tool (2026-12-09).
const huaweiServices = huaweiShot(
  "services",
  2036,
  908,
  "Illustration: two phones with the same YOGO app, and the app's services (maps, location, notifications, sign in) moving along an arrow from one phone to the other.",
  "Moving the app's services over",
);
const huaweiRemote = huaweiShot(
  "remote",
  2260,
  904,
  "Illustration: a developer on a video call with a remote developer, code beside him on the screen, two phones being tested with the YOGO app and a map linking India and Sri Lanka.",
  "With a remote developer in India",
);

const clShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/cl-express/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// UI designs the owner made with an AI tool to show the apps' screens (2026-12-09).
const clDashboard = clShot(
  "dashboard",
  1852,
  952,
  "Web app design on a laptop: the dashboard with today's deliveries, delivered, in transit and pending, riders moving on a map of Colombo, and the active deliveries with their status.",
  "Live tracking dashboard",
);
const clTracking = clShot(
  "tracking",
  1484,
  952,
  "Web app design on a laptop: tracking a parcel by its ID, its steps from order placed to delivered, and the rider's live location on a map.",
  "Parcel tracking",
);
const clMobile = clShot(
  "mobile",
  890,
  918,
  "Mobile app design on a phone: the rider's live location and route on a map, the parcel and recipient, and Call and Mark delivered buttons.",
  "Mobile app",
);
const clSms = clShot(
  "sms",
  1010,
  918,
  "Design on a phone: SMS updates for a parcel, picked up, out for delivery with a tracking link, and delivered, beside a labelled parcel.",
  "SMS updates",
);
const clStack = clShot(
  "stack",
  1416,
  918,
  "Illustration: a laptop with code and a phone with the app beside stacked layers for the screens, the server and the database, under a cloud.",
  "Under the hood",
);

const nozulShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/nozul/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// App Store style screenshots the owner made with an AI tool from the app's own screens (2026-12-09).
const nozulHome = nozulShot("home", 836, 1372, "App Store style screenshot: the home screen with a search, featured restaurants and nightlife.", "Find your table");
const nozulRestaurant = nozulShot("restaurant", 836, 1372, "App Store style screenshot: a restaurant with its features, its menu, and Reserve a Table and In-App Table Ordering buttons.", "Reserve a table");
const nozulEvents = nozulShot("events", 836, 1256, "App Store style screenshot: the event list by category, weddings and corporate nights, with Book an Event buttons.", "Book an event");
const nozulEvent = nozulShot("event", 836, 1256, "App Store style screenshot: an event's date, venue on a map, packages with prices and the number of guests.", "Event details");
const nozulPayment = nozulShot("payment", 836, 1040, "App Store style screenshot: saved payment cards and a form to add a new card.", "Payment methods");
const nozulProfile = nozulShot("profile", 836, 1040, "App Store style screenshot: the profile with Edit profile and a menu of profile, payment methods, about us and contact us.", "Profile");

const tslShot = (name: string, alt: string, caption: string): Shot => ({
  src: `/work/third-space-learning/${name}.jpg`,
  width: 2400,
  height: 1500,
  alt,
  caption,
});

// Captured from the live Maths Hub site (mathshub.thirdspacelearning.com) on 2026-12-09.
const tslHome = tslShot("home", "Maths Hub home page: today's daily maths challenge, primary resources and videos, the latest resources and the search bar.", "Maths Hub home");
const tslSearch = tslShot("search", "Maths Hub search results for fractions, with a Free to me switch and resource cards by year group.", "Search results");
const tslExplore = tslShot("explore", "The explore page: links to every set of primary maths resources, by key stage and by topic and year.", "Explore page");
const tslResources = tslShot("resources", "All primary maths resources, with categories and filters by year group, topic, category and collection.", "Primary resources");

const tutorShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/tutor-portal/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// Portal designs the owner made with an AI tool, with made up names and figures (2026-12-09).
const tutorCandidates = tutorShot(
  "candidates",
  1556,
  980,
  "Portal design on a laptop: tutor candidates with country, level, maths test score and status, and a candidate's profile with a Schedule interview button.",
  "HR: tutor candidates",
);
const tutorAssessment = tutorShot(
  "assessment",
  1512,
  980,
  "Portal design on a laptop: online maths assessment results, assigned and returned automatically, with scores and pass or fail.",
  "HR: online maths assessment",
);
const tutorAvailability = tutorShot(
  "availability",
  1472,
  1032,
  "Portal design on a laptop: a tutor's weekly availability with booked slots and time off, their journey steps and a Request time off button.",
  "Tutors: availability and journey",
);
const tutorInvoices = tutorShot(
  "invoices",
  1624,
  1032,
  "Portal design on a laptop: tutor invoices for a month with sessions, pay tier, base pay and incentives, and one tutor's invoice presented with a total, Download PDF and Approve.",
  "Finance: invoices",
);

const kiddozShot = (name: string, alt: string, caption: string): Shot => ({
  src: `/work/kiddoz/${name}.jpg`,
  width: 1904,
  height: 950,
  alt,
  caption,
});

// Screenshots of the live site kiddoz.lk taken by the owner (2026-12-09).
const kiddozDeals = kiddozShot("deals", "Kiddoz home page: the category menu and the weekly deals with discounts, official store badges and Add to cart buttons.", "Weekly deals");
const kiddozCategory = kiddozShot("category", "A Kiddoz category page, pretend toys, with a price filter, sorting, discounted products from a vendor's store and Add to cart buttons.", "A category");
const kiddozAccount = kiddozShot("account", "The Kiddoz sign up page, with personal and sign in details, above the store's promises: cash on delivery, island wide delivery and secure payments.", "Customer sign up");

const yardonShot = (name: string, alt: string, caption: string): Shot => ({
  src: `/work/yardon/${name}.jpg`,
  width: 2400,
  height: 1500,
  alt,
  caption,
});

// Captured from the client site's code run locally (2026-12-09): the live site was down, and
// pages that need the API could not load, so only these two render.
const yardonSignIn = yardonShot("sign-in", "Yardon sign in page: Continue with Google, or email and password, under the navy header with My Account and New Ad.", "Sign in");
const yardonSignUp = yardonShot("sign-up", "Yardon sign up page: Continue with Google, or email, password and name.", "Sign up");

// Designs of the screens that need the API, made by the owner with an AI tool (2026-12-09).
const yardonDesign = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/yardon/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});
const yardonHome = yardonDesign("home", 1320, 1338, "Design of the Yardon home page: a search with a UK location picker, categories with ad counts and the latest ads.", "Home");
const yardonAds = yardonDesign("ads", 1275, 1335, "Design of the ad listing: filters by category, county, town and price, and ad cards with photo, price, town and date.", "Ads with filters");
const yardonDetails = yardonDesign("details", 1284, 1335, "Design of an ad's page: photo gallery, price, description, item details, location and the seller with Call and Message.", "Ad details");
const yardonPost = yardonDesign("post", 1917, 879, "Design of posting a new ad in four steps, category, details, photos and location, on the category step.", "Post a new ad");
const yardonMyAds = yardonDesign("myads", 1968, 879, "Design of My ads in My Account: the user's ads with active or expired status, expiry dates, Edit and Delete.", "My ads");

const moShot = (name: string, alt: string, caption: string): Shot => ({
  src: `/work/mo/${name}.jpg`,
  width: 783,
  height: 1392,
  alt,
  caption,
  bare: true,
});

// The MO Marketplace app's own App Store screenshots (downloaded with the owner's go ahead,
// 2026-12-11). The app runs on the back end the owner built.
const moSell = moShot("sell", "App Store screenshot: sell your new and pre-loved items, over the app's home with categories and a Sell now button.", "Sell new and pre-loved items");
const moUpload = moShot("upload", "App Store screenshot: the Add product form with photos, name, description, brand and price.", "List an item in minutes");
const moCategories = moShot("categories", "App Store screenshot: browsing the top categories, fashion, toys, healthcare, accessories and furniture.", "Browse categories");
const moNegotiate = moShot("negotiate", "App Store screenshot: making an offer below the original price with one tap.", "Negotiate the price");
const moPay = moShot("pay", "App Store screenshot: the order summary with item price, distance and delivery charges, paid online.", "Shop and pay online");
const moChat = moShot("chat", "App Store screenshot: the inbox, chatting with sellers.", "Chat with the seller");
const moDelivery = moShot("delivery", "App Store screenshot: MO Delivery tracking an order from placed to handed over and on the way.", "MO Delivery tracking");
const moCommunity = moShot("community", "App Store screenshot: followers and following in the MO community, sharing listings on social media.", "Follow and share");

const awShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/ai-agent-workflow-studio/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});

// A dashboard design the owner made with an AI tool (2026-12-11), shown whole, then its panels.
const awOverview = awShot("overview", 1496, 970, "Design of the platform on a laptop: workflows, a workflow diagram, cases, a case's details and run history.", "The studio");
const awWorkflows = awShot("workflows", 1596, 1170, "Design detail: workflow cards such as invoice approval and claim review, with their status, agents, View workflow and Preview.", "Workflows");
const awDiagram = awShot("diagram", 1644, 1164, "Design detail: a workflow drawn as a state diagram, received, AI review, human check, then approved or rejected, with the selected step described.", "Workflow state diagram");
const awCases = awShot("cases", 1578, 951, "Design detail: the cases list with filters by workflow, status, date and agent, each case's current step and status.", "Cases");
const awDetails = awShot("details", 1137, 951, "Design detail: a case's progress through its steps, its information and its activity timeline.", "Case details");
const awRuns = awShot("runs", 975, 951, "Design detail: a case's run history with start and end times, duration and outcome.", "Run history");

const PANCHI_SHOTS: readonly Shot[] = [
  panchiCover,
  {
    src: "/work/panchikawaththa/feed.jpg",
    width: 2400,
    height: 1500,
    alt: "The feed on a desktop, with For you and Marketplace tabs. Names are blurred.",
    caption: "The feed on a desktop",
  },
  {
    src: "/work/panchikawaththa/groups.jpg",
    width: 2400,
    height: 1500,
    alt: "The groups page, with a search and a car enthusiasts group to join.",
    caption: "Groups",
  },
  {
    src: "/work/panchikawaththa/about.jpg",
    width: 2400,
    height: 1500,
    alt: "The about page: the mission and what you can do, from posts to the vehicle marketplace.",
    caption: "What it is for",
  },
];

// Screens from Panchikawaththa's own design files (`~/Poshitha/panchichikawaththaLK/design`, the
// light theme), rendered in headless Chrome at 2x (owner, 2026-12-12). They replace the earlier AI
// collage designs (`designs/v2-*`, still used by Skills). Made up people and sample photos.
const panchiScreen = (name: string, alt: string, caption: string, phone = false): Shot => ({
  src: `/work/panchikawaththa/screens/${name}.jpg`,
  width: phone ? 780 : 2400,
  height: phone ? 1688 : 1500,
  alt,
  caption,
});
const PANCHI_DESIGNS: readonly Shot[] = [
  panchiScreen("home", "The home page: trending hashtags, posts of the week such as the blue train on Nine Arch Bridge, who to follow and trending hashtags.", "Home"),
  panchiScreen("explore", "Explore: a search, hashtag tiles with photos and popular creators to follow.", "Explore"),
  panchiScreen("marketplace", "The vehicle marketplace: featured listings, a search by title, make or model, filters by town and type, and prices in rupees.", "Marketplace"),
  panchiScreen("groupdetail", "A group, Sri Lanka Travel: cover photo, members, a box to post to the group and its posts.", "A group"),
  panchiScreen("messages", "Messages: conversations on the left and a chat with a seller about a car on the right.", "Messages"),
  panchiScreen("profileown", "Your own profile: cover photo, posts, followers and following, and your vehicle listings beside it.", "Your profile"),
  panchiScreen("homephone", "The home page on a phone: hashtags, the trending post, For you, Following and Market tabs, and the bottom bar with a create button.", "Home on a phone", true),
  panchiScreen("chatphone", "A conversation on a phone about seeing a car this weekend.", "A chat on a phone", true),
];

const SARANGA_SHOTS: readonly Shot[] = [
  {
    src: "/work/saranga/home.jpg",
    width: 1500,
    height: 784,
    alt: "The home page of Saranga Nanayakkara's site: prints of his photos scattered across a wooden table with frangipani flowers, and Pick a print, or scroll.",
    caption: "The home, a table of prints",
  },
  {
    src: "/work/saranga/album.jpg",
    width: 2400,
    height: 1500,
    alt: "The Last light album: a fashion shoot on the shore at sunset, with a book a fashion shoot button.",
    caption: "An album: Last light",
  },
  {
    src: "/work/saranga/booking.jpg",
    width: 2400,
    height: 1500,
    alt: "The booking form: name, email, phone, what the shoot is, the date and the scene.",
    caption: "Booking a shoot",
  },
];

// Two screen designs the owner made with an AI tool (2026-12-11).
const marketDesign = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/market-data/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});
const MARKET_SHOTS: readonly Shot[] = [
  marketDesign("latest", 1516, 940, "Design on a laptop: the latest market data by symbol, with its source, bid, ask, mid, last price, volatility, version and time, and a Push market data button.", "Latest market data"),
  marketDesign("consolidated", 1508, 940, "Design on a laptop: consolidated prices for EURUSD, AAPL, XAU and US10Y, with bid, mid and ask, the sources behind each, accrued interest and a theoretical price.", "Consolidated market data"),
];

// Screen designs the owner made with an AI tool, with a generic "Public Media" name and made up
// donors (2026-12-11). Cut from one image, so shown at a modest size to stay sharp.
const donationShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/crypto-donations/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
  displaySvh: 56,
});
const DONATION_SHOTS: readonly Shot[] = [
  donationShot("welcome", 1590, 1281, "Design of the welcome page: support independent public media, a story video, and sign up with email, Google or Apple.", "Welcome and sign up"),
  donationShot("amount", 1593, 1278, "Design of the first step: choose a donation amount or a custom one, one time or monthly.", "Choose an amount"),
  donationShot("method", 1590, 1278, "Design of the second step: pay with USDC from a wallet, or by bank transfer (ACH).", "Choose how to pay"),
  donationShot("payment", 1590, 1056, "Design of paying in USDC: the donation summary, the wallet's USDC balance, approve then send, and the transaction being confirmed.", "Approve and send USDC"),
  donationShot("thanks", 1593, 1059, "Design of the thank you step with the donation certificate and a Download certificate button.", "Thank you and certificate"),
  donationShot("history", 1593, 1056, "Design of My donations: past donations with amount, method, status and certificate, and the donor's profile and total.", "My donations"),
];

// Screen designs the owner made with an AI tool, Canton Coin and Canton tokens only (2026-12-11).
// Cut from one image, so shown at a modest size to stay sharp.
const cantonShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/canton-wallet/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
  displaySvh: 56,
});
const CANTON_SHOTS: readonly Shot[] = [
  cantonShot("keys", 1437, 1251, "Design: generating a key pair in the browser, the first of three steps, then create topology and allocate party.", "Keys in the browser"),
  cantonShot("party", 1404, 1251, "Design: the party allocated on the Canton Network, with its party ID and validator node.", "Party allocated"),
  cantonShot("portfolio", 1470, 1251, "Design: the portfolio with the total and spendable balance in Canton Coin and the holdings of Canton tokens.", "Portfolio"),
  cantonShot("send", 1305, 1206, "Design: sending Canton Coin to a party that has pre-approved transfers.", "Send with pre-approval"),
  cantonShot("requests", 1554, 1200, "Design: incoming pending transfer requests with Accept and Reject.", "Pending requests"),
  cantonShot("history", 1470, 1200, "Design: the transaction history from the ledger, with type, counterparty, amount, status and update ID.", "History"),
];

// Screen designs the owner made with an AI tool, with made up opportunities (2026-12-11).
// Cut from one image, so shown at a modest size to stay sharp.
const innovoShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/innovo-markets/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
  displaySvh: 56,
});
const INNOVO_SHOTS: readonly Shot[] = [
  innovoShot("signup", 1461, 1272, "Design: creating an account, and the email to verify it.", "Sign up and verify"),
  innovoShot("welcome", 1449, 1269, "Design: the welcome page with three steps, verify your email, complete KYC and accept the terms.", "Welcome"),
  innovoShot("kyc", 1467, 1269, "Design: KYC verification with personal, employment and financial details.", "KYC"),
  innovoShot("terms", 1461, 1254, "Design: the terms of service to read and accept.", "Terms agreement"),
  innovoShot("explore", 1449, 1254, "Design: exploring investment opportunities by sector and country, with targets and amounts raised.", "Explore opportunities"),
  innovoShot("fund", 1464, 1254, "Design: funding an opportunity from the USDC balance or by bank transfer through an on-ramp, with a pending transfer.", "Fund in USDC"),
];

// Screen designs the owner made with an AI tool, with made up bonds and people (2026-12-11).
// Cut from one image, so shown at a modest size to stay sharp.
const tokenShot = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/assets-tokenization/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
  displaySvh: 56,
});
const TOKEN_SHOTS: readonly Shot[] = [
  tokenShot("tokenize", 1455, 1350, "Design of the admin portal: a bond's details, tokenizing it with a symbol, name and decimals, and its status from draft to tokenized.", "Admin: tokenize an asset"),
  tokenShot("market", 1458, 1350, "Design of the admin portal: adding a market price for an asset and its price history.", "Admin: market data"),
  tokenShot("audit", 1458, 1350, "Design of the admin portal: the audit trail with filters, and one entry's changed fields in a side panel.", "Admin: audit trail"),
  tokenShot("subscriptions", 1461, 1101, "Design of the client portal: an investor's subscriptions, and one subscription's outcome with amount applied, units received and amount debited.", "Client: subscriptions"),
  tokenShot("portfolio", 1458, 1101, "Design of the client portal: the portfolio's value, its mix, and holdings with accrued interest.", "Client: portfolio"),
  tokenShot("earnings", 1458, 1101, "Design of the client portal: upcoming coupon payments and withdrawals with their payout IDs.", "Client: earnings and withdrawals"),
];

// Designs the owner made with an AI tool in the mockup's look (2026-12-11), before the mockup's
// own screens.
const inviteDesign = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/invitations/designs/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});
const INVITE_SHOTS: readonly Shot[] = [
  inviteDesign("themes", 818, 1058, "Design: start with a theme, with drafts to pick up and finished themes such as watercolour florals, a gold Poruwa wedding, a monogram, a beach sunset and tropical leaves.", "Start with a theme"),
  inviteDesign("editor", 820, 668, "Design: the card editor, with the couple's names open on the left and a live preview of the card on the right.", "Edit the card"),
  inviteDesign("guests", 819, 676, "Design: the guest list with mobile numbers from several countries, where each guest unlocks their own card.", "The guest list"),
  inviteDesign("publish", 820, 583, "Design: publishing to the invitation's own address with an expiry date, and how the link looks when shared on WhatsApp.", "Publish"),
  inviteDesign("unlock", 370, 698, "Design on a phone: the guest enters their mobile number to unlock the invitation.", "A guest unlocks it"),
  inviteDesign("card", 370, 698, "Design on a phone: the invitation addressed to the guest by name, with the venue on a map and an RSVP button.", "Their own card"),
];

// Designs the owner made with an AI tool in the app's own blue (2026-12-11).
const flexDesign = (name: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `/work/flexpos-designs/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  bare: true,
});
const FLEX_SHOTS: readonly Shot[] = [
  flexDesign("till", 1264, 912, "Design of the till on a tablet: product tiles by category, the cart with a discount, a Charge button, and a note that it is offline and will sync.", "The till, working offline"),
  flexDesign("payment", 874, 918, "Design of paying on a tablet: the total split between cash and card, a keypad and the change to give.", "Split payment"),
  flexDesign("receipt", 836, 880, "Design of a printed receipt in Sinhala beside a receipt printer.", "A receipt in Sinhala"),
  flexDesign("grn", 1316, 926, "Design of the back office: a goods received note typed in like a spreadsheet, one new item held until it is received.", "Goods received, like a spreadsheet"),
  flexDesign("zreport", 440, 920, "Design on a phone: the end of shift Z report with sales by payment method and cash expected against counted.", "Closing a shift"),
  flexDesign("dashboard", 1202, 934, "Design of the owner's dashboard: today's sales in Colombo, Kandy and Galle, sales by hour, top products and tills online.", "All stores today"),
];

export const work = {
  script: "Selected",
  eyebrow: "Selected projects",
  heading: "Projects",
  intro: "Recent work and products that are live today: web apps, a mobile app and platforms in build.",

  projects: [
    {
      slug: "assets-tokenization",
      name: "Assets tokenization platform",
      title: "Assets tokenization platform",
      category: "Tokenization",
      year: "2026",
      status: "In build",
      summary:
        "A platform that turns assets such as bonds into tokens, with an admin portal for the issuer and a client portal for investors.",
      story: "Both portals at ZeroBeta, from September 2026, with a little work on the client API.",
      role: "Front end developer",
      stack: ["Next.js", "TypeScript", "Turborepo", "MUI", "Zod", "Spring Boot"],
      cover: TOKEN_SHOTS[0],
      gallery: TOKEN_SHOTS,
      // DRAFT: from the owner's commits in ~/ZeroBeta/Omnistack/Bond Tokenizing (Bond Frontend: 304 commits,
      // September 2 to December 3, 2026; client API and schemas: a few) and their work log.
      storyline: {
        context: "ZeroBeta",
        facts: [
          { label: "Role", value: "Front end developer" },
          { label: "Company", value: "ZeroBeta" },
          { label: "Users", value: "Issuers and investors" },
          { label: "Parts", value: "Admin and client portals" },
          { label: "When", value: "2026, ongoing" },
          { label: "Team", value: "Engineering team" },
        ],
        description: [
          "The assets tokenization platform turns real world assets such as bonds into tokens on a blockchain, so they can be issued, subscribed to, held and paid out digitally. It has two portals: an admin portal where the issuer tokenizes assets, runs issuance and cash operations, keeps market prices and reviews the audit trail, and a client portal where investors subscribe to new issues, see the outcome of each subscription, follow their portfolio with accrued interest, track their coupon earnings and withdraw cash. I build both portals at ZeroBeta in *Next.js* and *TypeScript*, in a *Turborepo* monorepo with *MUI*, *TanStack Query* and forms checked with *Zod*, and work on the *Spring Boot* client API behind them.",
        ],
        shots: TOKEN_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "pos-application",
      name: "POS Application",
      title: "POS Application",
      category: "Retail",
      year: "2026",
      status: "In build",
      summary:
        "Point of sale and back office for a business with up to fifty stores. It keeps selling with no internet, in English, Sinhala and Tamil down to the printed receipt.",
      story:
        "The till works on a desktop, a tablet or a phone. The back office covers products, stock received from suppliers, stores, staff roles and the Z report that closes every shift.",
      role: "Sole engineer: spec, design and build",
      stack: ["React", "NestJS", "PostgreSQL", "Drizzle", "PWA", "Turborepo"],
      cover: FLEX_SHOTS[0],
      gallery: FLEX_SHOTS,
      // DRAFT: from the owner's own build in ~/Poshitha/POS Application (405 commits, August to
      // December 2026: api, portal and terminal apps in a Turborepo).
      storyline: {
        context: "Side project",
        facts: [
          { label: "Role", value: "Sole engineer: spec, design and build" },
          { label: "Kind", value: "Own product" },
          { label: "Team", value: "Solo" },
          { label: "Stores", value: "Up to fifty" },
          { label: "Languages", value: "English, Sinhala, Tamil" },
          { label: "Status", value: "In build" },
        ],
        description: [
          "The POS Application is a point of sale and back office for a business with up to fifty stores, built to keep selling with no internet, in English, Sinhala and Tamil down to the printed receipt. The till is an *offline first* app that works on a desktop, a tablet or a phone, and the back office covers products and their variants, stock received from suppliers on goods received notes typed in like a spreadsheet, stores, staff roles and the Z report that closes every shift. I am building it alone, from the spec to the code: a *Turborepo* monorepo with the till and the back office in *React*, and a *NestJS* API with *Drizzle* and *PostgreSQL*.",
        ],
        shots: FLEX_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "mo",
      name: "MO Marketplace",
      title: "MO Marketplace",
      category: "Marketplace",
      year: "2024",
      status: "Live",
      summary:
        "The back end of MO Marketplace, a Sri Lankan app to buy and sell new and pre-loved items, with offers, chat, delivery and payments.",
      story: "Freelance, with another developer: the back end in NestJS from January to June 2024, behind the app released in April 2024.",
      role: "Back end developer",
      stack: ["NestJS", "Prisma", "PostgreSQL", "Firebase", "AWS S3"],
      link: { href: "https://apps.apple.com/lk/app/mo-marketplace/id6479510350", label: "MO Marketplace on the App Store" },
      cover: moSell,
      gallery: [moSell, moUpload, moCategories, moNegotiate, moPay, moChat, moDelivery, moCommunity],
      // DRAFT: from the owner's commits in ~/Sachith/MO/mo-be (January to June 2024) and the app's
      // App Store listing. Owner to review.
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Back end developer" },
          { label: "Kind", value: "Freelance" },
          { label: "Team", value: "With another developer" },
          { label: "Market", value: "Sri Lanka" },
          { label: "When", value: "2024" },
          { label: "Status", value: "Live on iOS and Android" },
        ],
        description: [
          "MO Marketplace is a Sri Lankan app where people buy and sell new and pre-loved items: they list an item, negotiate the price with an offer, chat with the seller, follow friends, and pay online with MO Delivery or meet up. I built a large part of its back end in *NestJS* with *Prisma* and *PostgreSQL*: sign up with email and mobile verification, products with images on *AWS S3*, categories and filters, offers, favourites, followers, reviews and reports, the cart, orders and delivery addresses, delivery partners with zones and rates, payments, refunds, finance and sales reports, subscription packages, in-app chat, and push notifications through *Firebase*.",
        ],
        shots: [moSell, moUpload, moCategories, moNegotiate, moPay, moChat, moDelivery, moCommunity],
        layout: "sideways",
      },
    },
    {
      slug: "third-space-learning",
      name: "Third Space Learning, Maths Hub",
      title: "Third Space Learning",
      category: "Edtech",
      year: "2024",
      status: "Live",
      summary:
        "Maths Hub, Third Space Learning's library of primary maths resources for teachers: search, explore pages, sitemaps and monitoring, built with the UK team.",
      story: "Front end work in Next.js and React with Third Space Learning's UK team, in agile sprints.",
      role: "Front end developer",
      stack: ["Next.js", "React", "TypeScript", "Redux", "Storyblok", "Datadog"],
      link: { href: "https://mathshub.thirdspacelearning.com", label: "Visit Maths Hub" },
      cover: tslHome,
      gallery: [tslHome, tslSearch, tslExplore, tslResources],
      // DRAFT: from the owner's account (2026-12-09) and their commits in the Maths Hub app of
      // ~/TSG/Mathshub/tsl-frontend (August 2024 to February 2025). Owner to confirm the dates.
      storyline: {
        context: "Third Space Learning",
        facts: [
          { label: "Role", value: "Front end developer" },
          { label: "Company", value: "Third Space Learning" },
          { label: "Product", value: "Maths Hub, primary maths resources" },
          { label: "Team", value: "With the UK team" },
          { label: "Method", value: "Agile sprints" },
          { label: "When", value: "2024 to 2025" },
        ],
        description: [
          "Third Space Learning gives primary schools one to one online maths tutoring, and Maths Hub is its library of primary maths resources for teachers: worksheets, lessons, daily challenges and videos. I worked on it with Third Space Learning's UK team in agile sprints, in a *Next.js* and *React* app written in *TypeScript*, with its content in the *Storyblok* CMS. I built the site search, from the search bar to the results held in *Redux*, the explore pages that link off to every set of resources, the XML sitemaps and redirects for search engines, and the *Datadog* monitoring.",
        ],
        shots: [tslHome, tslSearch, tslExplore, tslResources],
        layout: "sideways",
      },
    },
    {
      slug: "innovo-markets",
      name: "Innovo Markets",
      title: "Innovo Markets",
      category: "Climate",
      year: "2025",
      status: "Delivered",
      summary:
        "A marketplace to buy and sell carbon certificates on the Ethereum blockchain, where each certificate is minted, transferred and burned through smart contracts.",
      story: "At ZeroBeta, on the platform's web app and API, with its smart contracts in Solidity.",
      role: "Full stack developer",
      stack: ["Ethereum", "Solidity", "Hardhat", "OpenZeppelin", "Ethers", "Next.js", "NestJS", "Prisma"],
      link: { href: "https://www.innovomarkets.com", label: "Visit Innovo Markets" },
      cover: INNOVO_SHOTS[4],
      gallery: INNOVO_SHOTS,
      // DRAFT: from the owner's commits in ~/ZeroBeta/Projects/parity access platform (frontend: all 66
      // commits, June and July 2025; backend: 59 of 165, June to October 2025), repositories of the
      // innovo-markets-platform organisation. Description from the owner (2026-12-11): a carbon
      // certificate marketplace on Ethereum; smart contract tools from the platform's Hardhat project.
      storyline: {
        context: "ZeroBeta",
        facts: [
          { label: "Role", value: "Full stack developer" },
          { label: "Company", value: "ZeroBeta" },
          { label: "Client", value: "Innovo Markets" },
          { label: "Market", value: "Carbon certificates" },
          { label: "When", value: "2025" },
          { label: "Chain", value: "Ethereum" },
        ],
        description: [
          "Innovo Markets is a marketplace where carbon certificates are bought and sold on the *Ethereum* blockchain. Each certificate is defined in a smart contract, and its whole life runs on chain: it is *minted* when it is issued, *transferred* from seller to buyer when it is sold, and *burned* when it is retired. The smart contracts are written in *Solidity* with *Hardhat* and *OpenZeppelin*, and the platform reaches them through *Ethers*. I worked on it at ZeroBeta, on the web app in Next.js and the API in NestJS with Prisma.",
        ],
        shots: INNOVO_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "kiddoz",
      name: "Kiddoz",
      title: "Kiddoz",
      category: "E-commerce",
      year: "2024",
      status: "Live",
      summary:
        "The back end of Kiddoz, an online store in Sri Lanka for baby and kids products, and parts of its admin panel.",
      story: "Freelance, with another developer: most of the storefront back end in NestJS, and parts of the Next.js admin panel.",
      role: "Back end developer, some admin panel",
      stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "MUI"],
      link: { href: "https://kiddoz.lk", label: "Visit Kiddoz" },
      cover: kiddozDeals,
      gallery: [kiddozDeals, kiddozCategory, kiddozAccount],
      // DRAFT: from the owner's commits in ~/Sachith/Kiddoz (storefront back end and admin panel,
      // May and June 2024). Owner to review.
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Back end developer, some admin panel" },
          { label: "Kind", value: "Freelance" },
          { label: "Team", value: "With another developer" },
          { label: "Store", value: "Baby and kids products" },
          { label: "When", value: "2024" },
          { label: "Status", value: "Live at kiddoz.lk" },
        ],
        description: [
          "Kiddoz is an online store in Sri Lanka for baby and kids products, from feeding and bath time to grooming. I built most of the new storefront's back end in *NestJS* with *Prisma* and *PostgreSQL*: products with bulk upload and images, categories, brands and vendors, the cart and its costs, checkout with guest checkout and OTP sign in, orders and invoices, discounts and weekly deals, reviews and wishlists, product search through *Wizzy* and emails through *SendGrid*. On the *Next.js* admin panel I built the bulk upload, banners, weekly deals, and customer, vendor and admin management.",
        ],
        shots: [kiddozDeals, kiddozCategory, kiddozAccount],
        layout: "sideways",
      },
    },
    {
      slug: "saranga",
      name: "Saranga Nanayakkara Photography",
      title: "Saranga Nanayakkara",
      category: "Photography",
      year: "2026",
      status: "Live",
      summary:
        "A commercial photographer's portfolio told as a 3D scroll story, with albums and booking. Client logins and an admin portal come next.",
      story:
        "Every shoot gets its own album page, from fashion and lifestyle to portraits and newborns, and the booking form asks what, when and where in one short step.",
      role: "Freelance: design and build",
      stack: ["Next.js", "React Three Fiber", "Three.js", "GSAP", "Vercel"],
      link: { href: "https://www.sarangananayakkara.com", label: "Visit site" },
      cover: SARANGA_SHOTS[0],
      gallery: SARANGA_SHOTS,
      // DRAFT: from the owner's own build (~/Poshitha/Saranga Nanayakara Photography, October and
      // November 2026). Home captured from the live site in the owner's Chrome (2026-12-11).
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Design and build" },
          { label: "Kind", value: "Freelance" },
          { label: "Client", value: "Commercial photographer" },
          { label: "Team", value: "Solo" },
          { label: "When", value: "2026" },
          { label: "Status", value: "Live" },
        ],
        description: [
          "Saranga Nanayakkara is a commercial photographer working in Italy and Sri Lanka, and his site is told as a 3D scroll story. It opens on prints scattered across a wooden table under frangipani flowers: pick a print up, or scroll, and the photos go into a camera that flicks through them before you meet the photographer. Every shoot has its own album, the roll pulled across a light table, and a Book a shoot button anywhere on the site opens the booking form. I designed and built it alone in *Next.js* with *React Three Fiber* and *Three.js*, animated with *GSAP* and smooth scrolling, and made every page readable for search engines.",
        ],
        shots: SARANGA_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "panchikawaththa",
      name: "Panchikawaththa",
      title: "Panchikawaththa",
      category: "Community",
      year: "2026",
      status: "Live",
      summary: "Sri Lanka's social platform: post anything, join groups, message people, buy and sell.",
      story:
        "Posts and discussions, groups for every interest, a vehicle marketplace and trending hashtags to explore, in light and dark themes on any screen.",
      role: "Sole engineer",
      stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "AWS S3"],
      link: { href: "https://pnchikawatta.com", label: "Visit site" },
      cover: PANCHI_DESIGNS[0],
      gallery: PANCHI_SHOTS,
      // DRAFT: from the owner's own build (frontend and backend in ~/Poshitha/panchichikawaththaLK,
      // March to November 2026). Pictures: the owner's designs of the screens, the home feed as cover.
      storyline: {
        context: "Side project",
        facts: [
          { label: "Role", value: "Sole engineer" },
          { label: "Kind", value: "Own product" },
          { label: "Market", value: "Sri Lanka" },
          { label: "Parts", value: "Web app and API" },
          { label: "When", value: "2026" },
          { label: "Status", value: "Live" },
        ],
        description: [
          "Panchikawaththa is a social platform for Sri Lanka: people post anything, comment and bookmark, join groups for every interest, message each other, buy and sell vehicles in the marketplace, and follow trending hashtags on the explore page, in light and dark themes on any screen. I built it alone, from the design system to the live site: the web app in *Next.js* with server rendering and meta data for every post, a sitemap and ads, and the API in *NestJS* with *Prisma* and *PostgreSQL*, storing photos on *AWS S3*.",
        ],
        shots: PANCHI_DESIGNS,
        layout: "sideways",
      },
    },
  ] satisfies readonly Project[],

  all: { label: "See all projects", href: "/projects" },

  /**
   * Company projects told as a story, one page each, not shown on the home page. DRAFT: from the
   * owner's own account (2026-12-08). Pictures are illustrations still to be made.
   */
  archive: [
    {
      slug: "invitation-portal",
      name: "Event Invitation Portal",
      title: "Invitation Portal",
      category: "Weddings",
      year: "2026",
      status: "In design",
      summary:
        "Wedding invitations where every guest unlocks a card addressed to them with their phone number, built for 5,000 guests opening it within an hour.",
      story:
        "Hosts sign in with Google in English, Sinhala or Tamil, pick a theme, fill in the card, add the guest list and publish. Four steps, each shown as done or still to do.",
      role: "Architecture and product design",
      stack: ["Next.js", "NestJS", "MongoDB", "Redis"],
      cover: inviteCover,
      gallery: INVITE_SHOTS,
      // DRAFT: from the owner's design in ~/Poshitha/Invitation Card Portal (architecture and design
      // document v3.0 and the interactive mockup, August 2026). Pictures: screens of that mockup.
      storyline: {
        context: "Side project",
        facts: [
          { label: "Role", value: "Architecture and product design" },
          { label: "Kind", value: "Own product" },
          { label: "Team", value: "Solo" },
          { label: "Languages", value: "English, Sinhala, Tamil" },
          { label: "When", value: "2026" },
          { label: "Status", value: "In design" },
        ],
        description: [
          "The Event Invitation Portal lets anyone make a personal digital invitation for their event, starting with weddings. The host signs in with Google, in English, Sinhala or Tamil, picks a theme, fills in the card, uploads the guest list with mobile numbers and publishes it. Each guest unlocks a card addressed to them by entering their own mobile number, from any country, and one card shared in a group chat can personalise for up to seven numbers. I designed it alone: the architecture, with *Next.js* as the only public tier in front of a *NestJS* API and worker, *MongoDB* and *Redis*, sized for *5,000 guests* opening it within an hour and written up with its design decisions, and an *interactive mockup* of every screen to test the flows before any code.",
        ],
        shots: INVITE_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "sed",
      name: "SED web system",
      title: "SED web system",
      category: "Government",
      year: "2018",
      status: "Delivered",
      summary:
        "A web system for SED, Sri Lanka's small enterprise development body: entrepreneurs register and stay in touch with SED, and SED runs its office on it.",
      story:
        "My first project, built in three months during my university internship. I designed and built the front end and the back end on Laravel 5.2.",
      role: "Intern developer, front end and back end",
      stack: ["Laravel", "PHP", "Eloquent ORM", "MySQL", "Bootstrap", "jQuery"],
      cover: { ...sedCover, src: "/work/sed/cover.jpg", width: 1558, height: 974 },
      gallery: [sedCover, sedForm, sedMessages, sedOperations, sedStack],
      // DRAFT: from the owner's own account (2026-12-08).
      storyline: {
        context: "Internship",
        facts: [
          { label: "Role", value: "Intern developer, front end and back end" },
          { label: "Program", value: "University internship" },
          { label: "Team", value: "Belvantage team" },
          { label: "Method", value: "Waterfall" },
          { label: "When", value: "2018, three months" },
          { label: "Status", value: "Delivered" },
        ],
        description: [
          "The SED web system is a web application for SED, the Sri Lankan government body for small enterprise development: small entrepreneurs register their businesses and stay in contact with SED through it, and SED runs its internal operations on it. I built it end to end on *Laravel 5.2*, with *Bootstrap* and *jQuery* screens, *PHP* on the server and *MySQL* through *Eloquent ORM*, in three months of my university internship. It gave me PHP, Laravel and *SQL in depth*, client meetings and *waterfall delivery*.",
        ],
        shots: [sedCover, sedForm, sedMessages, sedOperations, sedStack],
      },
    },
    {
      slug: "seylan-mail",
      name: "Mail and transport management",
      title: "Mail and transport",
      category: "Banking",
      year: "2018",
      status: "Delivered",
      summary:
        "An internal system for Seylan Bank: the mail department tracks the physical mail it exchanges with departments and branches, and manages the vehicles employees use for work.",
      story:
        "Built alone during my internship: I gathered the requirements, planned the tasks, built it on CodeIgniter and presented the first version at a Seylan Bank staff meeting.",
      role: "Developer, front end and back end",
      stack: ["CodeIgniter", "PHP", "Bootstrap", "MySQL"],
      cover: seylanLogging,
      gallery: [seylanLogging, seylanRoutes, seylanHandover, seylanVehicles, seylanStack],
      // DRAFT: from the owner's own account (2026-11-25 and 2026-12-08).
      storyline: {
        context: "Internship",
        facts: [
          { label: "Role", value: "Developer, front end and back end" },
          { label: "Client", value: "Seylan Bank" },
          { label: "Team", value: "Solo" },
          { label: "When", value: "2018, about six months" },
          { label: "Work", value: "Requirements to handover" },
        ],
        description: [
          "The mail and transport management system is an internal web application for Seylan Bank. The bank's mail department tracks every piece of physical mail it exchanges with the other departments and the branches, and the same department runs its vehicle section on it, managing the vehicles employees use for their work during office hours. I was the only developer: I gathered the requirements, broke them into tasks, built it on *CodeIgniter* with *PHP*, *Bootstrap* screens and a *MySQL* database, and presented the first version at a Seylan Bank staff meeting. It gave me *requirements gathering* and *owning a project alone*.",
        ],
        shots: [seylanLogging, seylanRoutes, seylanHandover, seylanVehicles, seylanStack],
      },
    },
    {
      slug: "gb-garments",
      name: "GB Garments warehouse and management system",
      title: "GB Garments",
      category: "Logistics",
      year: "2018",
      status: "Delivered",
      summary:
        "The warehouse and management system of GB Garments, a Belgian maker of safety wear: a Spring Boot web application for the office and Android handhelds with built-in scanners for the warehouse.",
      story:
        "Six months on site in a team of three: new features the client asked for, changes to existing ones and bug fixes, with visits to the factory in Avissawella.",
      role: "Developer, web, back end and Android",
      stack: ["Java", "Spring Boot", "JSP", "Android", "MySQL"],
      cover: gbScanning,
      gallery: [gbWarehouse, gbScanning, gbOffice, gbTeam, gbStack],
      // DRAFT: from the owner's own account (2026-11-25 and 2026-12-09).
      storyline: {
        context: "Internship",
        facts: [
          { label: "Role", value: "Developer, web, back end and Android" },
          { label: "Client", value: "GB Garments" },
          { label: "Team", value: "Project lead and two developers" },
          { label: "Where", value: "On site, with factory visits" },
          { label: "When", value: "2018, six months" },
          { label: "Work", value: "Features, changes and bug fixes" },
        ],
        description: [
          "The GB Garments system runs the warehouse and the management side of GB Garments, a Belgian company that makes safety wear, such as the high visibility clothing police and construction workers wear, at its factory in an investment zone in Avissawella. The office works in a *Java Spring Boot* web application with *JSP* screens. On the warehouse floor, staff scan goods and update their details on *Android* handhelds with built in scanners, through an app in Android Java and its own Spring Boot back end. I spent six months on site in a team of three, a fellow developer and me under a project lead, building the new features the client asked for, changing existing ones and fixing bugs, and visiting the factory. It gave me *Spring Boot and Android in practice* and *working on site with a client*.",
        ],
        shots: [gbWarehouse, gbScanning, gbOffice, gbTeam, gbStack],
      },
    },
    {
      slug: "yogo-corporate",
      name: "YOGO corporate portal",
      title: "YOGO corporate portal",
      category: "Mobility",
      year: "2019",
      status: "Delivered",
      summary:
        "The web portal where businesses book YOGO taxis for their staff whenever they need them, keep their company profile, and see and pay their bills.",
      story: "Built at Link Lanka in the YOGO product team, with React and Bootstrap screens on a Spring Boot back end.",
      role: "Software engineer",
      stack: ["React", "Spring Boot", "Bootstrap", "MySQL"],
      cover: yogoDashboard,
      gallery: [yogoDashboard, yogoBooking, yogoProfile, yogoBilling, yogoTrips],
      // DRAFT: from the owner's own account (2026-11-25 and 2026-12-09). What it gave: owner to add.
      storyline: {
        context: "Link Lanka",
        facts: [
          { label: "Role", value: "Software engineer" },
          { label: "Company", value: "Link Lanka" },
          { label: "Product", value: "YOGO taxis, Sri Lanka" },
          { label: "Team", value: "YOGO product team" },
          { label: "When", value: "2019 to 2021" },
          { label: "Users", value: "Corporate clients" },
        ],
        description: [
          "The YOGO corporate portal is the web application where businesses book YOGO taxis for their staff, whenever they need one. Each company keeps its profile on the portal, and its billing and bill payments run through the portal too, so a business can book a ride, follow its trips and settle its bills in one place. I built it at Link Lanka in the YOGO product team, with *React* and *Bootstrap* screens on a *Spring Boot* back end and a *MySQL* database.",
        ],
        shots: [yogoDashboard, yogoBooking, yogoProfile, yogoBilling, yogoTrips],
        layout: "sideways",
      },
    },
    {
      slug: "yogo-apps",
      name: "YOGO taxi apps",
      title: "YOGO taxi apps",
      category: "Mobility",
      year: "2019",
      status: "Delivered",
      summary:
        "The Android apps behind YOGO taxis in Sri Lanka: the rider app and the driver app, where I fixed bugs and built new features, and separate apps for the kiosk machines, which I developed.",
      story: "Built at Link Lanka in the YOGO product team, on a Spring Boot back end with Google Maps.",
      role: "Software engineer",
      stack: ["Android", "Java", "Spring Boot", "Google Maps", "MySQL"],
      cover: yogoAppStack,
      gallery: [yogoAppRider, yogoAppTrip, yogoAppDriver, yogoAppKiosk, yogoAppConfirmed, yogoAppStack],
      // DRAFT: from the owner's own account (2026-11-25 and 2026-12-09). What it gave: owner to add.
      storyline: {
        context: "Link Lanka",
        facts: [
          { label: "Role", value: "Software engineer" },
          { label: "Company", value: "Link Lanka" },
          { label: "Apps", value: "Rider, driver and kiosk" },
          { label: "Team", value: "YOGO product team" },
          { label: "When", value: "2019 to 2021" },
          { label: "Work", value: "New features, bug fixes, kiosk apps" },
        ],
        description: [
          "YOGO is a taxi service in Sri Lanka, and its apps are how people book a ride and how drivers take it. On the rider app and the driver app, both *Android* apps written in *Java*, I fixed bugs and built new features. For YOGO's kiosk machines I developed separate Android apps, so a taxi can be booked right at the kiosk. All of them run on a *Spring Boot* back end, with *Google Maps* for places and routes. I did this at Link Lanka in the YOGO product team.",
        ],
        shots: [yogoAppRider, yogoAppTrip, yogoAppDriver, yogoAppKiosk, yogoAppConfirmed, yogoAppStack],
        layout: "sideways",
      },
    },
    {
      slug: "yogo-huawei",
      name: "YOGO on Huawei",
      title: "YOGO on Huawei",
      category: "Mobility",
      year: "2020",
      status: "Delivered",
      summary:
        "Porting the YOGO Android apps from Google's services to Huawei's, so they keep working on Huawei phones that ship without Google services.",
      story: "At Link Lanka, working with a remote developer in India.",
      role: "Software engineer",
      stack: ["Android", "Java", "Google Maps", "Huawei HMS"],
      cover: huaweiServices,
      gallery: [huaweiServices, huaweiRemote],
      // DRAFT: from the owner's own account (2026-11-25 and 2026-12-09). What it gave: owner to add.
      storyline: {
        context: "Link Lanka",
        facts: [
          { label: "Role", value: "Software engineer" },
          { label: "Company", value: "Link Lanka" },
          { label: "Apps", value: "YOGO Android apps" },
          { label: "Team", value: "With a remote developer in India" },
          { label: "When", value: "2020 to 2021" },
          { label: "Work", value: "Google services to Huawei services" },
        ],
        description: [
          "New Huawei phones stopped shipping with Google's services in 2019, so Android apps built on them, maps included, could not run properly on those phones. To keep YOGO working for the people using them, I ported the YOGO *Android* apps from *Google's services* to *Huawei Mobile Services*, moving the maps and the other Google services the apps relied on over to Huawei's own. I did it at Link Lanka, working with *a remote developer in India*.",
        ],
        shots: [huaweiServices, huaweiRemote],
        layout: "sideways",
      },
    },
    {
      slug: "cl-express",
      name: "CL Express",
      title: "CL Express",
      category: "Logistics",
      year: "2022",
      status: "Delivered",
      summary:
        "A web app and a mobile app for a delivery service, with parcel tracking, SMS messages and live locations on a map.",
      story: "Freelance work, mainly on the front ends and their design, with a little back end work, and the front ends deployed on Heroku.",
      role: "Front end developer, some back end",
      stack: ["React", "React Native", "MUI", "Spring Boot", "Heroku"],
      cover: clDashboard,
      gallery: [clDashboard, clTracking, clMobile, clSms, clStack],
      // DRAFT: from the owner's own account (2026-11-25 and 2026-12-09).
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Front end developer, some back end" },
          { label: "Kind", value: "Freelance" },
          { label: "Apps", value: "Web app and mobile app" },
          { label: "Focus", value: "Front ends and their design" },
          { label: "Deployed", value: "Front ends on Heroku" },
          { label: "When", value: "2022 to 2023" },
        ],
        description: [
          "CL Express is a delivery service, and its web app runs the deliveries with live tracking: parcels are tracked along the way, SMS messages go out, and live locations show on a map. The mobile app is built in *React Native* and the web front end in *React*, on a *Spring Boot* back end. I worked mainly on the front ends and their design, with a little back end work, and deployed the front ends on *Heroku*. It was a good learning curve in *delivery and logistics processes*: tracking parcels, SMS services and live locations on a map.",
        ],
        shots: [clDashboard, clTracking, clMobile, clSms, clStack],
        layout: "sideways",
      },
    },
    {
      slug: "nozul",
      name: "Nozul",
      title: "Nozul",
      category: "Mobile",
      year: "2023",
      status: "Delivered",
      summary:
        "A mobile app for going out: find restaurants and nightlife, reserve a table or order from it, and book events, with a profile and saved cards.",
      story: "Freelance, with another developer: I built most of the app's screens in React Native.",
      role: "Mobile developer, app screens",
      stack: ["React Native", "TypeScript", "Expo", "Redux"],
      cover: nozulRestaurant,
      gallery: [nozulHome, nozulRestaurant, nozulEvents, nozulEvent, nozulPayment, nozulProfile],
      // DRAFT: from the app's code and the owner's commits in it (June and July 2023); owner to confirm
      // what the app is for, the client and whether it went live.
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Mobile developer, app screens" },
          { label: "Kind", value: "Freelance" },
          { label: "Team", value: "With another developer" },
          { label: "Platforms", value: "iOS and Android" },
          { label: "When", value: "2023" },
          { label: "Screens", value: "Restaurants, events, profile, payments" },
        ],
        description: [
          "Nozul is a mobile app for going out. People find restaurants and nightlife, reserve a table or order at the table from the app, and book events such as weddings, corporate nights and seasonal specials, with their profile and saved payment cards in the same app. It is built in *React Native* with *Expo* and *TypeScript*, for iOS and Android. I worked on it freelance with another developer and built the screens for *restaurants, events and event details*, the about page, *the profile*, contact us and *payment methods*.",
        ],
        shots: [nozulHome, nozulRestaurant, nozulEvents, nozulEvent, nozulPayment, nozulProfile],
        layout: "sideways",
      },
    },
    {
      slug: "tutor-portal",
      name: "Tutor management portal",
      title: "Tutor management portal",
      category: "Edtech",
      year: "2022",
      status: "Delivered",
      summary:
        "The internal portal for Third Space Global's tutors: hiring on the HR side, the tutors' own app, and invoices worked out and presented on the finance side.",
      story: "Front end and back end work in a fully remote agile team, from 2022 to 2024.",
      role: "Full stack developer",
      stack: ["React", "MUI", "NestJS", "Prisma", "MySQL", "AWS S3"],
      cover: tutorCandidates,
      gallery: [tutorCandidates, tutorAssessment, tutorAvailability, tutorInvoices],
      // DRAFT: from the owner's account (2026-12-09) and their commits in ~/TSG/ERP (ERP-Application,
      // March 2022 to March 2024; ERP-Server, May 2023 to December 2024). Owner to review.
      storyline: {
        context: "Third Space Global",
        facts: [
          { label: "Role", value: "Full stack developer" },
          { label: "Company", value: "Third Space Global" },
          { label: "Sides", value: "HR, tutors and finance" },
          { label: "Team", value: "Fully remote team" },
          { label: "Method", value: "Agile sprints" },
          { label: "When", value: "2022 to 2024" },
        ],
        description: [
          "The tutor management portal runs the people side of Third Space Global's online tutoring: the HR side that takes a tutor from application to onboarding, the tutors' own app, and the finance side that pays them. On the HR side I built candidate profiles, phone interview tracking and the online maths assessment, with exams assigned and results returned automatically through *FlexiQuiz* webhooks. In the tutors' app I built their journey, guidelines, availability calendar and time off. On the finance side I built the *invoice calculation*, with pay tiers and incentives worked out from the sessions each tutor taught, and the invoices presented to tutors as *PDFs*. It is a *React* and *MUI* front end on a *NestJS* back end with *Prisma* and *MySQL*.",
        ],
        shots: [tutorCandidates, tutorAssessment, tutorAvailability, tutorInvoices],
        layout: "sideways",
      },
    },
    {
      slug: "yardon",
      name: "Yardon",
      title: "Yardon",
      category: "Marketplace",
      year: "2023",
      status: "Delivered",
      summary:
        "A UK marketplace web app for classified ads: the client site, the API and the admin panel behind it.",
      story: "Freelance: most of the client site and the API, and the admin panel, from October 2023 to January 2024.",
      role: "Full stack developer",
      stack: ["Next.js", "NestJS", "Prisma", "React", "MUI", "Firebase"],
      cover: yardonPost,
      gallery: [yardonHome, yardonAds, yardonDetails, yardonPost, yardonMyAds, yardonSignIn, yardonSignUp],
      // DRAFT: from the owner's commits in ~/Sachith/yardon (client site, API and admin panel,
      // October 2023 to January 2024). Owner to review.
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Full stack developer" },
          { label: "Kind", value: "Freelance" },
          { label: "Market", value: "United Kingdom" },
          { label: "Parts", value: "Client site, API, admin panel" },
          { label: "When", value: "2023 to 2024" },
          { label: "Team", value: "With another developer" },
        ],
        description: [
          "Yardon is a marketplace web app for the United Kingdom, where people post classified ads with photos and find them by category and location. I built most of the client site in *Next.js*: posting a new ad in steps with photos uploaded to *Firebase*, My ads, filters and search, profile details and password change, and Google sign in. On the *NestJS* API with *Prisma* I built the location data, categories by country, filters, emails, a scheduled job that expires old ads and a Slack integration, and in the admin panel, built in *React* with *MUI*, the dashboard, categories and advanced search.",
        ],
        shots: [yardonHome, yardonAds, yardonDetails, yardonPost, yardonMyAds, yardonSignIn, yardonSignUp],
        layout: "sideways",
      },
    },
    {
      slug: "ai-agent-workflow-studio",
      name: "AI Agent Workflow Studio",
      title: "AI Agent Workflow Studio",
      category: "AI",
      year: "2025",
      status: "In build",
      summary:
        "The web app of an AI based platform where AI agents run workflows: workflow state diagrams, cases, their activity and run history.",
      story: "Freelance, on the web app in Next.js with a small team building the services behind it, from November 2025 to January 2026.",
      role: "Front end developer",
      stack: ["Next.js", "React", "TypeScript", "MUI"],
      cover: awOverview,
      gallery: [awOverview, awWorkflows, awDiagram, awCases, awDetails, awRuns],
      // DRAFT: from the owner's commits in the platform's web app (November 2025 to January 2026).
      // The client is not named, as the owner asked (owner chose this name, 2026-12-11).
      storyline: {
        context: "Freelance",
        facts: [
          { label: "Role", value: "Front end developer" },
          { label: "Kind", value: "Freelance" },
          { label: "Team", value: "With a small team" },
          { label: "Product", value: "AI based workflow platform" },
          { label: "When", value: "2025 to 2026" },
          { label: "Part", value: "The web app" },
        ],
        description: [
          "AI Agent Workflow Studio is an AI based platform where AI agents run workflows, and the people overseeing them can follow every case they work through. I worked on its web app in *Next.js* and *React* with *TypeScript* and *MUI*, alongside a small team building the services behind it. I built the workflow views, with each workflow drawn as a *state diagram*, the cases list with its filters, each case's details with its flow and *activity timeline*, and the *run history*, as well as the routing after sign in, a shared theme for the whole app and faster loading.",
        ],
        shots: [awOverview, awWorkflows, awDiagram, awCases, awDetails, awRuns],
        layout: "sideways",
      },
    },
    {
      slug: "market-data",
      name: "Market Data Management System",
      title: "Market data management system",
      category: "Fintech",
      year: "2025",
      status: "Delivered",
      summary:
        "Event driven Spring Boot microservices that bring in market data from several sources, consolidate it per symbol and work out derived fields, with Kafka, Redis and MySQL.",
      story: "Built alone at ZeroBeta as training in event driven microservices, October and November 2025.",
      role: "Full stack developer",
      stack: ["Java", "Spring Boot", "Kafka", "Redis", "MySQL", "React", "Docker", "SonarQube"],
      cover: MARKET_SHOTS[0],
      gallery: MARKET_SHOTS,
      // DRAFT: from the owner's repository in ~/ZeroBeta/Training (all 100 commits theirs, October 29
      // to November 20, 2025) and its README. The architecture diagram is the owner's own.
      storyline: {
        context: "ZeroBeta",
        facts: [
          { label: "Role", value: "Full stack developer" },
          { label: "Company", value: "ZeroBeta" },
          { label: "Kind", value: "Training project" },
          { label: "Team", value: "Solo" },
          { label: "When", value: "2025" },
          { label: "Domain", value: "Market data for finance" },
        ],
        description: [
          "The market data management system brings in prices for the same instruments from several market data sources, such as Bloomberg, ICE and Reuters, consolidates them into one record per symbol, and works out derived fields such as a theoretical price. I designed and built it alone at ZeroBeta, as training in event driven microservices: an API component in *Spring Boot* takes the data in and serves it, *Kafka* carries each update to the core processes that consolidate it and calculate the derived fields, *Redis* caches the latest prices, *MySQL* keeps the history, and a *React* front end shows the latest and the consolidated data. I then cleared the code smells, duplication and security findings in *SonarQube* and raised the test coverage.",
        ],
        shots: MARKET_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "crypto-donations",
      name: "Crypto donation platform",
      title: "Crypto donation platform",
      category: "Fintech",
      year: "2025",
      status: "Delivered",
      summary:
        "A web app where people donate to a public media organisation in a stablecoin or by bank transfer, then follow their donations and get a certificate.",
      story: "Built at ZeroBeta, the web app almost entirely mine, from June to October 2025.",
      role: "Front end developer",
      stack: ["Next.js", "TypeScript", "wagmi", "Ethers", "Jest", "AWS"],
      cover: DONATION_SHOTS[0],
      gallery: DONATION_SHOTS,
      // DRAFT: from the owner's commits in ~/ZeroBeta/Projects/Donation (frontend: 207 of 208 commits,
      // June to October 2025). The client is not named until the owner confirms it may be.
      storyline: {
        context: "ZeroBeta",
        facts: [
          { label: "Role", value: "Front end developer" },
          { label: "Company", value: "ZeroBeta" },
          { label: "Client", value: "A public media organisation" },
          { label: "Payments", value: "USDC and bank transfer" },
          { label: "When", value: "2025" },
          { label: "Deployed", value: "AWS Amplify" },
        ],
        description: [
          "The crypto donation platform lets people give to a public media organisation in a few steps: choose an amount, then pay in *USDC* from a wallet or by a bank transfer with ACH instructions, and finish with a thank you and a donation certificate. I built almost all of its web app at ZeroBeta, in *Next.js* and *TypeScript*: sign up and sign in with email verification and password reset, the step by step donation flow, approving and sending the USDC payment on chain with *wagmi* and *Ethers* through a managed wallet, cancelling a pending transfer, the donation history and the profile, tested with *Jest* and deployed on AWS Amplify.",
        ],
        shots: DONATION_SHOTS,
        layout: "sideways",
      },
    },
    {
      slug: "canton-wallet",
      name: "Canton Network wallet",
      title: "Canton Network wallet",
      category: "Blockchain",
      year: "2026",
      status: "Delivered",
      summary:
        "Research at ZeroBeta into a self custodial wallet on the Canton Network: keys in the browser, the party set up on the network, balances, transfers, pending requests and history.",
      story: "A web app and its wallet service, built alone at ZeroBeta in January and February 2026.",
      role: "Full stack developer",
      stack: ["Next.js", "TypeScript", "Node.js", "Express"],
      cover: CANTON_SHOTS[2],
      gallery: CANTON_SHOTS,
      // DRAFT: from the owner's commits in ~/ZeroBeta/Canton (webapp: all 30 commits; canton-service:
      // all 16; January 17 to February 11, 2026). Tagged research (owner, 2026-12-11).
      storyline: {
        context: "Research",
        facts: [
          { label: "Role", value: "Full stack developer" },
          { label: "Company", value: "ZeroBeta" },
          { label: "Kind", value: "Research" },
          { label: "Network", value: "Canton Network" },
          { label: "When", value: "2026" },
          { label: "Parts", value: "Web app and wallet service" },
        ],
        description: [
          "This was research at ZeroBeta into a self custodial wallet on the Canton Network, the privacy enabled blockchain built for financial institutions, where users hold their own keys. I built the web app in *Next.js* and the wallet service in *Node.js* with *Express*, talking to a Canton validator node: generating the user's key pair in the browser, creating the party's *topology* and allocating it on the network, showing the balance, holdings and spendable amount, sending tokens through *pre-approved transfers*, answering *pending requests* and receiving, and reading the transaction history from the ledger's updates.",
        ],
        shots: CANTON_SHOTS,
        layout: "sideways",
      },
    },
  ] satisfies readonly Project[],
} as const;

/** Every project with a page: the home page's selection, then the stories. */
export const allProjects: readonly Project[] = [...work.projects, ...work.archive];

/** The project for a slug, with the one after it (wrapping round) for the "Next project" link. */
export function findProject(slug: string) {
  const list = allProjects;
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: list[index], index, next: list[(index + 1) % list.length] };
}
