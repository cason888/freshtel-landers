/**
 * Maxis Lander Client-Side JS
 * Only handles truly dynamic runtime behavior:
 * - City injection from URL params (supports Google Ads {loc_physical_ms} criterion IDs)
 * - Dynamic dates/timeframe
 * - Agent/viewer counters
 * - Social proof toasts
 * - Countdown timer
 * - Popups (timed + exit intent)
 * - Sticky CTA scroll
 * - Scroll fade-in observer
 */

import { MY_GEO } from '../data/my-geotargets.js';

const el = (id) => document.getElementById(id);

// ========================
// DATES
// ========================
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fullMonths = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const now = new Date();
const monthYear = months[now.getMonth()] + ' ' + now.getFullYear();
const monthFullYear = fullMonths[now.getMonth()] + ' ' + now.getFullYear();
const monthName = fullMonths[now.getMonth()];

// Replace build-time month placeholders so static HTML never goes stale
document.querySelectorAll('.js-month').forEach((node) => {
  node.innerHTML = node.innerHTML
    .replace(/\{\{MONTH_FULL\}\}/g, monthFullYear)
    .replace(/\{\{MONTH_NAME\}\}/g, monthName)
    .replace(/\{\{MONTH\}\}/g, monthYear);
});

if (el('dynamicMonth')) el('dynamicMonth').textContent = monthYear;
if (el('stepsMonth')) el('stepsMonth').textContent = monthYear;
if (el('plansBadge')) el('plansBadge').textContent = monthYear;
if (el('finalUrgency')) el('finalUrgency').textContent = fullMonths[now.getMonth()] + ' ' + now.getFullYear() + ' — Limited Slots';
if (el('popupMonth')) el('popupMonth').textContent = fullMonths[now.getMonth()];

const hour = now.getHours();
const tf = el('dynamicTimeframe');
if (tf) tf.textContent = hour < 12 ? 'Today' : hour < 17 ? 'This Week' : 'Tomorrow';

// ========================
// CITY INJECTION (main lander only)
// ========================
const params = new URLSearchParams(window.location.search);
const gclid = params.get('gclid');
const locationRaw = params.get('location') || params.get('city') || params.get('loc');
const city = locationRaw && /^\d+$/.test(locationRaw) ? (MY_GEO[locationRaw] || null) : locationRaw;
const state = params.get('state');

// Pass gclid to all WhatsApp links
if (gclid) {
  document.querySelectorAll('a[href*="wspp.my"], a[href*="wa.me"], a[href*="wa.link"]').forEach(a => {
    const url = new URL(a.href);
    url.searchParams.set('gclid', gclid);
    a.href = url.toString();
  });
}

// Carry gclid + location params to all internal links (plan tabs, etc.)
if (gclid || locationRaw || state) {
  document.querySelectorAll('a[href^="/"]').forEach(a => {
    const url = new URL(a.href);
    if (gclid) url.searchParams.set('gclid', gclid);
    if (locationRaw) url.searchParams.set('location', locationRaw);
    if (state) url.searchParams.set('state', state);
    a.href = url.toString();
  });
}
if (city) {
  // Hero: city name next to Maxis logo
  const logoCity = el('heroLogoCity');
  if (logoCity) {
    logoCity.textContent = city;
    logoCity.classList.add('active');
  }
  // Hero: subtle location badge below headline
  const cityEl = el('heroCityLine');
  if (cityEl) {
    cityEl.innerHTML = '<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="opacity:0.7"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg> Serving ' + city + ' &middot; Same-day install available';
    cityEl.style.display = 'flex';
  }
  // Coverage section: localized claim (white text on green bg)
  const covTitle = document.querySelector('.coverage-text h2');
  if (covTitle) covTitle.innerHTML = 'Maxis Fibre is <span style="color:#FFD700">now in ' + city + '</span>';
  const covDesc = document.querySelector('.coverage-text p');
  if (covDesc) covDesc.innerHTML = 'Check your exact address now — <strong style="color:#fff">it takes 30 seconds</strong>. Same-day install often available.';
  // Promo popup: location as social proof
  const ppDesc = document.querySelector('#promoPopup .popup-desc');
  if (ppDesc) {
    const origDesc = ppDesc.innerHTML;
    ppDesc.innerHTML = origDesc + ' <strong style="color:var(--primary)">Same-day installation available in ' + city + '.</strong>';
  }
}

