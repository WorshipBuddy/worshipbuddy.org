import { pageMetadata } from "@/lib/seo";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Donate to WorshipBuddy — Help Keep Church Software Free",
  description:
    "Support WorshipBuddy, a 501(c)(3) nonprofit (EIN 93-3532161). Tax-deductible donations keep our church software free for every church, with no ads or fees.",
  path: "/donate",
});

export default function DonateLayout({ children }) {
  return children;
}
