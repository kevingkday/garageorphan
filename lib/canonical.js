// Production host redirects. Preview hosts (workers.dev, localhost) are left alone
// so local development and Cloudflare preview URLs keep working.
const PRODUCTION_HOSTS = new Set(["garageorphan.com", "www.garageorphan.com"]);

function visitorScheme(request, url) {
  const visitor = request.headers.get("CF-Visitor");
  if (visitor) {
    try {
      const parsed = JSON.parse(visitor);
      if (parsed && (parsed.scheme === "http" || parsed.scheme === "https")) {
        return parsed.scheme;
      }
    } catch {
      // Ignore a malformed edge header and fall through.
    }
  }

  const forwarded = (request.headers.get("X-Forwarded-Proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (forwarded === "http" || forwarded === "https") return forwarded;

  return url.protocol === "http:" ? "http" : "https";
}

// Returns the https://garageorphan.com URL to send the browser to, or null
// when the request is already on the canonical origin (or is not a production host).
export function canonicalRedirectUrl(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;

  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  if (!PRODUCTION_HOSTS.has(host)) return null;

  const scheme = visitorScheme(request, url);
  const needsHttps = scheme === "http";
  const needsApex = host === "www.garageorphan.com";
  if (!needsHttps && !needsApex) return null;

  return "https://garageorphan.com" + url.pathname + url.search;
}
