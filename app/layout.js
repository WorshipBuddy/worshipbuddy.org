import Nav from "@/components/Nav";
import BibleBuddyIntroModal from "@/components/BibleBuddyIntroModal";
import "./globals.css";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME, OG_IMAGE, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

// Defaults for pages that don't set their own metadata. No canonical/og:url
// here: those are per-page so sub-pages never canonicalize to the homepage.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "WorshipBuddy | Free Worship Tools for Every Church",
  description:
    "WorshipBuddy is a 501(c)(3) nonprofit building free tools for worship teams — song management, church scheduling, and presentation software.",
  openGraph: {
    title: "WorshipBuddy",
    description: "Free worship tools for every church — song management, scheduling, and presentation software.",
    siteName: SITE_NAME,
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-surface">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#10245c" />
        <meta name="msapplication-TileColor" content="#10245c" />
        <meta name="theme-color" content="#ffffff" />
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-9X4NEJ7Z5T" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9X4NEJ7Z5T');
              gtag('config', 'G-6N7T58L8H2');
            `,
          }}
        />
      </head>
      <body className="font-sans bg-surface text-gray-700 min-h-screen antialiased">
        <Nav />
        <main>
          {children}
        </main>
        <BibleBuddyIntroModal />
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </body>
    </html>
  );
}
