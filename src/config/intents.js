/**
 * INTENT CONFIGURATIONS — MAXIS FIBRE
 *
 * Each intent generates a separate static page at build time.
 * Google Ads final URLs point directly to these pages.
 *
 * URL structure:
 *   /                    → default (brand searches)
 *   /coverage            → coverage check intent
 *   /install             → installation intent
 *   /plans               → plan comparison intent
 *   /promo               → 3 months free / promo seekers
 *   /switch              → switching from Unifi / TIME / Celcom
 *   /business            → business broadband
 */

export const intents = {
  default: {
    slug: '',
    title: 'Apply Maxis Home Fibre | 3 Months FREE + Free WiFi 6 Router',
    heroTitle: 'Get Maxis Fibre<br/><span class="hero-hl">Installed <span id="dynamicTimeframe">Today</span></span>',
    heroSub: 'Free installation. Free WiFi 6 router. <strong>3 months FREE.</strong><br/>Check your coverage in 30 seconds.',
    heroCta: 'Check Coverage & Apply Now',
    annBar: null,
    savings: [
      { icon: '🎁', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
      { icon: '⚡', text: '<strong>Free WiFi 6 router</strong> — WiFi 6E on 2Gbps' },
      { icon: '🔒', text: '<strong>RM10–RM90 off forever</strong> — rebates on every plan' },
    ],
    promoPopupTitle: null,
    promoPopupDesc: null,
    exitPopupTitle: null,
    exitPopupDesc: null,
  },
  coverage: {
    slug: 'coverage',
    title: 'Check Maxis Fibre Coverage | Free 30s Check | Maxis Reseller',
    heroTitle: 'Check <span class="hero-hl">Maxis Fibre</span><br/>Coverage at Your Home',
    heroSub: 'Find out if Maxis Home Fibre is available at your address.<br/><strong>We check in 30 seconds. Free.</strong>',
    heroCta: 'Check My Coverage Now',
    annBar: '{month} — <strong>Check Maxis Fibre Coverage</strong> in 30 Seconds Free',
    savings: [
      { icon: '🎁', text: '<strong>Free coverage check</strong> — results in 30 seconds' },
      { icon: '⚡', text: '<strong>Same-day install</strong> if covered in your area' },
      { icon: '🔒', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
    ],
    promoPopupTitle: 'Check Maxis Fibre Coverage',
    promoPopupDesc: 'WhatsApp us your address and we\'ll confirm Maxis Fibre availability <strong>in 30 seconds</strong>. If covered, claim <strong>3 months FREE</strong> on selected plans!',
    exitPopupTitle: 'Wait — Check Coverage First!',
    exitPopupDesc: 'Your area likely has Maxis Fibre coverage. Check before you go — <strong>takes 30 seconds</strong>, completely free.',
  },
  install: {
    slug: 'install',
    title: 'Get Maxis Fibre Installed Today | Same-Day Setup',
    heroTitle: 'Get Maxis Fibre <span class="hero-hl">Installed Today</span>',
    heroSub: '<strong>Same-day installation</strong> available in most areas.<br/>Free setup. Free WiFi 6 router. <strong>3 months FREE.</strong>',
    heroCta: 'Book My Installation Now',
    annBar: '{month} — <strong>Same-Day Maxis Fibre Installation</strong> Available Now',
    savings: [
      { icon: '⚡', text: '<strong>Same-day install</strong> — technician comes to you' },
      { icon: '🎁', text: '<strong>Free setup</strong> — router, cabling, everything included' },
      { icon: '🔒', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
    ],
    promoPopupTitle: 'Get Connected Today!',
    promoPopupDesc: '<strong>Same-day installation</strong> available in most areas. Free setup, free WiFi 6 router. Just WhatsApp us your address!',
    exitPopupTitle: 'Need Internet Fast?',
    exitPopupDesc: 'We do <strong>same-day Maxis Fibre installations</strong>. WhatsApp us now — most customers are online within 24 hours.',
  },
  plans: {
    slug: 'plans',
    title: 'Maxis Home Fibre Plans | From RM89/mth + 3 Months FREE',
    heroTitle: 'Maxis Home Fibre<br/><span class="hero-hl">Broadband Plans</span>',
    heroSub: 'From <strong>RM89/mth</strong>. All plans include free installation, free WiFi 6 router & unlimited data.',
    heroCta: 'View Plans & Apply',
    annBar: '{month} Plans — From <strong>RM89/mth + 3 Months FREE</strong>',
    savings: [
      { icon: '🎁', text: 'Plans from <strong>RM89/mth</strong> — Maxis Fibre rebates' },
      { icon: '⚡', text: '<strong>5 speed tiers</strong> — 100Mbps to 2Gbps' },
      { icon: '🔒', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
    ],
    promoPopupTitle: 'Compare All Maxis Fibre Plans',
    promoPopupDesc: 'From <strong>RM89/mth</strong> with rebates up to RM90/mo. All plans include free installation & WiFi 6 router. <strong>3 months FREE</strong> on selected plans!',
    exitPopupTitle: 'Still Comparing Plans?',
    exitPopupDesc: 'Our agents can recommend the <strong>best Maxis Fibre plan for your household</strong> in 30 seconds. No pressure, just honest advice.',
  },
  promo: {
    slug: 'promo',
    title: '3 Months FREE Maxis Fibre | Limited Time | Authorised Reseller',
    heroTitle: '<span class="hero-hl">3 Months FREE</span><br/>Maxis Home Fibre',
    heroSub: 'Limited time on 300Mbps & 500Mbps plans.<br/>Plus <strong>rebates up to RM90/month</strong>. Same-day install available.',
    heroCta: 'Claim My Free Months',
    annBar: '<strong>LIMITED TIME</strong> — 3 Months FREE + Up to RM90/mo Rebates',
    savings: [
      { icon: '🎁', text: '<strong>3 months FREE</strong> — save up to RM447' },
      { icon: '⚡', text: '<strong>Up to RM90/mo rebate</strong> — for 24 months' },
      { icon: '🔒', text: '<strong>Same-day install</strong> — get connected ASAP' },
    ],
    promoPopupTitle: '3 Months FREE — Don\'t Miss Out!',
    promoPopupDesc: 'This promo won\'t last. Get 3 months FREE on 300 & 500Mbps + rebates up to RM90/mo on selected plans.',
    exitPopupTitle: 'Promo Ending Soon!',
    exitPopupDesc: 'The <strong>3 months FREE</strong> offer has limited slots this month. Don\'t miss out — check if you qualify.',
  },
  switch: {
    slug: 'switch',
    title: 'Switch Your Home Fibre to Maxis | 6 Months FREE',
    heroTitle: 'Switch to Maxis<br/><span class="hero-hl">6 Months FREE</span>',
    heroSub: 'Switching your home fibre? Get <strong>6 months FREE internet</strong>.<br/>We handle the migration end-to-end — hassle free.',
    heroCta: 'Claim 6 Months FREE',
    annBar: 'Switching to Maxis — <strong>6 Months FREE + Free Migration</strong>',
    savings: [
      { icon: '🎁', text: '<strong>6 months FREE</strong> when you switch to Maxis Fibre' },
      { icon: '⚡', text: '<strong>Free migration</strong> — we handle it all, hassle free' },
      { icon: '🔒', text: '<strong>Free WiFi 6 router</strong> + free installation' },
    ],
    promoPopupTitle: 'Switch & Save 6 Months',
    promoPopupDesc: 'Switching your home fibre? Get <strong>6 months FREE</strong> with Maxis Fibre. We handle the full migration — minimal downtime.',
    exitPopupTitle: 'Ready for Better Fibre?',
    exitPopupDesc: 'Maxis Fibre comes with <strong>6 months FREE</strong> for switchers. Faster speeds. Better routers. WhatsApp us to switch hassle-free.',
  },
  business: {
    slug: 'business',
    title: 'Maxis Business Fibre | From RM99/mo + Mesh WiFi & Voice Line',
    heroTitle: 'Maxis <span class="hero-hl">Business</span><br/>Fibre Broadband',
    heroSub: 'Reliable fibre for your business. From <strong>RM99/mth</strong>.<br/>FREE Mesh WiFi. FREE voice line. 24/7 business support.',
    heroCta: 'Get Maxis Business Today',
    annBar: 'Maxis Business — From <strong>RM99/mth</strong> + FREE Mesh WiFi & Voice Line',
    savings: [
      { icon: '💼', text: '<strong>24/7 business support</strong> — always-on assistance' },
      { icon: '📞', text: '<strong>FREE Mesh WiFi + voice line</strong> — on 300Mbps & above' },
      { icon: '⚡', text: '<strong>Wireless backup</strong> — your business never goes offline' },
    ],
    promoPopupTitle: 'Get Maxis Business Fibre',
    promoPopupDesc: 'Business fibre from <strong>RM99/mth</strong>. FREE Mesh WiFi, FREE voice line, wireless backup & 24/7 business support.',
    exitPopupTitle: 'Need Business Internet?',
    exitPopupDesc: 'Maxis Business plans start from <strong>RM99/mth</strong> with Mesh WiFi & voice line included. WhatsApp us to find the right plan.',
  },
};
