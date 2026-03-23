# MyUnifi Ads Landing Pages

Google Ads landing pages for go.myunifi.net. Separate project from the SEO site.

## Key Differences from SEO Site

| | SEO site (myunifi.net) | Ads LPs (go.myunifi.net) |
|---|---|---|
| Goal | Rank in Google organic | Convert paid traffic |
| Navigation | Full nav + footer + internal links | NO nav, NO footer links |
| Indexing | Indexed, sitemap submitted | noindex + robots Disallow: / |
| Content | Long, comprehensive, keyword-rich | Short, scannable, CTA-focused |
| CTAs | Multiple, varied | Single action: WhatsApp |
| Schema | Full structured data | None needed |
| Pages | 50+ and growing | 5-10 focused LPs |

## Quick Start

```bash
npm install
npm run dev     # runs on localhost:4322
```

## Deploy to Cloudflare Pages

1. Push to GitHub as a separate repo (e.g. myunifi-ads)
2. Cloudflare Pages → Create → Connect repo → Framework: Astro
3. Custom domain: go.myunifi.net

## Creating New Landing Pages

Each LP = one .astro file in src/pages/:

```bash
# For a 100Mbps campaign:
# Create src/pages/unifi-100mbps.astro
# URL becomes: go.myunifi.net/unifi-100mbps

# For a Kongsi Raya promo:
# Create src/pages/kongsi-raya.astro
# URL becomes: go.myunifi.net/kongsi-raya
```

Or tell Claude Code:
```
"Create a new ads landing page for the Unifi 500Mbps plan
targeting gamers. WhatsApp CTA, emphasise low latency
and 100Mbps upload. Use urgency — promo ends April 30."
```

## LP Naming Convention

Use campaign-descriptive slugs:
- /unifi-300mbps — plan-specific LP
- /kongsi-raya — promo-specific LP
- /unifi-gaming — audience-specific LP
- /unifi-rumah — use-case LP

## Google Ads Setup

Point your ad destination URLs to:
```
https://go.myunifi.net/unifi-300mbps?utm_source=google&utm_medium=cpc&utm_campaign=YOUR_CAMPAIGN
```

## TODO

- [ ] Replace 60XXXXXXXXX with WhatsApp number
- [ ] Replace G-XXXXXX with GA4 ID
- [ ] Replace AW-XXXXXX with Google Ads conversion ID
- [ ] Add real testimonials
- [ ] A/B test: WhatsApp CTA vs form submission
