// Canonical paths for every static page. `asset` is the file the Worker
// reads from the asset bundle. Sitemap entries are built from this list
// plus the news archive, so a new guide has to be added here.
export const SITE_PAGES = [
  { path: "/", asset: "/index.html", changefreq: "weekly", priority: "1.0" },
  { path: "/guides", asset: "/guides/index.html", changefreq: "monthly", priority: "0.8" },
  {
    path: "/guides/charging-an-ev-in-an-apartment-or-condo",
    asset: "/guides/charging-an-ev-in-an-apartment-or-condo/index.html",
    changefreq: "monthly",
    priority: "0.9"
  },
  {
    path: "/guides/right-to-charge",
    asset: "/guides/right-to-charge/index.html",
    changefreq: "monthly",
    priority: "0.9"
  },
  {
    path: "/guides/street-parking-and-curbside-charging",
    asset: "/guides/street-parking-and-curbside-charging/index.html",
    changefreq: "monthly",
    priority: "0.9"
  },
  {
    path: "/guides/resources",
    asset: "/guides/resources/index.html",
    changefreq: "monthly",
    priority: "0.8"
  },
  { path: "/news", asset: null, changefreq: "weekly", priority: "0.8" },
  { path: "/privacy", asset: "/privacy/index.html", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", asset: "/terms/index.html", changefreq: "yearly", priority: "0.3" }
];

export const SECURITY_HEADERS = {
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload"
};
