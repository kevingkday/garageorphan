import { canonicalRedirectUrl } from "./canonical.js";
import { renderNewsArticle, renderNewsIndex, renderNotFound, renderSitemap, sortArticles } from "./news-pages.js";
import { SECURITY_HEADERS, SITE_PAGES } from "./site-pages.js";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalizedPath(pathname) {
  let path = pathname;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path.endsWith("/index.html")) {
    const pretty = path.slice(0, -"/index.html".length) || "/";
    if (SITE_PAGES.some((page) => page.path === pretty)) path = pretty;
  }
  return path;
}

function redirect(location) {
  return new Response(null, {
    status: 301,
    headers: {
      Location: location,
      ...SECURITY_HEADERS
    }
  });
}

function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300, must-revalidate",
      ...SECURITY_HEADERS
    }
  });
}

async function loadArchive(env) {
  try {
    const response = await env.ASSETS.fetch(new Request("https://assets.local/news-archive.json"));
    if (!response.ok) return { lastUpdated: "", articles: [] };
    const data = await response.json();
    return {
      lastUpdated: typeof data.lastUpdated === "string" ? data.lastUpdated : "",
      articles: sortArticles(Array.isArray(data.articles) ? data.articles : [])
    };
  } catch {
    return { lastUpdated: "", articles: [] };
  }
}

// GET/HEAD routing for canonical hosts and for pages the asset bundle does not
// map on its own (the news archive and the sitemap). Returns null to fall
// through to the static asset.
export async function routeGet(request, env) {
  const url = new URL(request.url);
  const path = normalizedPath(url.pathname);
  const originRedirect = canonicalRedirectUrl(request);

  if (originRedirect || path !== url.pathname) {
    let location = null;
    if (originRedirect) {
      const dest = new URL(originRedirect);
      dest.pathname = path;
      dest.search = url.search;
      const current = new URL(request.url);
      const same =
        current.protocol === dest.protocol &&
        current.hostname === dest.hostname &&
        current.pathname === dest.pathname &&
        current.search === dest.search;
      if (!same) location = dest.origin + dest.pathname + dest.search;
    } else {
      const host = url.hostname.toLowerCase();
      location =
        host === "garageorphan.com" || host === "www.garageorphan.com"
          ? "https://garageorphan.com" + path + url.search
          : path + url.search;
    }
    if (location) return redirect(location);
  }

  if (path === "/sitemap.xml") {
    const archive = await loadArchive(env);
    return new Response(renderSitemap(archive), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, must-revalidate",
        ...SECURITY_HEADERS
      }
    });
  }

  if (path === "/news") {
    return htmlResponse(renderNewsIndex(await loadArchive(env)));
  }

  if (path.startsWith("/news/")) {
    const slug = decodeURIComponent(path.slice("/news/".length));
    if (!SLUG.test(slug)) return htmlResponse(renderNotFound(), 404);
    const archive = await loadArchive(env);
    const article = archive.articles.find((item) => item.slug === slug);
    if (!article) return htmlResponse(renderNotFound(), 404);
    const related = archive.articles
      .filter((item) => item.weekOf === article.weekOf && item.slug !== slug)
      .slice(0, 5);
    return htmlResponse(renderNewsArticle(article, related));
  }

  const page = SITE_PAGES.find((item) => item.path === path && item.asset);
  if (page) {
    const assetUrl = new URL(page.asset, url.origin);
    return env.ASSETS.fetch(new Request(assetUrl, { method: request.method, headers: request.headers }));
  }

  return null;
}
