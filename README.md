# Maxis Fibre Ads Landing Pages

Google Ads landing pages for Maxis Home & Business Fibre. Built on the same winning conversion template as the Unifi LPs.

## Quick Start

```bash
npm install
npm run dev     # runs on localhost:4322
```

## Pages

| URL | Intent | Use for |
|---|---|---|
| `/` | Default | Brand searches, broad keywords |
| `/coverage` | Coverage check | "Is Maxis in my area" searches |
| `/install` | Installation | "Same day fibre install" |
| `/plans` | Plan compare | "Maxis fibre plans" |
| `/promo` | 3 months free | "Maxis promo", "free months" |
| `/switch` | Winback | "Switch from Unifi to Maxis", "best fibre to switch" |
| `/business` | B2B | "Maxis business fibre" |

## Customization

- **Plan pricing & data:** `src/components/UnifiLP.astro` (top frontmatter — `plans` and `businessPlans` arrays)
- **Hero copy / intent overrides:** `src/config/intents.js`
- **Brand colors:** `src/config/theme.js` and `src/layouts/AdsLayout.astro` (`:root` vars)

## Conversion Mechanics In Place

- Sticky announcement marquee (auto-updates month)
- Hero with dynamic city injection from Google Ads `{loc_physical_ms}` criterion ID
- Dynamic timeframe ("Today" before noon, "This Week" after 5pm, etc.)
- Live agent counter, "X viewing now", "Y checked today"
- Savings + proof bars
- Plan grid with horizontal scroll on mobile, Home/Business tabs
- Winback card (switching from Unifi/TIME)
- Coverage CTA with product shot
- 3-up Why Maxis, 6-testimonial grid
- Mid CTA + FAQ + Final CTA with live countdown
- Sticky mobile bottom CTA
- Social-proof toasts (rolling fake activity)
- Timed promo popup (6s) + exit-intent popup
- Bonus accent CTA ("CLAIM 3 MONTHS FREE") repeated across page

## TODO Before Going Live

- [ ] Replace `wspp.my/maxis` placeholder with real WhatsApp short link
- [ ] Replace `wspp.my/maxis-biz` placeholder with business WhatsApp short link
- [ ] Wire GA4 + Google Ads conversion IDs in `src/layouts/AdsLayout.astro`
- [ ] Confirm legal/reseller copy in footer
- [ ] Set final domain in `astro.config.mjs` + Cloudflare Pages

## Deploy to Cloudflare Pages

1. Push to GitHub as a separate repo (e.g. `maxis-ads`)
2. Cloudflare Pages → Create → Connect repo → Framework: Astro
3. Set custom domain
