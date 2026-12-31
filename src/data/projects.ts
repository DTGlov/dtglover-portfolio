import type { ImageMetadata } from "astro";

import overview from "../assets/projects/faya-portfolio/overview.png";
import intelligence from "../assets/projects/faya-portfolio/Intelligence.png";
import growth from "../assets/projects/faya-portfolio/Growth.png";
import vaultScheduled from "../assets/projects/faya-vault/scheduled.png";
import vaultLive from "../assets/projects/faya-vault/live.png";
import vaultData from "../assets/projects/faya-vault/data.png";
import vaultGallery from "../assets/projects/faya-vault/gallery.png";
import vaultDetail from "../assets/projects/faya-vault/detail.png";
import vaultReview from "../assets/projects/faya-vault/review.png";
import galenAdd from "../assets/projects/galen/design-add-reading.png";
import galenReport from "../assets/projects/galen/design-report.png";
import galenToday from "../assets/projects/galen/design-today.png";
import galenVitalsDesign from "../assets/projects/galen/design-vitals.png";
import galenWeight from "../assets/projects/galen/design-weight.png";
import galenNoticed from "../assets/projects/galen/noticed.png";
import galenSplash from "../assets/projects/galen/splash.png";
import hubtelAccount from "../assets/projects/hubtel/account-home.png";
import hubtelSettings from "../assets/projects/hubtel/account-settings.png";
import hubtelDeposit from "../assets/projects/hubtel/deposit.png";
import hubtelPss from "../assets/projects/hubtel/pss-transactions.png";
import sikaAccounts from "../assets/projects/sika/accounts.png";
import sikaGoals from "../assets/projects/sika/goals.png";
import sikaRecurring from "../assets/projects/sika/recurring.png";
import sikaSettings from "../assets/projects/sika/settings.png";
import sikaTransactions from "../assets/projects/sika/transactions.png";
import golden from "../assets/projects/swellbound/01-Golden-Horizon.png";
import emerald from "../assets/projects/swellbound/02-Emerald-Shores.png";
import starlight from "../assets/projects/swellbound/03-Starlight-Cove.png";
import journal from "../assets/projects/swellbound/06-Coastal-Journal.png";
import tripmorLog from "../assets/projects/tripmor/design-log.png";
import tripmorNewStamp from "../assets/projects/tripmor/design-new-stamp.png";
import tripmorPassport from "../assets/projects/tripmor/design-passport.png";
import tripmorReader from "../assets/projects/tripmor/design-reader.png";
import tripmorShelf from "../assets/projects/tripmor/design-shelf.png";
import tripmorStamp from "../assets/projects/tripmor/design-stamp.png";
import tripmorWrapped from "../assets/projects/tripmor/design-wrapped.png";
import tripmorSaved from "../assets/projects/tripmor/saved.png";
import tripmorSplash from "../assets/projects/tripmor/splash.png";

export type ProjectSlug = "faya-portfolio" | "hubtel" | "sika" | "galen" | "tripmor" | "tidal-fiasco" | "faya-vault";
export type Motif = "analytics" | "health" | "travel" | "fintech" | "savings" | "ocean" | "archive";

export interface Screenshot {
  src: ImageMetadata;
  alt: string;
  caption: string;
  designPreview?: boolean;
}

interface Fact {
  label: string;
  value: string;
}

interface ProseSection {
  eyebrow: string;
  heading: string;
  id?: string;
  paragraphs?: string[];
  items?: { title: string; text: string }[];
  callout?: string;
  cta?: { label: string; href: string };
}

interface ProseCase {
  kind: "prose";
  sections: ProseSection[];
}

interface RichCase {
  kind: "rich";
  problem: {
    heading: string;
    items: { title: string; text: string }[];
    answer: string;
  };
  walk: {
    images: Screenshot[];
    heading: string;
    text: string;
  }[];
  principles: { title: string; text: string }[];
  buildHeading?: string;
  built: string[];
  stack: string[];
  status: { heading: string; text: string };
  disclaimer: string;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  eyebrow: string;
  cardBlurb: string;
  cardSize: "wide" | "narrow" | "full";
  cardTags: string[];
  statusLabel: string;
  theme: { pb: string; pi: string; pa: string };
  motif: Motif;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  summaryHeading: string;
  summary: string[];
  facts: Fact[];
  screenshots: Screenshot[];
  cardScreenshots: Screenshot[];
  case: ProseCase | RichCase;
  next: { slug: ProjectSlug; label: string };
}

const overviewShot = {
  src: overview,
  alt: "Faya Portfolio demo showing separate view trends and film and Shorts breakdowns for both studios",
  caption: "Two channels over the same 28 days",
};
const intelligenceShot = {
  src: intelligence,
  alt: "Weekly decision cards with previous and current reach, a suggested check and supporting evidence",
  caption: "The reasoning behind a recommendation",
};
const growthShot = {
  src: growth,
  alt: "Separate subscriber milestones and monetization progress gauges for the two studios",
  caption: "Growth against each studio’s own targets",
};

