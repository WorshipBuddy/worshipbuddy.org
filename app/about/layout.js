import { pageMetadata } from "@/lib/seo";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "About WorshipBuddy — The Nonprofit Behind Free Church Software",
  description:
    "Meet the team behind WorshipBuddy, a 501(c)(3) nonprofit of worship leaders and engineers building free church software for ministries of every size.",
  path: "/about",
});

export default function AboutLayout({ children }) {
  return children;
}
