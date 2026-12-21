import { escapeHtml, renderPage } from "./chrome.js";
import { SITE_PAGES } from "./site-pages.js";

const ORIGIN = "https://garageorphan.com";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return escapeHtml(dateStr);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

function weekLabel(weekOf) {
  return weekOf ? `Week of ${formatDate(weekOf)}` : "Undated";
}

export function sortArticles(articles) {
  return [...articles].sort((a, b) => {
    const byWeek = String(b.weekOf || "").localeCompare(String(a.weekOf || ""));
    if (byWeek) return byWeek;
    const byDate = String(b.date || "").localeCompare(String(a.date || ""));
    if (byDate) return byDate;
    return String(a.title || "").localeCompare(String(b.title || ""));
  });
}

function articleCard(article) {
  const href = `${ORIGIN}/news/${article.slug}`;
  return `
    <article class="bg-white p-6 rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-brand-500 transition-all duration-200 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">${escapeHtml(article.category || "Urban EV News")}</span>
          <time datetime="${escapeHtml(article.date || "")}" class="text-xs font-mono text-slate-500 font-medium">${formatDate(article.date)}</time>
        </div>
        <h3 class="text-lg font-bold text-slate-900 leading-snug">
          <a href="${href}" class="hover:text-brand-600 transition-colors">${escapeHtml(article.title)}</a>
        </h3>
        <p class="text-slate-600 text-sm leading-relaxed mt-2.5">${escapeHtml(article.summary)}</p>
      </div>
      <div class="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
        <span class="text-xs font-semibold text-slate-500">${escapeHtml(article.source || "Source")}</span>
        <a href="${href}" class="text-brand-600 hover:text-brand-700 text-xs font-bold">Read summary</a>
      </div>
    </article>`;
}

export function renderNewsIndex(archive) {
  const articles = sortArticles(archive.articles || []);
  const groups = [];
  for (const article of articles) {
    const key = article.weekOf || "";
    const last = groups[groups.length - 1];
    if (!last || last.weekOf !== key) groups.push({ weekOf: key, articles: [article] });
    else last.articles.push(article);
  }

  const groupsHtml = groups.length
    ? groups.map((group) => `
      <section class="mb-14">
        <h2 class="text-xl font-bold text-slate-900 mb-6">${weekLabel(group.weekOf)}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${group.articles.map(articleCard).join("")}
        </div>
      </section>`).join("")
    : `<p class="text-slate-600">No archived articles yet.</p>`;

  const updated = archive.lastUpdated
    ? `<p class="text-sm text-slate-500 mt-3">Archive updated ${formatDate(archive.lastUpdated)}. The homepage shows the current week. Older weeks stay on this page.</p>`
    : "";

  const main = `
    <section class="py-12 md:py-16 bg-light-grid border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-sm font-semibold text-brand-700 mb-3"><a href="/" class="hover:underline">Home</a> <span class="text-slate-400">/</span> News archive</p>
        <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Garage Orphan news archive</h1>
        <p class="text-lg text-slate-600 mt-4 max-w-3xl">Each week GarageOrphan writes a short summary of reporting on apartment, condo, and street-parking EV charging. Those summaries stay here after the homepage moves on to the next week. The original reporting is linked from each summary.</p>
        ${updated}
      </div>
    </section>
    <section class="py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${groupsHtml}
      </div>
    </section>`;

  return renderPage({
    title: "News archive | GarageOrphan",
    description: "GarageOrphan's own summaries of apartment, condo, and curbside EV charging news, kept after each weekly update.",
    canonical: `${ORIGIN}/news`,
    current: "news",
    main
  });
}

