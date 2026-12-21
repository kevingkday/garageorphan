# GarageOrphan.com

> **Drive Electric. No Garage Required.**  
> The premier survival resource, curated hardware guide, live news feed, and legal Right-to-Charge action kit for the 40+ million urban and apartment EV drivers.

---

## ⚡ Overview

`garageorphan.com` is a high-conversion, zero-build single-page web portal engineered for rapid deployment to **Cloudflare Pages**. It is crafted with semantic HTML5, modern Tailwind CSS, and vanilla JavaScript with zero heavy framework overhead.

### Key Features
* **Guides:** Evergreen pages for apartment and condo charging, right-to-charge rules in British Columbia, Ontario, and California, street parking, and a directory of organizations.
* **Hero Section:** High-impact technical slate aesthetic with electric emerald and cyan gradients, value proposition, and key urban EV statistics.
* **Dynamic Curated Gear Grid (`products.json`):** Data-driven product showcase (`#gear`) automatically populated from [`products.json`](./products.json) so **GrokBot** can discover and append new Amazon products while preserving your affiliate links.
* **News feed and archive:** The homepage section (`#news`) shows the current [`news.json`](./news.json). [`news-archive.json`](./news-archive.json) keeps every past week as its own page under `/news`. See [`GROKBOT.md`](./GROKBOT.md).
* **Interactive Lead Capture Form:** HOA & landlord Right-to-Charge proposal kit with client-side validation, loading spinner, and simulated or real webhook dispatch.
* **Quick-Reference FAQ Accordion:** ARIA-compliant expandable answers addressing garage orphan realities, Right-to-Charge laws, 120V trickle charging, and P2P driveway charging networks.
* **Security & Performance:** Native Cloudflare Pages `_headers` with strict security policies and 5-minute cache revalidation on JSON feeds.

---

## 🤖 GrokBot Automated News & Product Feeds

See **[`GROKBOT.md`](./GROKBOT.md)** for copy-pasteable prompts and exact JSON schemas to instruct GrokBot to:
1. Update [`news.json`](./news.json) with current Right-to-Charge, curbside charging, and apartment EV news.
2. Append new Amazon products to [`products.json`](./products.json) with `"affiliateUrl": ""` ready for you to drop in your Amazon Associate links.

---

## 🚀 Cloudflare Pages Deployment

### Option 1: Direct Git Integration (Recommended)
1. Push this repository to your GitHub account.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/), navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select this repository.
4. Set the build configuration:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `.` (root directory)
5. Click **Save and Deploy**. Your site will be live on a `*.pages.dev` subdomain and ready for custom domain setup to `garageorphan.com`.

### Option 2: Wrangler CLI Direct Upload
```bash
npx wrangler pages deploy . --project-name=garageorphan
```

---

## ⚙️ Configuration & Customization

### 1. Connecting Your Webhook
Open [`index.html`](./index.html) and locate `WEBHOOK_URL`:
```javascript
const WEBHOOK_URL = "YOUR_WEBHOOK_URL_HERE";
```
Replace `"YOUR_WEBHOOK_URL_HERE"` with your Zapier, Make, Formspree, Discord, or Cloudflare Worker endpoint. If left as-is, the form gracefully falls back to a simulated demo submission so you can test user flows immediately.

### 2. Updating Affiliate Links
Open [`products.json`](./products.json) and look for any product with `"affiliateUrl": ""`. Paste your `https://link.amazon/...` or `https://amzn.to/...` affiliate link into `"affiliateUrl"`. Until `"affiliateUrl"` is filled in, the card automatically falls back to `"amazonUrl"`.

### 3. Contact
Guide corrections, partnerships, and gear testing go to `inquire@garageorphan.com`. The proposal form posts to `/api/contact` on the Worker, which emails the request. The consent checkbox on that form is unticked until the visitor ticks it.
