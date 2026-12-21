import JsonLd from "@/components/JsonLd";
import { pageMetadata, softwareAppJsonLd, faqJsonLd, captionBuddyFaqs } from "@/lib/seo";

// The page itself is a client component, so its metadata and JSON-LD live here.
export const metadata = pageMetadata({
  title: "CaptionBuddy — Free Live Captions & Translation for Churches",
  description:
    "CaptionBuddy is free live captioning and translation for church services on Mac and Windows. Speech recognition runs on your own computer, with captions in 108 languages, or on a lighter laptop with your church's own AssemblyAI account. Built by a 501(c)(3) nonprofit.",
  path: "/caption-buddy",
});

const appJsonLd = softwareAppJsonLd({
  name: "CaptionBuddy",
  path: "/caption-buddy",
  description:
    "CaptionBuddy is free live captioning and translation software for church services. Speech recognition and translation run on the captioning computer, with output to a caption screen, lower third, NDI, phones, OBS and YouTube Live.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "macOS (Apple Silicon), Windows",
  featureList: [
    "Live captions in 108 languages, recognized on your own computer",
    "Live translation into up to 10 languages at once",
    "Caption screen, lower third, and NDI output",
    "Phone viewer on the church Wi-Fi with a QR code",
    "Captions into OBS and YouTube Live",
    "Live correction by the operator, or from another computer",
    "Exact song lyrics and Bible text from PresenterBuddy",
    "Export as text, CSV, SRT, or VTT",
    "On-device training that learns your church's voices",
    "Optional cloud captions with your church's own AssemblyAI account, for lighter computers",
    "Remote review: volunteers correct unsure lines from ChurchBuddy on the web",
  ],
  downloadUrl: [
    "https://github.com/WorshipBuddy/CaptionBuddy-Downloads/releases/download/desktop-latest/CaptionBuddy-macOS-AppleSilicon.dmg",
    "https://github.com/WorshipBuddy/CaptionBuddy-Downloads/releases/download/desktop-latest/CaptionBuddy-Windows-Setup.exe",
  ],
});

export default function CaptionBuddyLayout({ children }) {
  return (
    <>
      {children}
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(captionBuddyFaqs)} />
    </>
  );
}