export function renderNewsArticle(article, related) {
  const canonical = `${ORIGIN}/news/${article.slug}`;
  const relatedHtml = related.length
    ? `<aside class="mt-12">
        <h2 class="text-lg font-bold text-slate-900 mb-4">More from the week of ${formatDate(article.weekOf)}</h2>
        <ul class="space-y-3">
          ${related.map((item) => `<li><a class="text-brand-700 font-semibold hover:underline" href="${ORIGIN}/news/${item.slug}">${escapeHtml(item.title)}</a> <span class="text-slate-500 text-sm">(${escapeHtml(item.source || "")})</span></li>`).join("")}
        </ul>
      </aside>`
    : "";

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.date || article.weekOf || undefined,
    dateModified: article.weekOf || article.date || undefined,
    description: article.summary,
    author: { "@type": "Organization", name: "GarageOrphan", url: `${ORIGIN}/` },
    publisher: {
      "@type": "Organization",
      name: "GarageOrphan",
      url: `${ORIGIN}/`,
      logo: { "@type": "ImageObject", url: `${ORIGIN}/og-image.png` }
    },
    mainEntityOfPage: canonical,
    isBasedOn: article.url || undefined
  });

  const main = `
    <article class="py-12 md:py-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-sm font-semibold text-brand-700 mb-3"><a href="/" class="hover:underline">Home</a> <span class="text-slate-400">/</span> <a href="/news" class="hover:underline">News archive</a></p>
        <div class="flex flex-wrap items-center gap-3 mb-4">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">${escapeHtml(article.category || "Urban EV News")}</span>
          <time datetime="${escapeHtml(article.date || "")}" class="text-xs font-mono text-slate-500">${formatDate(article.date)}</time>
          <span class="text-xs font-semibold text-slate-500">${escapeHtml(article.source || "")}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">${escapeHtml(article.title)}</h1>
        <p class="mt-6 text-xs font-bold uppercase tracking-wider text-slate-500">GarageOrphan summary</p>
        <p class="mt-2 text-lg text-slate-700 leading-relaxed">${escapeHtml(article.summary)}</p>
        <div class="mt-8 p-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-600 leading-relaxed">
          This is GarageOrphan's summary, not the full article. The reporting is by ${escapeHtml(article.source || "the original publication")}.
          ${article.url ? `<a class="text-brand-700 font-semibold hover:underline" href="${escapeHtml(article.url)}" target="_blank" rel="noopener noreferrer">Read the original</a>.` : ""}
        </div>
        <p class="mt-8 text-sm"><a class="text-brand-700 font-semibold hover:underline" href="/news">Back to the news archive</a></p>
        ${relatedHtml}
      </div>
    </article>`;

  return renderPage({
    title: `${article.title} | GarageOrphan`,
    description: article.summary,
    canonical,
    current: "news",
    ogType: "article",
    extraHead: `<script type="application/ld+json">${jsonLd.replace(/</g, "\\u003c")}</script>`,
    main
  });
}

export function renderNotFound() {
  const main = `
    <section class="py-20">
      <div class="max-w-3xl mx-auto px-4">
        <h1 class="text-4xl font-extrabold text-slate-900">Page not found</h1>
        <p class="mt-4 text-slate-600">That page is not on GarageOrphan. The <a class="text-brand-700 font-semibold underline" href="/guides">guides</a> and the <a class="text-brand-700 font-semibold underline" href="/news">news archive</a> are the permanent pages.</p>
      </div>
    </section>`;
  return renderPage({
    title: "Page not found | GarageOrphan",
    description: "That page is not on GarageOrphan.",
    canonical: `${ORIGIN}/`,
    main
  });
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderSitemap(archive) {
  const today = (archive.lastUpdated || "2026-12-21").slice(0, 10);
  const urls = SITE_PAGES.map((page) => ({
    loc: ORIGIN + (page.path === "/" ? "/" : page.path),
    lastmod: page.path === "/" || page.path === "/news" ? today : "2026-12-21",
    changefreq: page.changefreq,
    priority: page.priority
  }));

  for (const article of sortArticles(archive.articles || [])) {
    if (!article.slug) continue;
    urls.push({
      loc: `${ORIGIN}/news/${article.slug}`,
      lastmod: article.date || article.weekOf || today,
      changefreq: "yearly",
      priority: "0.6"
    });
  }

  const body = urls.map((url) => `  <url>
    <loc>${xmlEscape(url.loc)}</loc>
    <lastmod>${xmlEscape(url.lastmod)}</lastmod>
    <changefreq>${xmlEscape(url.changefreq)}</changefreq>
    <priority>${xmlEscape(url.priority)}</priority>
  </url>`).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}
