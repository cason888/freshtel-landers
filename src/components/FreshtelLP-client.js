import { MY_GEO } from '../data/my-geotargets.js';

const el = (id) => document.getElementById(id);

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fullMonths = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const now = new Date();
const monthYear = `${months[now.getMonth()]} ${now.getFullYear()}`;
const monthFullYear = `${fullMonths[now.getMonth()]} ${now.getFullYear()}`;
const monthName = fullMonths[now.getMonth()];

document.querySelectorAll('.js-month').forEach((node) => {
  node.innerHTML = node.innerHTML
    .replace(/\{\{MONTH_FULL\}\}/g, monthFullYear)
    .replace(/\{\{MONTH_NAME\}\}/g, monthName)
    .replace(/\{\{MONTH\}\}/g, monthYear);
});

const params = new URLSearchParams(window.location.search);
const gclid = params.get('gclid');
const locationRaw = params.get('location') || params.get('city') || params.get('loc');
const city = locationRaw && /^\d+$/.test(locationRaw) ? (MY_GEO[locationRaw] || null) : locationRaw;
const state = params.get('state');

document.querySelectorAll('a[href*="wa.me"], a[href*="wa.link"]').forEach((anchor) => {
  const url = new URL(anchor.href);
  const text = url.searchParams.get('text') || '';
  const leadParts = [];
  if (gclid) leadParts.push(`gclid: ${gclid}`);
  if (city) leadParts.push(`area: ${city}`);
  if (state) leadParts.push(`state: ${state}`);
  if (leadParts.length) {
    url.searchParams.set('text', `${text}\n\n${leadParts.join(' | ')}`.trim());
  }
  anchor.href = url.toString();
});

if (gclid || locationRaw || state) {
  document.querySelectorAll('a[href^="/"], a[href^="#"]').forEach((anchor) => {
    if (anchor.getAttribute('href').startsWith('#')) return;
    const url = new URL(anchor.href);
    if (gclid) url.searchParams.set('gclid', gclid);
    if (locationRaw) url.searchParams.set('location', locationRaw);
    if (state) url.searchParams.set('state', state);
    anchor.href = url.toString();
  });
}

if (city) {
  const logoCity = el('heroLogoCity');
  if (logoCity) {
    logoCity.textContent = city;
    logoCity.classList.add('active');
  }

  const heroCity = el('heroCityLine');
  if (heroCity) {
    heroCity.textContent = `Serving ${city}. Check exact unit coverage first.`;
    heroCity.style.display = 'block';
  }

  const coverageTitle = el('coverageTitle');
  if (coverageTitle) coverageTitle.textContent = `Check Freshtel coverage in ${city}`;

  const coverageDesc = el('coverageDesc');
  if (coverageDesc) coverageDesc.textContent = `Send your full address in ${city}. We will confirm available Freshtel speeds before you apply.`;

  const popupDesc = document.querySelector('#promoPopup .popup-desc');
  if (popupDesc) {
    popupDesc.append(' ');
    const strong = document.createElement('strong');
    strong.style.color = 'var(--primary)';
    strong.textContent = `Coverage check for ${city} available now.`;
    popupDesc.append(strong);
  }
}

document.querySelectorAll('a[href*="wa.me"], a[href*="wa.link"]').forEach((anchor) => {
  anchor.addEventListener('click', () => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'whatsapp_click', {
      event_category: 'lead',
      event_label: anchor.textContent.trim().slice(0, 80),
      send_to: window.FRESHTEL_ADS_SEND_TO || undefined,
    });
  });
});

const stickyCta = el('stickyCta');
if (stickyCta) {
  window.addEventListener('scroll', () => {
    stickyCta.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
}

const promoPopup = el('promoPopup');
const promoClose = el('promoClose');
const isMobile = window.matchMedia('(max-width: 767px)').matches;
if (promoPopup && promoClose && !isMobile) {
  setTimeout(() => promoPopup.classList.add('active'), 6500);
  promoClose.addEventListener('click', () => promoPopup.classList.remove('active'));
  promoPopup.addEventListener('click', (event) => {
    if (event.target === promoPopup) promoPopup.classList.remove('active');
  });
}

const exitPopup = el('popupOverlay');
const exitClose = el('popupClose');
let exitShown = false;
function showExitPopup() {
  if (exitShown || !exitPopup) return;
  if (promoPopup && promoPopup.classList.contains('active')) return;
  exitShown = true;
  exitPopup.classList.add('active');
}
if (!isMobile) {
  document.addEventListener('mouseleave', (event) => {
    if (event.clientY < 8) showExitPopup();
  });
}
if (exitClose) exitClose.addEventListener('click', () => exitPopup.classList.remove('active'));
if (exitPopup) {
  exitPopup.addEventListener('click', (event) => {
    if (event.target === exitPopup) exitPopup.classList.remove('active');
  });
}
