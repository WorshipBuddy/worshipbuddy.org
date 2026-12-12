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
    "ChurchBuddy is free church management software for ministries, volunteer scheduling, and role assignments, available on the web, iOS, and Android.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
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
