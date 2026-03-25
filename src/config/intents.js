/**
 * INTENT CONFIGURATIONS
 *
 * Each intent generates a separate static page at build time.
 * Google Ads final URLs point directly to these pages.
 *
 * URL structure:
 *   /                    → default (brand searches)
 *   /coverage            → coverage check intent
 *   /install             → installation intent
 *   /plans               → plan comparison intent
 *   /promo               → promo/deal seekers
 *   /tm                  → TM Point online alternative
 *   /streamyx            → Streamyx to Unifi upgrade
 *
 * City is still a URL param: /unifi/coverage?city=Kuala+Lumpur&state=WP
 */

export const intents = {
  default: {
    slug: '',
    title: 'Get Unifi Installed Today | Free 3 Months | MyUnifi.net',
    heroTitle: 'Get Your Unifi<br/><span class="hero-hl">Installed <span id="dynamicTimeframe">Today</span></span>',
    heroSub: 'Free installation. Free WiFi 6 router. <strong>3 months FREE.</strong><br/>Check your coverage in 30 seconds.',
    heroCta: 'Check Coverage & Apply Now',
    annBar: null, // uses dynamic default
    savings: [
      { icon: '🎁', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
      { icon: '⚡', text: '<strong>Same-day install</strong> in most areas' },
      { icon: '🔒', text: '<strong>RM10 off forever</strong> — permanent discount on all plans' },
    ],
    promoPopupTitle: null, // uses default
    promoPopupDesc: null,
    exitPopupTitle: null,
    exitPopupDesc: null,
  },
  coverage: {
    slug: 'coverage',
    title: 'Check Unifi Coverage | Free Coverage Check | MyUnifi.net',
    heroTitle: 'Check <span class="hero-hl">Unifi Coverage</span><br/>at Your Home',
    heroSub: 'Find out if Unifi fibre is available at your address.<br/><strong>We check in 30 seconds. Free.</strong>',
    heroCta: 'Check My Coverage Now',
    annBar: '{month} — <strong>Check Unifi Coverage</strong> in 30 Seconds Free',
    savings: [
      { icon: '🎁', text: '<strong>Free coverage check</strong> — results in 30 seconds' },
      { icon: '⚡', text: '<strong>Same-day install</strong> if covered in your area' },
      { icon: '🔒', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
    ],
    promoPopupTitle: 'Check Unifi Coverage',
    promoPopupDesc: 'WhatsApp us your address and we\'ll confirm Unifi availability <strong>in 30 seconds</strong>. If covered, claim <strong>3 months FREE</strong> on selected plans!',
    exitPopupTitle: 'Wait — Check Coverage First!',
    exitPopupDesc: 'Your area likely has Unifi coverage. Check before you go — <strong>takes 30 seconds</strong>, completely free.',
  },
  install: {
    slug: 'install',
    title: 'Get Unifi Installed Today | Same-Day Installation | MyUnifi.net',
    heroTitle: 'Get Unifi <span class="hero-hl">Installed Today</span>',
    heroSub: '<strong>Same-day installation</strong> available in most areas.<br/>Free setup. Free WiFi 6 router. <strong>3 months FREE.</strong>',
    heroCta: 'Book My Installation Now',
    annBar: '{month} — <strong>Same-Day Unifi Installation</strong> Available Now',
    savings: [
      { icon: '⚡', text: '<strong>Same-day install</strong> — technician comes to you' },
      { icon: '🎁', text: '<strong>Free setup</strong> — router, cabling, everything included' },
      { icon: '🔒', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
    ],
    promoPopupTitle: 'Get Connected Today!',
    promoPopupDesc: '<strong>Same-day installation</strong> available in most areas. Free setup, free WiFi 6 router. Just WhatsApp us your address!',
    exitPopupTitle: 'Need Internet Fast?',
    exitPopupDesc: 'We do <strong>same-day installations</strong>. WhatsApp us now — most customers are online within 24 hours.',
  },
  plans: {
    slug: 'plans',
    title: 'Unifi Home Broadband Plans | From RM89/mth | MyUnifi.net',
    heroTitle: 'Unifi Home <span class="hero-hl">Broadband Plans</span>',
    heroSub: 'From <strong>RM89/mth</strong>. All plans include free installation, free WiFi 6 router & unlimited data.',
    heroCta: 'View Plans & Apply',
    annBar: '{month} Plans — From <strong>RM89/mth + 3 Months FREE</strong>',
    savings: [
      { icon: '🎁', text: 'Plans from <strong>RM89/mth</strong> — RM10 off forever' },
      { icon: '⚡', text: '<strong>5 speed tiers</strong> — 100Mbps to 2Gbps' },
      { icon: '🔒', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
    ],
    promoPopupTitle: 'Compare All Unifi Plans',
    promoPopupDesc: 'From <strong>RM89/mth</strong> with RM10 off forever. All plans include free installation & WiFi 6 router. <strong>3 months FREE</strong> on selected plans!',
    exitPopupTitle: 'Still Comparing Plans?',
    exitPopupDesc: 'Our agents can recommend the <strong>best plan for your household</strong> in 30 seconds. No pressure, just honest advice.',
  },
  promo: {
    slug: 'promo',
    title: '3 Months FREE Unifi | Limited Time Promo | MyUnifi.net',
    heroTitle: '<span class="hero-hl">3 Months FREE</span><br/>Unifi Home Internet',
    heroSub: 'Limited time on 300Mbps & 500Mbps plans.<br/>Plus <strong>RM10 off forever</strong> on all plans. Same-day install available.',
    heroCta: 'Claim My Free Months',
    annBar: '<strong>LIMITED TIME</strong> — 3 Months FREE + RM10 Off Forever',
    savings: [
      { icon: '🎁', text: '<strong>3 months FREE</strong> — save up to RM447' },
      { icon: '⚡', text: '<strong>RM10 off forever</strong> — not a temp discount' },
      { icon: '🔒', text: '<strong>Same-day install</strong> — get connected ASAP' },
    ],
    promoPopupTitle: '3 Months FREE — Don\'t Miss Out!',
    promoPopupDesc: 'This promo won\'t last. Get 3 months FREE on 300 & 500Mbps + RM10 off forever on ALL plans.',
    exitPopupTitle: 'Promo Ending Soon!',
    exitPopupDesc: 'The <strong>3 months FREE</strong> offer has limited slots this month. Don\'t miss out — check if you qualify.',
  },
  tm: {
    slug: 'tm',
    title: 'TM Point Online | Apply Unifi Fibre | MyUnifi.net',
    heroTitle: 'Online <span class="hero-hl">TM Point</span><br/>Apply for Unifi Fibre',
    heroSub: 'Skip the queue. Apply for new Unifi fibre, arrange installation, or upgrade your plan — <strong>all online via WhatsApp.</strong>',
    heroCta: 'Apply via WhatsApp Now',
    annBar: 'Online TM Point — <strong>Apply for Unifi</strong> Without Leaving Home',
    savings: [
      { icon: '🏠', text: '<strong>No need to visit TM Point</strong> — do everything online' },
      { icon: '📱', text: '<strong>Apply from home</strong> via WhatsApp — quick & easy' },
      { icon: '⚡', text: '<strong>Same-day processing</strong> — no waiting in line' },
    ],
    promoPopupTitle: 'Skip the TM Point Queue!',
    promoPopupDesc: 'Apply for Unifi online — no queuing, no forms. Just WhatsApp us and we handle everything. Get <strong>3 months FREE</strong> on selected plans!',
    exitPopupTitle: 'Don\'t Queue at TM Point',
    exitPopupDesc: 'Apply for Unifi from home via WhatsApp — faster than visiting TM Point, same result.',
  },
  streamyx: {
    slug: 'streamyx',
    title: 'Streamyx is Now Unifi | Get Unifi Fibre | MyUnifi.net',
    heroTitle: 'Get Your Unifi<br/><span class="hero-hl">Installed <span id="dynamicTimeframe">Today</span></span>',
    heroSub: 'Streamyx is now Unifi Fibre. <strong>3 months FREE.</strong><br/>Free installation. Free WiFi 6 router. Check coverage in 30 seconds.',
    heroCta: 'Check Coverage & Apply Now',
    annBar: 'Streamyx is now Unifi — <strong>3 Months FREE + RM10 Off Forever</strong>',
    savings: [
      { icon: '🎁', text: '<strong>3 months FREE</strong> on 300 & 500Mbps plans' },
      { icon: '⚡', text: '<strong>Same-day install</strong> in most areas' },
      { icon: '🔒', text: '<strong>RM10 off forever</strong> — permanent discount on all plans' },
    ],
    promoPopupTitle: null,
    promoPopupDesc: null,
    exitPopupTitle: null,
    exitPopupDesc: null,
  },
  business: {
    slug: 'business',
    title: 'Unifi Business Broadband | From RM99/mo | MyUnifi.net',
    heroTitle: 'Unifi <span class="hero-hl">Business</span><br/>Broadband Plans',
    heroSub: 'Reliable fibre for your business. From <strong>RM99/mth</strong>.<br/>Free installation. Free phone + handset. Business-grade support.',
    heroCta: 'Get Unifi for Your Business',
    annBar: 'Unifi Business — From <strong>RM99/mth</strong> with Free Installation',
    savings: [
      { icon: '💼', text: '<strong>Business-grade support</strong> — priority service restoration' },
      { icon: '📞', text: '<strong>Free phone + handset</strong> — included with all plans' },
      { icon: '⚡', text: '<strong>Free installation</strong> — get connected fast' },
    ],
    promoPopupTitle: 'Get Unifi Business Today',
    promoPopupDesc: 'Business fibre from <strong>RM99/mth</strong>. Free installation, free phone + handset, business-grade support & priority service restoration.',
    exitPopupTitle: 'Need Business Internet?',
    exitPopupDesc: 'Unifi Business plans start from <strong>RM99/mth</strong> with priority support. WhatsApp us to find the right plan for your business.',
  },
};
