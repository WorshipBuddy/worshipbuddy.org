import JsonLd from "@/components/JsonLd";
import { pageMetadata, softwareAppJsonLd } from "@/lib/seo";

// The page itself is a client component, so its metadata and JSON-LD live here.
export const metadata = pageMetadata({
  title: "WorshipBuddy — Free Worship Song & Setlist Management App",
  description:
    "WorshipBuddy is free worship song and setlist management for church teams, with chords, instant transposition, and shared sets. From a 501(c)(3) nonprofit.",
  path: "/worship-buddy",
});

const appJsonLd = softwareAppJsonLd({
  name: "WorshipBuddy",
  path: "/worship-buddy",
  description:
    "WorshipBuddy is a free song library and setlist manager for worship teams, with lyrics, chords, instant transposition, and shared sets.",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS, Android",
});

export default function WorshipBuddyLayout({ children }) {
  return (
    <>
      {children}
      <JsonLd data={appJsonLd} />
    </>
  );
}