const vaultScreens = {
  scheduled: { src: vaultScheduled, alt: "Faya Vault on macOS with First Light scheduled for midnight and a daily data allowance", caption: "Waiting for midnight" },
  live: { src: vaultLive, alt: "Transfer dashboard with the upload speed graph, remaining allowance and two queued episodes", caption: "An upload in progress" },
  data: { src: vaultData, alt: "Monthly bar chart of Drive requests with a daily breakdown", caption: "Data usage by day" },
  gallery: { src: vaultGallery, alt: "Offline library with illustrated covers for episodes, recordings and scripts", caption: "Browsing the archive" },
  detail: { src: vaultDetail, alt: "One scene selected for restore from a three-file episode", caption: "Restoring one scene" },
  review: { src: vaultReview, alt: "Space review keeping three files protected until their restores are verified", caption: "Reviewing local copies" },
} satisfies Record<string, Screenshot>;

export const projects: Project[] = [
  {
    slug: "hubtel",
    name: "Hubtel",
    eyebrow: "Professional · Fintech",
    cardBlurb: "Pay Small Small on mobile, plus authentication and account experiences.",
    cardSize: "wide",
    cardTags: ["Production", "Flutter"],
    statusLabel: "In production",
    theme: { pb: "#fde9eb", pi: "#010508", pa: "#ed1b2e" },
    motif: "fintech",
    metaDescription:
      "Building the Flutter mobile implementation of Pay Small Small at Hubtel: account experiences, repayments, transaction history, and connected financial journeys.",
    heroTitle: "Everyday credit. Thoughtfully connected.",
    heroLead:
      "Building the mobile implementation of Pay Small Small—and connecting the details that make a financial experience feel coherent.",
    summaryHeading: "Purchase. Repay. Keep track.",
    summary: [
      "One connected mobile experience for Pay Small Small.",
      "I build the mobile implementation of Pay Small Small, alongside authentication and account experiences in the Hubtel app.",
      "This is professional team work at Hubtel; I own the Pay Small Small mobile implementation.",
    ],
    facts: [
      { label: "Role", value: "Mobile Product Engineer" },
      { label: "Platform", value: "Hubtel consumer app" },
      { label: "Technology", value: "Flutter · Dart" },
      { label: "Status", value: "In production" },
    ],
    screenshots: [
      { src: hubtelPss, alt: "Pay Small Small transactions page", caption: "Pay Small Small · In the app" },
      { src: hubtelAccount, alt: "Hubtel account home showing Pay Small Small", caption: "Account home · In the app" },
      { src: hubtelDeposit, alt: "Pay Small Small deposit screen", caption: "Deposit · In the app" },
      { src: hubtelSettings, alt: "Hubtel account settings", caption: "Settings · In the app" },
    ],
    cardScreenshots: [
      { src: hubtelPss, alt: "Pay Small Small transactions page", caption: "" },
      { src: hubtelAccount, alt: "Hubtel account home", caption: "" },
    ],
    case: {
      kind: "prose",
      sections: [
        {
          eyebrow: "THE CONTEXT",
          heading: "Credit is a journey, not a screen.",
          paragraphs: [
            "Pay Small Small lets Hubtel customers make eligible purchases and repay in smaller amounts. For customers, that means more than choosing a payment method: they need to understand their account, see what’s coming up, and know what to do next.",
            "I built the feature’s mobile implementation in Flutter, connecting the services behind Pay Small Small to the customer experience within Hubtel’s existing app.",
          ],
          cta: { label: "About Pay Small Small at Hubtel", href: "https://hubtel.com/pay-small-small" },
        },
        {
          eyebrow: "MY CONTRIBUTION",
          heading: "The connected mobile experience.",
          paragraphs: [
            "My ownership covered the Pay Small Small mobile feature, including its account overview, upcoming paybacks, statements, and repayment journeys. This was mobile implementation within the wider Hubtel product and its supporting services.",
          ],
          items: [
            { title: "Account visibility", text: "bringing account information and upcoming repayments into the same experience." },
            { title: "Transaction history", text: "paginated statements, grouped by date, so customers can explore their history." },
            { title: "Repayment journeys", text: "connecting repayment requests, payment approval, and a top-up path when additional funds are needed." },
            { title: "Account continuity", text: "refreshing information as customers return from deposits, make repayments, or revisit their account." },
          ],
        },
        {
          eyebrow: "ENGINEERING FOCUS",
          heading: "Making the return journey matter.",
          paragraphs: [
            "A customer can move between their account, a repayment, and a deposit. Those screens need to reconnect when the customer returns, with the relevant account information refreshed.",
            "The implementation coordinates shared account state with the Pay Small Small view model. It loads related account information together, refreshes on return paths, and retrieves statement history in pages.",
          ],
          callout: "The important detail is what happens between screens: a financial journey should remain understandable as the customer moves through it.",
        },
        {
          eyebrow: "BEYOND PAY SMALL SMALL",
          heading: "The account experience around it.",
          paragraphs: [
            "My work at Hubtel also includes login and authentication, along with account features such as notifications, payment history, verification and PIN, refunds and rewards, and app appearance.",
            "These are the everyday touchpoints that surround the main payment experience. They give my work a broader focus on how people access, understand, and manage their accounts.",
          ],
        },
      ],
    },
    next: { slug: "sika", label: "Sika — a personal product" },
  },
  {
    slug: "sika",
    name: "Sika",
    eyebrow: "Personal · Finance & savings",
    cardBlurb: "Spending, goals and a “Should I buy?” assistant.",
    cardSize: "narrow",
    cardTags: ["Web live · iOS in dev"],
    statusLabel: "Web live · iOS in development",
    theme: { pb: "#fbefc9", pi: "#0e1a2e", pa: "#b8891a" },
    motif: "savings",
    metaDescription:
      "A personal finance app built with AI agents. Next.js web, native SwiftUI iOS, a shared Supabase backend, and thoughtful spending insights.",
    heroTitle: "A calmer relationship with your money.",
    heroLead: "Your money, with a little more intention.",
    summaryHeading: "Your money. A little more clarity.",
    summary: [
      "Income, spending, goals, and recurring commitments in one calm, playful experience.",
      "A personal finance app for today’s spending and tomorrow’s commitments: accounts, savings goals, recurring payments, receipt scanning and a “Should I buy?” assistant.",
      "Built with AI agents: first Claude, paused, then revived with ChatGPT. I direct the product, architecture and review.",
    ],
    facts: [
      { label: "Role", value: "Product & engineering" },
      { label: "Platforms", value: "Web · Native iOS" },
      { label: "Technology", value: "Next.js · SwiftUI · Supabase" },
      { label: "Status", value: "Web live · iOS in development" },
    ],
    screenshots: [
      { src: sikaSettings, alt: "Sika iOS home screen showing daily spending and a savings goal", caption: "Home · In the app" },
      { src: sikaTransactions, alt: "Sika iOS transaction list", caption: "Transactions · In the app" },
      { src: sikaAccounts, alt: "Sika iOS accounts and balances", caption: "Accounts · In the app" },
      { src: sikaGoals, alt: "Sika iOS savings goals", caption: "Goals · In the app" },
      { src: sikaRecurring, alt: "Sika iOS recurring commitments", caption: "Recurring · In the app" },
    ],
    cardScreenshots: [{ src: sikaSettings, alt: "Sika iOS home", caption: "" }],
    case: {
      kind: "prose",
      sections: [
        {
          eyebrow: "THE IDEA",
          heading: "Make everyday money decisions easier.",
          paragraphs: [
            "Sika is for people who want a clearer view of their finances without the complexity of a banking app. It connects transaction tracking, account balances, savings goals, recurring payments, receipt scanning, spending insights, and monthly recaps.",
            "Its “Should I Buy?” assistant brings those pieces together to explain how a potential purchase fits the user’s financial context.",
          ],
        },
        {
          eyebrow: "HOW I BUILT IT",
          heading: "Agents in the workflow. Ownership in the decisions.",
          id: "agent-workflow",
          paragraphs: [
            "I initially built Sika with Claude, then paused development. In September 2026, I returned to the project using ChatGPT to revisit its architecture, introduce new features, and rework existing experiences.",
            "The app was built entirely through AI-assisted development, with me directing the product, architecture, feature breakdown, and implementation. The web application uses Next.js, the native iOS app uses SwiftUI, and both share a Supabase backend.",
            "That approach made iteration fast. It also made reviewing the results essential: a feature can work on screen while still behaving incorrectly within the product’s financial model.",
          ],
        },
        {
          eyebrow: "A DIFFICULT FEATURE",
          heading: "Reworking “Should I Buy?”",
          paragraphs: [
            "A discontinued API subscription interrupted the existing AI feature. I used the migration from Anthropic to OpenAI to revisit both the integration and the advice it produced.",
            "I directed the iOS app to a server-side decision endpoint, keeping provider credentials out of the client. The backend assembles context about the purchase, spending, savings goals, and recurring commitments before requesting a structured response.",
          ],
          items: [
            { title: "Clearer advice", text: "plain-language explanations of purchase impact, with less slang and fewer distracting calculations." },
            { title: "Practical alternatives", text: "a specific savings plan when waiting makes more sense." },
            { title: "Better presentation", text: "currency-aware formatting and improved error states." },
            { title: "Context-aware responses", text: "distinguishing early guidance from advice informed by more spending history." },
          ],
        },
        {
          eyebrow: "THE BROADER REVAMP",
          heading: "Questioning the underlying behaviour.",
          paragraphs: ["The review went beyond the AI integration. I revisited how Sika represents financial activity and how people move through the app."],
          items: [
            { title: "Recurring payments", text: "pending and skip states, so scheduled expenses are not automatically treated as completed transactions." },
            { title: "Savings goals", text: "same-account contributions treated as earmarked funds rather than artificial transfers." },
            { title: "Authentication", text: "Face ID reserved for genuine authentication events, rather than ordinary saves and refreshes." },
            { title: "Receipt scanning", text: "native iOS text recognition with a review step before a transaction is created." },
            { title: "Everyday clarity", text: "a balance privacy toggle, simpler language, and a Home screen that puts actionable items first." },
          ],
        },
        {
          eyebrow: "WHAT I TOOK AWAY",
          heading: "Working code is the beginning.",
          callout: "The difficult work is validating whether a feature fits the product’s data model, privacy requirements, failure modes, and real user behaviour.",
          paragraphs: [
            "Sika is the clearest example of how I work with agents: define the intent, inspect what gets built, and keep refining the product decisions behind the implementation.",
            "The web app is live on Vercel. The native iOS app is still in development.",
          ],
          cta: { label: "Visit the live web app", href: "https://sika-dlrl.vercel.app/" },
        },
      ],
    },
    next: { slug: "galen", label: "Galen Pulse" },
  },
  {
    slug: "galen",
    name: "Galen Pulse",
    eyebrow: "Personal · Health",
    cardBlurb: "A calm place to track blood pressure and weight.",
    cardSize: "narrow",
    cardTags: ["iOS · In dev"],
    statusLabel: "iOS · In development",
    theme: { pb: "#d5f1ec", pi: "#0f1b1e", pa: "#0e9f90" },
    motif: "health",
    metaDescription: "Galen Pulse is an in-development native iOS wellness app for privately tracking blood pressure and weight at home.",
    heroTitle: "Galen Pulse",
    heroLead: "A calm place to track your blood pressure and weight, and understand what they’re telling you.",
    summaryHeading: "Calm numbers. A clear next step.",
    summary: ["Galen Pulse is a native iOS app for tracking blood pressure and weight at home, with training and gentle insights alongside. It compares you with your own baseline and explains what it notices."],
    facts: [
      { label: "Role", value: "Product & engineering" },
      { label: "Platform", value: "Native iOS" },
      { label: "Stack", value: "SwiftUI · SwiftData · HealthKit · Swift Charts" },
      { label: "Status", value: "In development, not released" },
    ],
    screenshots: [
      { src: galenSplash, alt: "Galen Pulse splash screen", caption: "Meet Galen · In the app" },
      { src: galenToday, alt: "Today screen with demo blood pressure and weight cards", caption: "Today · Design preview", designPreview: true },
      { src: galenVitalsDesign, alt: "Vitals chart with invented demo blood pressure readings", caption: "Vitals · Design preview", designPreview: true },
      { src: galenWeight, alt: "Weight and BMI tracker with invented demo data", caption: "Weight · Design preview", designPreview: true },
      { src: galenAdd, alt: "Add a blood pressure reading design preview", caption: "Add a reading · Design preview", designPreview: true },
      { src: galenReport, alt: "Blood pressure report design preview with demo data", caption: "Doctor report · Design preview", designPreview: true },
      { src: galenNoticed, alt: "Galen Pulse notes screen", caption: "Notes · In the app" },
    ],
    cardScreenshots: [{ src: galenNoticed, alt: "Galen Pulse notes", caption: "" }],
    case: {
      kind: "rich",
      problem: {
        heading: "Home health numbers are easy to collect and hard to make sense of.",
        items: [
          { title: "Scattered", text: "Blood pressure lives in a cuff app, weight in a scale app and workouts somewhere else. Nothing sits side by side." },
          { title: "Out of context", text: "A reading taken right after a workout or a coffee isn’t comparable to a rested one, but most apps treat every number the same." },
          { title: "Alarming or empty", text: "Many apps either throw red warnings at you or just dump a chart. Neither helps you decide what to do next, or what to tell your doctor." },
        ],
        answer: "One calm home for blood pressure and weight. It compares you with your own baseline, explains why it’s saying something, and keeps everything on your phone.",
      },
      walk: [
        { images: [{ src: galenToday, alt: "Today screen with invented demo health data", caption: "Design preview", designPreview: true }], heading: "One calm home for the numbers that matter", text: "Today puts your latest blood pressure and your weight and BMI side by side, with Galen the owl setting the mood for the day. One prioritised note at a time, never a feed." },
        { images: [{ src: galenAdd, alt: "Add a reading sheet with invented demo data", caption: "Design preview", designPreview: true }], heading: "Log a reading in seconds", text: "Type or step the exact numbers straight off your cuff, such as 118 over 76 with a pulse. A number outside the usual range gets a soft note instead of an alarm." },
        { images: [{ src: galenVitalsDesign, alt: "Vitals chart with invented demo data", caption: "Design preview", designPreview: true }], heading: "See the pattern, not just the number", text: "A morning and evening split, 7, 14, 30 and 90 day views, and shaded bands for blood pressure categories. Readings taken right after a workout or caffeine are dimmed and left out of your baseline." },
        { images: [{ src: galenWeight, alt: "Weight tracker with invented demo data", caption: "Design preview", designPreview: true }], heading: "Weight, at your own pace", text: "A record, not a score. There’s no target weight, no streaks and no category colours. Weight is the main number, BMI is optional context, and the same gentle save works in every direction." },
        { images: [{ src: galenReport, alt: "Blood pressure report design preview with demo data", caption: "Design preview", designPreview: true }], heading: "Doctor-ready in one tap", text: "Export a blood pressure report as a PDF or CSV with averages, a chart and every reading. It’s prepared on your phone and shared only when you choose." },
        { images: [{ src: galenNoticed, alt: "What Galen has noticed screen", caption: "In the app" }], heading: "Gentle notes, with the evidence", text: "Galen notices trends in your own numbers, like your training rhythm lifting, and always shows what it’s based on. Wellness language only, never diagnosis." },
      ],
      principles: [
        { title: "On-device only", text: "No backend, no analytics and no health data sent anywhere. Apple Health stays the source of truth." },
        { title: "Safety first, kindly", text: "Very high or low readings skip the coaching tone and show a plain message: re-check, and talk to a health professional if it persists." },
        { title: "Compared with you", text: "Baselines are personal. Galen stays quiet when it isn’t sure, and speaks up rarely." },
        { title: "Not a medical device", text: "Wellness insights only. It never diagnoses, and a persistent disclaimer says so." },
      ],
      built: ["Built natively in SwiftUI with SwiftData and Swift Charts. The whole app runs on a mock data provider, so it works in the Simulator and before any hardware arrives.", "Each screen starts as an interactive HTML mock that I approve before it’s built. The insight engine is plain, unit-tested Swift rules, not a language model. Built with AI agents under my direction."],
      stack: ["SwiftUI", "SwiftData", "Swift Charts", "HealthKit", "Unit-tested rules"],
      status: { heading: "Where it is now", text: "Galen Pulse is in development and not released. Recovery features that depend on an Apple Watch are built against demo data and will switch over once I have one." },
      disclaimer: "Galen Pulse shares wellness insights, not medical advice. “Design preview” images are my interactive design mocks with invented demo data, not real readings.",
    },
    next: { slug: "tripmor", label: "Tripmor" },
  },
  {
    slug: "tripmor",
    name: "Tripmor",
    eyebrow: "Personal · Travel",
    cardBlurb: "A travel journal for the places you’ve actually been.",
    cardSize: "wide",
    cardTags: ["iOS · In dev", "SwiftUI"],
    statusLabel: "iOS · In development",
    theme: { pb: "#eee0c8", pi: "#1f1b16", pa: "#a8412f" },
    motif: "travel",
    metaDescription: "Tripmor is an in-development private-first iPhone travel journal for logging places offline and sharing trip books by choice.",
    heroTitle: "Tripmor",
    heroLead: "A private-first travel journal for the places you’ve actually been, alone or with friends.",
    summaryHeading: "Private by habit. Social by choice.",
    summary: ["Tripmor is a travel journal that works like a shelf of little books. You log places in seconds, even offline, collect pixel stamps, and keep shared journals with the people you travelled with."],
    facts: [
      { label: "Role", value: "Product & engineering" },
      { label: "Platform", value: "iPhone (iOS 17.6+)" },
      { label: "Stack", value: "SwiftUI · SwiftData · Supabase · MapLibre" },
      { label: "Status", value: "In development, not on the App Store yet" },
    ],
    screenshots: [
      { src: tripmorSplash, alt: "Tripmor splash screen", caption: "Splash · In the app" },
      { src: tripmorShelf, alt: "Journal shelf design preview with demo trips", caption: "Journal · Design preview", designPreview: true },
      { src: tripmorLog, alt: "Log a place form with invented demo place", caption: "Log · Design preview", designPreview: true },
      { src: tripmorStamp, alt: "Ink stamp save moment design preview", caption: "Stamp · Design preview", designPreview: true },
      { src: tripmorPassport, alt: "Passport of pixel stamps design preview", caption: "Passport · Design preview", designPreview: true },
      { src: tripmorReader, alt: "Travel journal reader design preview", caption: "Reader · Design preview", designPreview: true },
      { src: tripmorSaved, alt: "Tripmor saved places screen", caption: "Saved · In the app" },
      { src: tripmorWrapped, alt: "Year in places design preview with demo trips", caption: "Wrapped · Design preview", designPreview: true },
    ],
    cardScreenshots: [
      { src: tripmorSaved, alt: "Tripmor saved places", caption: "" },
      { src: tripmorSplash, alt: "Tripmor splash", caption: "" },
    ],
    case: {
      kind: "rich",
      problem: {
        heading: "Trips end up remembered in six different places, and none of them feel like yours.",
        items: [
          { title: "Scattered memories", text: "Photos in the camera roll, places in Maps, notes in group chats. A trip rarely ends up as one story." },
          { title: "Social pressure", text: "Many travel apps turn trips into a feed to perform for, with rankings, public ratings and exact timestamps." },
          { title: "Groups lose the thread", text: "When friends travel together everyone remembers a different version, and nobody gathers them into one book." },
        ],
        answer: "Tripmor makes each trip a little book. You log places in seconds, even offline, and you choose exactly what anyone else sees.",
      },
      walk: [
        { images: [{ src: tripmorShelf, alt: "Journal shelf design preview with demo trips", caption: "Design preview", designPreview: true }], heading: "A shelf of journals, not a feed", text: "Each trip is a book on your shelf. Pull one off, flip the pages, read your own handwriting. Friends’ places show up quietly, only when you want them." },
        { images: [{ src: tripmorLog, alt: "Log a place design preview with demo place", caption: "Design preview", designPreview: true }], heading: "Log a place in ten seconds", text: "Search a spot, rate it in half stars, add tags, a line and up to three photos. Dates only, never times." },
        { images: [{ src: tripmorStamp, alt: "Ink stamp moment design preview", caption: "Design preview", designPreview: true }], heading: "Stamped, then saved", text: "Saving presses an ink stamp onto the page. It works the same with no signal: it saves on your phone and syncs when you’re back online." },
        { images: [{ src: tripmorPassport, alt: "Passport design preview", caption: "Design preview", designPreview: true }, { src: tripmorNewStamp, alt: "New stamp design preview", caption: "Design preview", designPreview: true }], heading: "A passport that fills itself", text: "Every new city earns a hand-drawn pixel stamp. Ranks and badges grow quietly, and you choose what anyone else gets to see." },
        { images: [{ src: tripmorReader, alt: "Shared journal reader design preview", caption: "Design preview", designPreview: true }], heading: "Shared journals, closed with a stamp", text: "Start a journal for a trip with friends. Everyone adds their own places and pages, you read it like a real book, and the owner closes it with a stamp at the end." },
        { images: [{ src: tripmorSaved, alt: "Tripmor saved places screen", caption: "In the app" }], heading: "Save it for someday", text: "Keep places you want to go in Saved lists. When you’re near one, Tripmor taps you on the shoulder once, and only on your device." },
        { images: [{ src: tripmorWrapped, alt: "Year in places design preview with demo trips", caption: "Design preview", designPreview: true }], heading: "Your year in places", text: "A short swipeable story of your year, built only from places you’ve logged. Quiet and private, with no rankings against friends." },
      ],
      principles: [
        { title: "Private by habit", text: "Dates, never times. GPS and EXIF are stripped from photos, and Tripmor never shows where you are right now." },
        { title: "Offline first", text: "Everything saves on the phone first and syncs later, so a bad connection never costs you a memory." },
        { title: "You choose what shows", text: "Open or private profiles, mute, block and report in two taps, and ranks, badges and stamps are all optional to show." },
        { title: "Social by choice", text: "Join a shared journal by invite request, or by one code for a big group. No feed to perform for." },
      ],
      built: ["A native iPhone app in SwiftUI with an offline-first SwiftData store that syncs to a Supabase backend (Postgres, auth, storage and row-level security). Maps use MapLibre with paper-styled tiles.", "Every feature starts as an interactive HTML mock that I approve before it’s built. Built with AI agents under my direction: I own the design and review, and agents handle the implementation."],
      stack: ["SwiftUI", "SwiftData", "Supabase", "MapLibre", "Row-level security"],
      status: { heading: "Where it is now", text: "Tripmor is in development and not on the App Store yet. Next up is the pre-TestFlight checklist: moderation tools, legal pages and an accessibility pass." },
      disclaimer: "“Design preview” images are my interactive design mocks with invented demo data, not real trips or photos.",
    },
    next: { slug: "faya-portfolio", label: "Faya Portfolio" },
  },
  {
    slug: "faya-portfolio",
    name: "Faya Portfolio",
    eyebrow: "Personal · Creator analytics",
    cardBlurb: "I run two YouTube channels. I built one dashboard to decide what deserves my attention each week.",
    cardSize: "wide",
    cardTags: ["Full stack", "Analytics"],
    statusLabel: "Private tool",
    theme: { pb: "#ccf4df", pi: "#052f32", pa: "#00654e" },
    motif: "analytics",
    metaDescription: "How David Glover built a private analytics dashboard and decision engine for Faya Side Studios and Faya Breach with React, Python and the YouTube APIs.",
    heroTitle: "Faya Portfolio",
    heroLead: "A private dashboard that helps me decide when to revisit a film, check a Short or leave a release alone.",
    summaryHeading: "Which channel needs me today?",
    summary: [
      "I run Faya Side Studios and Faya Breach. Each has its own YouTube audience, publishing calendar and weekly review. I kept switching accounts to answer a question neither dashboard could answer on its own.",
      "I designed and built Faya Portfolio around one weekly review. I can compare both studios over the same dates, open an individual release and see what needs a decision before I start work on the next film.",
    ],
    facts: [
      { label: "My role", value: "Design & engineering" },
      { label: "Platform", value: "Local web app" },
      { label: "Studios", value: "Side & Breach" },
      { label: "Status", value: "In private use" },
    ],
    screenshots: [overviewShot, intelligenceShot, growthShot],
    cardScreenshots: [overviewShot],
    case: {
      kind: "rich",
      problem: {
        heading: "A spike in views can hide three different stories.",
        items: [
          { title: "Which studio?", text: "A strong week at Side could mask a slowdown at Breach if I added the numbers together." },
          { title: "Which format?", text: "A Short can take off while the film it promotes barely moves. I need to see how each format performed." },
          { title: "Which days?", text: "A report can arrive today and still be missing the weekend. Comparing it with a full week could send me chasing a decline that never happened." },
        ],
        answer: "It keeps both channels visible, separates films from Shorts and checks coverage before recommending a change.",
      },
      walk: [
        { images: [overviewShot], heading: "Trace a spike back to its source.", text: "I start with the two trend lines, zoom into the days that changed and check the split by format. Switching from views to watch hours tells me whether the extra reach came with more time spent watching." },
        { images: [intelligenceShot], heading: "Give the recommendation a reason.", text: "The intelligence engine checks complete reporting periods for each studio. A weekly decision card shows the evidence, suggests a next step and sets a review point. If reach changes, I can investigate the format mix before touching a thumbnail. Sometimes the right call is to wait." },
        { images: [growthShot], heading: "Set a different finish line for each studio.", text: "Each studio has its own subscriber target. I can change a milestone and see the distance left while the original observations stay fixed. Monetization progress sits alongside those personal goals." },
      ],
      principles: [
        { title: "Make uncertainty visible.", text: "A measured zero and a missing reading mean different things. The interface preserves that distinction and shows how far the evidence actually goes." },
        { title: "Close the loop.", text: "When a Short goes live, a reminder prompts me to check its related film on YouTube. Once I confirm the link, the reminders stop." },
        { title: "Keep the editor in control.", text: "I can inspect the evidence behind a recommendation. Publishing, linking videos and changing artwork remain my decisions." },
      ],
      buildHeading: "The dashboard can sleep. The reviews still run.",
      built: [
        "I separated background work from the interface so I can close the dashboard without missing a scheduled check. Python handles validation and SQLite preserves revisions. A read-only FastAPI service gives the React interface a consistent view of the results.",
        "I use TypeScript and Apache ECharts for interactive comparisons, and FullCalendar for the release schedule. I test the decision rules with synthetic data so I can reproduce missing days and corrections safely.",
      ],
      stack: ["React", "TypeScript", "Python", "FastAPI", "SQLite", "Apache ECharts", "FullCalendar", "YouTube Data API", "YouTube Analytics API"],
      status: {
        heading: "In use across both studios.",
        text: "I use Faya Portfolio privately. I’ve validated daily analytics through the YouTube Analytics API and tested catalogue and thumbnail coverage with the YouTube Data API. I’m rolling out automatic updates in stages and checking each studio independently.",
      },
      disclaimer: "These screenshots show the working dashboard in demo mode. All channel figures are synthetic.",
    },
    next: { slug: "tidal-fiasco", label: "Tidal Fiasco" },
  },
  {
    slug: "tidal-fiasco",
    name: "Tidal Fiasco",
    eyebrow: "Personal · iOS game",
    cardBlurb: "A one-touch jet ski game for iPhone. Outrun three Coast Guard officers, race your ghost or cruise with dolphins. Five free coasts and three more in the Premium preview.",
    cardSize: "full",
    cardTags: ["In testing", "SpriteKit"],
    statusLabel: "In testing",
    theme: { pb: "#d9f3ee", pi: "#102540", pa: "#076962" },
    motif: "ocean",
    metaDescription: "How David Glover built Tidal Fiasco, a one-touch iPhone jet ski game with Coast Guard pursuits, personal rivals, five free coasts and three more in the Premium preview.",
    heroTitle: "Tidal Fiasco",
    heroLead: "Outrun the Coast Guard. Race your best ride. Or take your thumb off the screen and follow the dolphins.",
    summaryHeading: "One thumb, eight coasts.",
    summary: [
      "The ski moves forward on its own. Tap to jump, hold to rotate and release to line up the landing with the next wave.",
      "In Journey, clipping an obstacle lets the Coast Guard close in. A clean backflip can give you room to escape. In Free Ride, you can watch a dolphin surface or pause to save a postcard.",
    ],
    facts: [
      { label: "Role", value: "Creator & game director" },
      { label: "Platform", value: "iPhone" },
      { label: "Technology", value: "Swift · SpriteKit · SwiftUI" },
      { label: "Status", value: "In testing" },
    ],
    screenshots: [
      { src: golden, alt: "A rider boosts toward gold rings after a backflip at sunset", caption: "Golden Horizon · Journey" },
      { src: emerald, alt: "A jet ski jumps above a turtle in a turquoise lagoon", caption: "Emerald Shores · Free Ride" },
      { src: starlight, alt: "A rider flips over glowing waves beneath the Milky Way", caption: "Starlight Cove · Free Ride" },
      { src: journal, alt: "The sea turtle entry in the Coastal Journal", caption: "Coastal Journal · Wildlife" },
    ],
    cardScreenshots: [
      { src: golden, alt: "A jet ski accelerating into a sunset", caption: "" },
      { src: starlight, alt: "A backflip above a moonlit cove", caption: "" },
    ],
    case: {
      kind: "prose",
      sections: [
        {
          id: "free-play",
          eyebrow: "Free",
          heading: "From sunset to starlight.",
          paragraphs: [
            "Start at Golden Horizon. Each set of Journey goals opens another stretch of water, through Emerald Shores, Tempest Reach and Silver Tide to Starlight Cove.",
          ],
          items: [
            { title: "Learn the water", text: "Try the tutorial, then practise ten tricks in Trick School. Chain clean landings for combos and boost across three difficulty settings." },
            { title: "Lose the patrol", text: "Hit an obstacle and Briggs closes in. Raise your wanted level and Vega and Holt can join the chase." },
            { title: "Race yourself", text: "Race your last or best ride as a ghost for distance, or aim for more rings or style points. Share a replay of the moment you win." },
            { title: "Make it yours", text: "Save three rider designs in the Marina. Earn XP across 30 levels and five mastery tracks with daily missions and weekly challenges." },
            { title: "Take a detour", text: "Try Storm Sprint or Hidden Grotto. In hazard-free Free Ride, spot turtles and dolphins for the Coastal Journal and save postcards." },
          ],
        },
        {
          id: "premium-play",
          eyebrow: "Premium preview",
          heading: "Three wilder coasts.",
          paragraphs: [
            "Premium starts at Aurora Fjord. Beat Northern Lights to reach Ember Caldera, then clear Eruption to light up Neon Harbour. Night Chain is waiting there.",
          ],
          items: [
            { title: "Earn the next run", text: "Complete the coast challenges to unlock Hydroflight. Take to the air, then thread your way through Mega Yacht Runs." },
            { title: "Stay ahead", text: "Outrun a wall of water in Tsunami Escape, navigate Polar Expedition and shake off the patrol in Midnight Pursuit." },
            { title: "Find the finale", text: "Put your combos to work in Stunt Championship, then solve constellation puzzles in Ocean Mysteries." },
            { title: "Watch the deep", text: "Look for the dorsal fin of an orca or the splash of a breaching humpback." },
            { title: "Meet the crew", text: "Ride as Sora, Rook or Echo and pair exclusive outfits with new jet skis." },
          ],
          callout: "I’m testing Premium as a one-time unlock with simulated purchases. It isn’t on sale yet.",
        },
        {
          eyebrow: "The ride",
          heading: "Giving the ski some weight.",
          paragraphs: [
            "The early ride was too bumpy. I stretched the swells, added calmer stretches and gave the rider more compression on landing. The spray and engine surge make a boost feel faster, while a small camera pullback gives you room to see the next jump.",
            "SpriteKit draws the water from the same wave calculations that guide the ski. The simulation advances 120 times a second, independently of how often the screen redraws. That lets me replay the same jump while tuning the landing.",
          ],
        },
        {
          eyebrow: "Playtesting",
          heading: "How forgiving should a landing be?",
          paragraphs: [
            "I compared 429 scripted jump sequences on each difficulty. On Hard, a small change to the angle and impact limits raised credited flips from 65 to 78. The same 91 landings still counted as severe.",
            "I tested the ride on my iPhone 13. The playable tutorial lets you try the timing yourself before you start your first Journey.",
          ],
          cta: { label: "Player support", href: "https://swellbound.dayglow2342.chatgpt.site/" },
        },
        {
          eyebrow: "Offline play",
          heading: "A daily challenge without a login.",
          paragraphs: [
            "Daily Tide uses the date to pick a coast and a starting point. The course changes at midnight UTC, even offline. Players can design up to three riders in the Marina. Their riders, records, unlocks and postcards stay on the device.",
          ],
          cta: { label: "Privacy policy", href: "https://swellbound.dayglow2342.chatgpt.site/privacy" },
        },
      ],
    },
    next: { slug: "faya-vault", label: "Faya Vault" },
  },
  {
    slug: "faya-vault",
    name: "Faya Vault",
    eyebrow: "Personal · Archiving",
    cardBlurb: "A Mac app I built to archive my films to Google Drive overnight, one episode at a time.",
    cardSize: "full",
    cardTags: ["macOS", "SwiftUI"],
    statusLabel: "In personal use",
    theme: { pb: "#ffebce", pi: "#191b21", pa: "#984100" },
    motif: "archive",
    metaDescription: "How David Glover built Faya Vault, a native macOS app for scheduled Google Drive uploads, file verification and selective restores on a limited data plan.",
    heroTitle: "Faya Vault",
    heroLead: "My footage was filling up an external drive. I had space on Google Drive and a few hours of affordable data each night.",
    summaryHeading: "What happens at 4:30 a.m.?",
    summary: [
      "I wanted to archive 180 GB of production files for Faya Side Studios. My overnight data window runs from midnight to 4:30 in Ghana. An episode could easily take more than one night.",
      "I built Vault so I could pick a folder once, close the window and go to bed. With the Mac awake and Vault running, the queue can stop when the window closes and pick up where it left off the next night.",
    ],
    facts: [
      { label: "Role", value: "Product design & engineering" },
      { label: "Platform", value: "macOS" },
      { label: "Technology", value: "SwiftUI · Google Drive API" },
      { label: "Status", value: "In personal use" },
    ],
    screenshots: [vaultScreens.scheduled, vaultScreens.gallery, vaultScreens.data],
    cardScreenshots: [vaultScreens.scheduled],
    case: {
      kind: "rich",
      problem: {
        heading: "An archive has to survive a bad night.",
        items: [
          { title: "Power cuts", text: "When the power goes out halfway through a file, starting over costs another night of data." },
          { title: "A fixed allowance", text: "An upload can run past the end of a bundle. Even a failed attempt can use up part of it." },
          { title: "One missing scene", text: "If I need a single shot for a new edit, downloading the entire episode wastes time and data." },
        ],
        answer: "It saves progress as Drive confirms each block, tracks the data spent on attempts and keeps a searchable catalogue of verified files on my Mac.",
      },
      walk: [
        { images: [vaultScreens.live], heading: "Give each episode a turn", text: "I can move an urgent episode to the front of the waiting list without interrupting the current upload. In continuous mode, the next one starts after verification if there’s still time and data." },
        { images: [vaultScreens.data], heading: "Leave room for retries", text: "I set a daily allowance and hold some back. The chart shows what Vault counted across Drive accounts, including retries. I can compare that estimate with my provider’s figures." },
        { images: [vaultScreens.detail], heading: "Bring back a single scene", text: "I can browse the catalogue offline, even with the original disk unplugged. Once connected, I select the files I need and Vault checks the restored copies against the upload receipt." },
        { images: [vaultScreens.review], heading: "Decide what can leave the disk", text: "The default review estimates space after a verified restore. For replaceable footage, I can choose a separate upload-only review. Vault rechecks the files and asks me to confirm the exact paths before moving anything to Trash." },
      ],
      principles: [
        { title: "Count attempts, show progress", text: "The meter counts data spent on transfer attempts. The progress bar advances only when Drive confirms the bytes." },
        { title: "Keep the original in my hands", text: "Nightly access is opt-in and read-only. A saved upload permission can never authorise removing a local file." },
        { title: "Finish the checks first", text: "Vault compares file sizes and SHA-256 checksums. A folder gets its receipt only once every batch has verified." },
        { title: "Keep a way back", text: "An encrypted export lets me recover the catalogue on another Mac. The media stays on Drive, and sign-in details stay out of the backup." },
      ],
      buildHeading: "From one test file to a nightly queue.",
      built: [
        "I worked with Codex in small releases, starting with local copies and restores. I tested interrupted transfers with simulated network failures before trusting the queue with my own work.",
        "The SwiftUI app streams large files in 4 MiB blocks. SQLite holds the file list and verification receipts. Keychain protects credentials and resumable session details. After an interruption, Vault asks Drive how much it received before sending another block.",
      ],
      stack: ["Swift", "SwiftUI", "Google Drive API", "SQLite", "Keychain", "CryptoKit"],
      status: { heading: "On my Mac", text: "I use Faya Vault 3.0 for my own productions. I’ve frozen the feature set to focus on reliability and documentation." },
      disclaimer: "These screenshots show the app running with sample files and simulated transfer data.",
    },
    next: { slug: "hubtel", label: "Hubtel" },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
