# Freshtel Landers

Astro Google Ads landing pages for Freshtel Internet home and business fibre.

## Quick Start

```bash
npm install
npm run dev
```

Local dev runs on `http://localhost:4322`.

## Pages

| URL | Intent |
|---|---|
| `/` | Default home and business offer |
| `/coverage` | Coverage check |
| `/install` | Installation |
| `/plans` | Plan comparison |
| `/promo` | Promo seekers |
| `/switch` | Provider switchers |
| `/business` | Business fibre |

## Key Files

- `src/components/FreshtelLP.astro` - page sections, plan data, layout CSS.
- `src/components/FreshtelLP-client.js` - city insertion, tracking events, popups, sticky CTA.
- `src/config/intents.js` - page-specific copy.
- `src/config/theme.js` - Freshtel colors and hero assets.
- `public/freshtel/` - optimized public assets.
- `docs/freshtel-assets/raw/` - official raw asset downloads and manifest.

## Launch Env Vars

- `PUBLIC_SITE_URL` - production URL for absolute OG tags.
- `PUBLIC_GA4_ID` - GA4 ID.
- `PUBLIC_GOOGLE_ADS_ID` - Google Ads ID.
- `PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` - conversion label for WhatsApp clicks.

Set these before paid traffic. Without the Google values, the page still works but WhatsApp conversion tracking will not fire.

## Notes

- Prices are from Freshtel official pages and are subject to 6% SST.
- 500Mbps and above are marked selected-location only.
- WhatsApp sales link uses `+6011-1148 6189`.
- Tracking is wired through env vars above; no IDs are hardcoded.
