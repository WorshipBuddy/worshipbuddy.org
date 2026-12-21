// Shared SEO helpers: canonical URLs, Open Graph / Twitter metadata, and JSON-LD.
// Plain module (no "use client") so server layouts can import it.

export const SITE_URL = "https://worshipbuddy.org";
export const SITE_NAME = "WorshipBuddy";
export const OG_IMAGE = {
  url: "/mockups2.png",
  width: 1974,
  height: 1632,
  alt: "WorshipBuddy apps on phone, tablet, and desktop",
};

export const ORG_ID = `${SITE_URL}/#organization`;

/**
 * Build a full Next.js metadata object for a page. Next shallow-merges
 * openGraph/twitter, so every page sets the complete objects here.
 */
export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": ORG_ID,
  name: "WorshipBuddy Company",
  alternateName: "WorshipBuddy",
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  description:
    "WorshipBuddy Company is a 501(c)(3) nonprofit providing free church software: ChurchBuddy, WorshipBuddy, PresenterBuddy, BibleBuddy, and CaptionBuddy.",
  nonprofitStatus: "Nonprofit501c3",
  taxID: "93-3532161",
  email: "info@worshipbuddy.org",
  sameAs: [
    "https://www.instagram.com/worshipbuddy/",
    "https://www.linkedin.com/company/worshipbuddy/",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": ORG_ID },
};

export function softwareAppJsonLd({ name, path, description, applicationCategory, operatingSystem, featureList, downloadUrl }) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    url: `${SITE_URL}${path}`,
    description,
    applicationCategory,
    operatingSystem,
    ...(featureList && { featureList }),
    ...(downloadUrl && { downloadUrl }),
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": ORG_ID },
  };
}

export function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

// ChurchBuddy FAQ: rendered visibly on /church-buddy and as FAQPage JSON-LD.
export const churchBuddyFaqs = [
  {
    q: "Is ChurchBuddy really free?",
    a: "Yes. ChurchBuddy is built by WorshipBuddy Company, a 501(c)(3) nonprofit. It is 100% free forever, with no ads, no hidden fees, and no premium tiers.",
  },
  {
    q: "Can I switch from Planning Center to ChurchBuddy?",
    a: "Yes. ChurchBuddy has a 4-step import wizard that brings over your people, households, teams, services, groups, giving, attendance, and events from Planning Center.",
  },
  {
    q: "What does ChurchBuddy include?",
    a: "People directory, volunteer scheduling, events with QR check-in, Sunday school, communications, room booking, online giving, and a form builder — in one free platform.",
  },
  {
    q: "Do I need separate accounts for each app?",
    a: "No. One WorshipBuddy account works across ChurchBuddy, WorshipBuddy, and BibleBuddy, and PresenterBuddy connects to your church with a pairing code. Start by creating your church organization in ChurchBuddy.",
  },
];

// CaptionBuddy FAQ: rendered visibly on /caption-buddy and as FAQPage JSON-LD.
export const captionBuddyFaqs = [
  {
    q: "Is CaptionBuddy really free?",
    a: "Yes. CaptionBuddy is built by WorshipBuddy Company, a 501(c)(3) nonprofit. It is free forever, with no ads, no subscription, and no per-minute fees. The one thing that can cost money is optional: cloud captions use your church's own AssemblyAI account, which AssemblyAI bills directly. WorshipBuddy never charges for it.",
  },
  {
    q: "Does the audio leave our computer?",
    a: "Not unless you turn it on. Out of the box, speech recognition and translation run on the captioning computer, so the audio of your service is never uploaded. Two optional features send more, each with a consent step: cloud captions stream the audio to AssemblyAI under your church's own account, and remote review uploads short clips of the lines CaptionBuddy wasn't sure of so people at your church can check them, deleted once checked or after 14 days. Caption text goes only where you turn it on: your own screens, phones on your Wi-Fi, OBS or YouTube, or WorshipBuddy's servers so the ChurchBuddy app can show it.",
  },
  {
    q: "What computer do we need?",
    a: "A Mac with Apple Silicon (M1 or newer) running macOS 13.3 or later, or a 64-bit Windows PC. To caption on the computer itself, 16 GB of memory is recommended and a graphics card (NVIDIA, AMD or Intel) makes captions faster. A lighter laptop can turn on cloud captions instead, so AssemblyAI does the listening. Intel Macs are not supported.",
  },
  {
    q: "Which languages does it support?",
    a: "It recognizes 108 languages, including Indian languages such as Malayalam, Hindi, and Tamil, and translates into up to 10 languages at the same time.",
  },
  {
    q: "Do we need internet during the service?",
    a: "Not when captions run on your computer. You download the speech and translation models once (about 0.5 GB for speech and 1.9 GB for translation), and after that captions work offline. Internet is only needed for the ChurchBuddy app, OBS, or YouTube outputs. Cloud captions need a steady connection; if it drops mid-service, CaptionBuddy carries on with the computer's own speech model, if it's downloaded.",
  },
  {
    q: "What are cloud captions?",
    a: "An optional way to caption on a computer that is too light to recognize speech itself. Your church creates an AssemblyAI account and pastes its API key into CaptionBuddy; AssemblyAI then recognizes the speech, and can translate it too. It costs about $0.30 an hour of speech at AssemblyAI's list price, billed to your church by AssemblyAI. The connection closes during songs and silence, so that time isn't billed, and you can set a monthly limit. It covers 32 languages, not including Malayalam, Tamil or Telugu.",
  },
  {
    q: "Can volunteers fix captions after the service?",
    a: "Yes, with remote review. Lines CaptionBuddy wasn't sure of appear in ChurchBuddy on the web for anyone your church gives the review permission. They listen to a short clip and fix the text, and the correction goes back to the captioning computer, which learns from it.",
  },
];
