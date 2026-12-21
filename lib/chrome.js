export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const NAV = [
  { href: "/#gear", label: "Charging Gear", key: "gear" },
  { href: "/news", label: "News", key: "news" },
  { href: "/guides", label: "Guides", key: "guides" },
  { href: "/#request-kit", label: "Free HOA Letter", key: "letter" },
  { href: "/#faq", label: "Common Questions", key: "faq" }
];

function navClass(current, key, mobile) {
  const active = current === key;
  if (mobile) {
    return active
      ? "block px-3 py-2 rounded-md text-base font-semibold text-brand-700 bg-brand-50"
      : "block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600";
  }
  return active ? "text-brand-700" : "hover:text-brand-600 transition-colors";
}

export function renderPage({
  title,
  description,
  canonical,
  current = "",
  main,
  extraHead = "",
  ogType = "website"
}) {
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const safeCanonical = escapeHtml(canonical);

  const desktopNav = NAV.map(
    (item) => `<a href="${item.href}" class="${navClass(current, item.key, false)}">${item.label}</a>`
  ).join("\n          ");

  const mobileNav = NAV.map(
    (item) => `<a href="${item.href}" class="${navClass(current, item.key, true)}">${item.label}</a>`
  ).join("\n        ");

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-33W0JTDTK9"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-33W0JTDTK9');
  </script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDescription}">
  <link rel="canonical" href="${safeCanonical}">
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:url" content="${safeCanonical}">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:image" content="https://garageorphan.com/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="GarageOrphan. Drive electric. No garage required.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDescription}">
  <meta name="twitter:image" content="https://garageorphan.com/og-image.png">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23059669'><path d='M13 10V3L4 14h7v7l9-11h-7z'/></svg>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: { 50:'#F0FDF4', 100:'#DCFCE7', 500:'#10B981', 600:'#059669', 700:'#047857', 800:'#065F46', 900:'#064E3B' },
            accent: { 50:'#F0F9FF', 500:'#0284C7', 600:'#0369A1' }
          },
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace']
          },
          boxShadow: {
            'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
            'card-hover': '0 12px 24px -6px rgba(0, 0, 0, 0.08), 0 4px 8px -4px rgba(0, 0, 0, 0.04)'
          }
        }
      }
    }
  </script>
  <style>
    body { background-color: #F8FAFC; color: #0F172A; font-family: 'Plus Jakarta Sans', sans-serif; }
    .bg-light-grid {
      background-size: 32px 32px;
      background-image:
        linear-gradient(to right, rgba(15, 23, 42, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(15, 23, 42, 0.03) 1px, transparent 1px);
    }
  </style>
  ${extraHead}
</head>
<body class="min-h-screen flex flex-col antialiased selection:bg-brand-500 selection:text-white">
  <header class="bg-white/95 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <a href="/" class="flex items-center space-x-3 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-500 p-0.5 shadow-sm flex items-center justify-center text-white">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <div>
            <span class="text-xl font-bold tracking-tight text-slate-900 flex items-center">Garage<span class="text-brand-600">Orphan</span></span>
            <span class="text-[11px] font-medium tracking-wide text-slate-500 block -mt-1">The Urban EV Guide</span>
          </div>
        </a>
        <nav class="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
          ${desktopNav}
        </nav>
        <div class="flex items-center space-x-3">
          <a href="/#request-kit" class="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all">Get Free HOA Letter</a>
          <button id="mobileMenuBtn" type="button" aria-label="Toggle navigation menu" class="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none">
            <svg id="menuIconClosed" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            <svg id="menuIconOpened" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <div id="mobileMenu" class="hidden md:hidden py-4 border-t border-slate-100 space-y-2">
        ${mobileNav}
        <div class="pt-2">
          <a href="/#request-kit" class="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg text-sm font-bold text-white bg-brand-600">Get Free HOA Letter</a>
        </div>
      </div>
    </div>
  </header>
  <main class="flex-grow">
    ${main}
  </main>
  <footer class="bg-white border-t border-slate-200 pt-16 pb-12 text-slate-600 text-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
        <div class="md:col-span-2">
          <a href="/" class="flex items-center space-x-3 mb-4">
            <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <span class="text-lg font-bold text-slate-900 tracking-tight">Garage<span class="text-brand-600">Orphan</span>.com</span>
          </a>
          <p class="text-xs text-slate-500 leading-relaxed max-w-sm">Practical guides, charging gear, and a free letter template for EV drivers who live in apartments or condos or park on the street.</p>
        </div>
        <div>
          <h2 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Guides</h2>
          <ul class="space-y-2 text-xs">
            <li><a href="/guides/charging-an-ev-in-an-apartment-or-condo" class="hover:text-brand-600 transition-colors">Apartment and condo charging</a></li>
            <li><a href="/guides/right-to-charge" class="hover:text-brand-600 transition-colors">Right-to-charge rules</a></li>
            <li><a href="/guides/street-parking-and-curbside-charging" class="hover:text-brand-600 transition-colors">Street parking and curbside charging</a></li>
            <li><a href="/guides/resources" class="hover:text-brand-600 transition-colors">Organizations that can help</a></li>
            <li><a href="/news" class="hover:text-brand-600 transition-colors">News archive</a></li>
          </ul>
        </div>
        <div>
          <h2 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Contact</h2>
          <p class="text-xs text-slate-500 mb-3">Corrections, partnerships, and gear testing.</p>
          <a href="mailto:inquire@garageorphan.com" class="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700">inquire@garageorphan.com</a>
        </div>
      </div>
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 GarageOrphan.com. All rights reserved.</p>
        <div class="flex items-center space-x-6">
          <a href="/privacy" class="hover:text-slate-900 transition-colors">Privacy Policy</a>
          <a href="/terms" class="hover:text-slate-900 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
  <script>
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIconClosed = document.getElementById('menuIconClosed');
    const menuIconOpened = document.getElementById('menuIconOpened');
    mobileMenuBtn?.addEventListener('click', () => {
      const isExpanded = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', isExpanded);
      menuIconClosed.classList.toggle('hidden', !isExpanded);
      menuIconOpened.classList.toggle('hidden', isExpanded);
    });
    document.querySelectorAll('#mobileMenu a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconClosed.classList.remove('hidden');
        menuIconOpened.classList.add('hidden');
      });
    });
  </script>
</body>
</html>
`;
}
