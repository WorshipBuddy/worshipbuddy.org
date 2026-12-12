import JsonLd from "@/components/JsonLd";
import { pageMetadata, softwareAppJsonLd } from "@/lib/seo";

// The page itself is a client component, so its metadata and JSON-LD live here.
export const metadata = pageMetadata({
  title: "BibleBuddy — Free Offline Bible App for iOS & Android",
  description:
    "BibleBuddy is a free Bible app for iOS and Android with offline reading, audio, and reading plans. Built by a 501(c)(3) nonprofit — no ads, free forever.",
  path: "/bible-buddy",
});

const appJsonLd = softwareAppJsonLd({
  name: "BibleBuddy",
  path: "/bible-buddy",
  description:
    "BibleBuddy is a free Bible reading app with offline reading, audio Bible, reading plans, and live Read in Church sync with your congregation.",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS, Android",
  featureList: [
    "Offline Bible reading",
    "Audio Bible narration",
    "Reading plans and streaks",
    "Full-text Scripture search",
    "Bookmarks and highlights",
    "Reading insights",
    "Friends and church community",
    "Live Read in Church sync with PresenterBuddy"
  ],
  downloadUrl: [
    "https://apps.apple.com/us/app/biblebuddy-by-worshipbuddy/id6793217168",
    "https://play.google.com/store/apps/details?id=org.worshipbuddy.biblebuddy"
  ],
});

export default function BibleBuddyLayout({ children }) {
  return (
    <>
      {children}
      <JsonLd data={appJsonLd} />
    </>
  );
}