// ========================
// STICKY CTA
// ========================
const stickyCta = el('stickyCta');
if (stickyCta) {
  window.addEventListener('scroll', () => {
    stickyCta.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
}

// ========================
// SOCIAL PROOF TOASTS
// ========================
const toastNames = [
  {n:'Amirul H.',l:'Kuala Lumpur'},{n:'Nurul F.',l:'Shah Alam'},{n:'Wei Jie',l:'Penang'},
  {n:'Priya M.',l:'Johor Bahru'},{n:'Azlan R.',l:'Cyberjaya'},{n:'Siew Ling',l:'Subang Jaya'},
  {n:'Hafiz Z.',l:'Klang'},{n:'Anisah B.',l:'Putrajaya'},{n:'Darren L.',l:'Petaling Jaya'},
  {n:'Farahani',l:'Bangsar'},{n:'Raj S.',l:'Cheras'},{n:'Aisyah N.',l:'Seremban'},
];
const toastActions = ['just checked coverage','applied for Maxis 300Mbps','started a WhatsApp chat','just signed up for Maxis Fibre','checked availability','switched from Unifi to Maxis'];
const tb = el('toastContainer');

function showToast() {
  if (!tb) return;
  const p = toastNames[Math.floor(Math.random()*toastNames.length)];
  const a = toastActions[Math.floor(Math.random()*toastActions.length)];
  const m = Math.floor(Math.random()*12)+1;
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML =
    '<div class="toast-av">' + p.n[0] + '</div>' +
    '<div class="toast-content">' +
      '<div class="toast-action">' + p.n + ' ' + a + '</div>' +
      '<div class="toast-meta">' +
        '<span class="toast-loc">' + p.l + '</span>' +
        '<span class="toast-time-dot"></span>' +
        '<span class="toast-time">' + m + ' min ago</span>' +
      '</div>' +
    '</div>' +
    '<svg class="toast-check" width="18" height="18" fill="none" stroke="#25D366" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>';
  tb.appendChild(t);
  setTimeout(() => { t.classList.add('hide'); setTimeout(() => t.remove(), 500); }, 4500);
}
setTimeout(() => { showToast(); setInterval(showToast, Math.random()*10000+15000); }, 8000);

// ========================
// COUNTERS
// ========================
const ae = el('agentCount'), re = el('recentCount'), vn = el('viewingNow');
// Agents: 8-15
if (ae) { ae.textContent = String(Math.floor(Math.random()*8)+8); setInterval(() => { ae.textContent = String(Math.floor(Math.random()*8)+8); }, 30000); }
// Checked today: scales with hour (RM3K/day spend = ~600 clicks/day, ~25/hr avg)
if (re) {
  const baseChecked = Math.floor(hour * 25 + Math.random() * 15);
  re.textContent = String(Math.max(baseChecked, 12));
  setInterval(() => { re.textContent = String(parseInt(re.textContent,10)+Math.floor(Math.random()*3)+1); }, 40000);
}
// Viewing now: higher during peak hours (10am-10pm), lower at night
if (vn) {
  const isPeak = hour >= 10 && hour <= 22;
  const viewBase = isPeak ? Math.floor(Math.random()*12)+14 : Math.floor(Math.random()*6)+5;
  vn.textContent = viewBase + ' viewing now';
  setInterval(() => {
    const v = isPeak ? Math.floor(Math.random()*12)+14 : Math.floor(Math.random()*6)+5;
    vn.textContent = v + ' viewing now';
  }, 20000);
}

// ========================
// COUNTDOWN
// ========================
const cdEl = el('countdown');
if (cdEl) {
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  function updateCD() {
    const diff = endDate - new Date();
    if (diff <= 0) { cdEl.innerHTML = '<span style="color:#fff;font-weight:700;">Offer ending soon!</span>'; return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    cdEl.innerHTML =
      '<div class="cd-block"><span class="cd-num">' + d + '</span><span class="cd-label">Days</span></div>' +
      '<span class="cd-sep">:</span>' +
      '<div class="cd-block"><span class="cd-num">' + String(h).padStart(2,'0') + '</span><span class="cd-label">Hours</span></div>' +
      '<span class="cd-sep">:</span>' +
      '<div class="cd-block"><span class="cd-num">' + String(m).padStart(2,'0') + '</span><span class="cd-label">Min</span></div>' +
      '<span class="cd-sep">:</span>' +
      '<div class="cd-block"><span class="cd-num">' + String(s).padStart(2,'0') + '</span><span class="cd-label">Sec</span></div>';
  }
  updateCD();
  setInterval(updateCD, 1000);
}

// ========================
// PROMO POPUP (timed)
// ========================
const pp = el('promoPopup');
const ppClose = el('promoClose');
if (pp && ppClose) {
  setTimeout(() => { pp.classList.add('active'); }, 6000);
  ppClose.addEventListener('click', () => pp.classList.remove('active'));
  pp.addEventListener('click', (e) => { if (e.target === pp) pp.classList.remove('active'); });
}

// ========================
// EXIT POPUP
// ========================
const po = el('popupOverlay');
const poClose = el('popupClose');
let exitShown = false;
function showExit() {
  if (exitShown || !po) return;
  if (pp && pp.classList.contains('active')) return;
  exitShown = true;
  po.classList.add('active');
}
document.addEventListener('mouseleave', (e) => { if (e.clientY < 10) showExit(); });
if ('ontouchstart' in window) {
  setTimeout(() => {
    const sh = () => {
      if (window.scrollY/(document.body.scrollHeight-window.innerHeight)>0.5) {
        showExit();
        window.removeEventListener('scroll',sh);
      }
    };
    window.addEventListener('scroll',sh,{passive:true});
  }, 25000);
}
if (poClose) poClose.addEventListener('click', () => po.classList.remove('active'));
if (po) po.addEventListener('click', (e) => { if (e.target === po) po.classList.remove('active'); });

// ========================
// FESTIVE FALLING ICONS
// ========================
const fallingBox = el('festiveFalling');
const festiveIcons = fallingBox ? fallingBox.dataset.icons : '';
if (fallingBox && festiveIcons) {
  const icons = festiveIcons.split(',');
  function spawnFalling() {
    const item = document.createElement('div');
    item.className = 'festive-fall-item';
    item.style.left = (Math.random() * 95 + 2.5) + '%';
    item.style.animationDuration = (Math.random() * 5 + 7) + 's';
    const img = document.createElement('img');
    img.src = icons[Math.floor(Math.random() * icons.length)];
    img.style.width = (Math.random() * 14 + 18) + 'px';
    if (Math.random() > 0.5) img.style.transform = 'scaleX(-1)';
    item.appendChild(img);
    fallingBox.appendChild(item);
    setTimeout(() => item.remove(), 14000);
  }
  for (let i = 0; i < 12; i++) setTimeout(spawnFalling, i * 400);
  setInterval(spawnFalling, 1800);
}
