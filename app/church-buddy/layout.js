import JsonLd from "@/components/JsonLd";
import { pageMetadata, softwareAppJsonLd, faqJsonLd, churchBuddyFaqs } from "@/lib/seo";

// The page itself is a client component, so its metadata and JSON-LD live here.
export const metadata = pageMetadata({
  title: "ChurchBuddy — Free Church Management Software | Planning Center Alternative",
  description:
    "ChurchBuddy is free church management software from a 501(c)(3) nonprofit: people, volunteer scheduling, check-in, and a Planning Center import wizard.",
  path: "/church-buddy",
});

const appJsonLd = softwareAppJsonLd({
  name: "ChurchBuddy",
  path: "/church-buddy",
  description:
    "ChurchBuddy is free church management software with a people directory, volunteer scheduling, QR check-in, Sunday school, giving, and a Planning Center import wizard.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  featureList: [
    "People directory",
    "Volunteer scheduling with conflict warnings",
    "Event registration and QR check-in",
    "Sunday school portals",
    "Communications: announcements, push notifications, SMS",
    "Room and resource booking",
    "Form builder",
    "Online giving",
    "Planning Center import wizard"
  ],
  downloadUrl: [
    "https://church.worshipbuddy.org/login",
    "https://apps.apple.com/us/app/churchbuddy-app/id6747605543",
    "https://play.google.com/store/apps/details?id=org.worshipbuddycompany.ScheduleBuddyApp"
  ],
});

export default function ChurchBuddyLayout({ children }) {
  return (
    <>
      {children}
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(churchBuddyFaqs)} />
    </>
  );
}
