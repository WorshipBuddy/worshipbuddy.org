import JsonLd from "@/components/JsonLd";
import { pageMetadata, softwareAppJsonLd } from "@/lib/seo";

// The page itself is a client component, so its metadata and JSON-LD live here.
export const metadata = pageMetadata({
  title: "PresenterBuddy — Free Church Presentation & Lyrics Software",
  description:
    "PresenterBuddy is free church presentation software for lyrics, Bible verses, and announcements on Mac and Windows. Built by a 501(c)(3) nonprofit. No ads.",
  path: "/presenter-buddy",
});

const appJsonLd = softwareAppJsonLd({
  name: "PresenterBuddy",
  path: "/presenter-buddy",
  description:
    "PresenterBuddy is free church presentation software for projecting song lyrics, Bible verses, and announcements, from a simple lyrics display to a full production suite.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "macOS, Windows",
  featureList: [
    "Song lyrics from the WorshipBuddy songbook",
    "Dual display output",
    "Bible verses in multiple versions",
    "Announcement slides",
    "Live preview",
    "Studio edition: NDI output, stage display, remote control, MIDI and OSC, import from ProPresenter, EasyWorship, MediaShout, OpenLP, and PowerPoint"
  ],
  downloadUrl: [
    "https://github.com/WorshipBuddy/PresenterBuddy-Downloads/releases/download/lite-latest/PresenterBuddy-Mac-Installer.dmg",
    "https://github.com/WorshipBuddy/PresenterBuddy-Downloads/releases/download/lite-latest/PresenterBuddy-Windows-Setup.exe"
  ],
});

export default function PresenterBuddyLayout({ children }) {
  return (
    <>
      {children}
      <JsonLd data={appJsonLd} />
    </>
  );
}
