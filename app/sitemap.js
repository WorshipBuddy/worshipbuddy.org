import { SITE_URL } from "@/lib/seo";

// Public marketing pages only. Helper pages in /public (deeplink, lyrics,
// music, sets, read, songbook) are app redirect targets and are excluded.
const routes = [
  { path: "/", priority: 1.0 },
  { path: "/church-buddy", priority: 0.9 },
  { path: "/worship-buddy", priority: 0.9 },
  { path: "/presenter-buddy", priority: 0.9 },
  { path: "/bible-buddy", priority: 0.9 },
  { path: "/caption-buddy", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/donate", priority: 0.6 },
  { path: "/changelog", priority: 0.5 },
  { path: "/feedback", priority: 0.4 },
  { path: "/privacy-security", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/acceptable-use", priority: 0.3 },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
