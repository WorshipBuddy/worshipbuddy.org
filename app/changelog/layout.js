import { pageMetadata } from "@/lib/seo";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Changelog — Updates to the Free WorshipBuddy Suite",
  description:
    "Release notes for the free WorshipBuddy suite of church apps from our 501(c)(3) nonprofit: ChurchBuddy, WorshipBuddy, PresenterBuddy, and BibleBuddy.",
  path: "/changelog",
});

export default function ChangelogLayout({ children }) {
  return children;
}
