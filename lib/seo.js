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
    a: "Yes. CaptionBuddy is built by WorshipBuddy Company, a 501(c)(3) nonprofit. It is free forever, with no ads, no subscription, and no per-minute fees.",
  },
  {
    q: "Does the audio leave our computer?",
    a: "No. Speech recognition and translation run on the captioning computer, so the audio of your service is never uploaded. Caption text, not audio, goes only where you turn it on: your own screens, phones on your Wi-Fi, OBS or YouTube, or WorshipBuddy's servers so the ChurchBuddy app can show it.",
  },
  {
    q: "What computer do we need?",
    a: "A Mac with Apple Silicon (M1 or newer) running macOS 13.3 or later, or a 64-bit Windows PC. 16 GB of memory is recommended, and a graphics card (NVIDIA, AMD or Intel) makes captions faster. Intel Macs are not supported.",
  },
  {
    q: "Which languages does it support?",
    a: "It recognizes 108 languages, including Indian languages such as Malayalam, Hindi, and Tamil, and translates into up to 10 languages at the same time.",
  },
  {
    q: "Do we need internet during the service?",
    a: "Not for captions or translation. You download the speech and translation models once (about 0.5 GB for speech and 1.9 GB for translation), and after that captions work offline. Internet is only needed for the ChurchBuddy app, OBS, or YouTube outputs.",
  },
];
