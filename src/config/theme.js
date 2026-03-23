/**
 * SITE THEME CONFIG
 *
 * Change 'active' to switch the entire site theme.
 * Save the file and the site rebuilds automatically.
 *
 * Options: 'default', 'raya', 'christmas', 'cny', 'merdeka'
 */

export const theme = {
  active: 'default',
};

export const themes = {
  default: {
    colors: { primary: '#FF6B00', primaryLight: '#FFF4EC', primaryDark: '#E05E00' },
    heroImage: '/hero-default.webp',
    heroOverlay: 'rgba(0,0,0,0.72)',
    lang: 'en',
    copy: {},
    festiveIcons: [],
  },
  raya: {
    colors: { primary: '#2D8544', primaryLight: '#E8F5E9', primaryDark: '#1B5E20', accent: '#C8A415' },
    heroImage: '/hero-raya.webp',
    heroOverlay: 'rgba(5,30,10,0.78)',
    lang: 'ms',
    festiveIcons: ['/ketupat.webp', '/lantern.webp'],
    copy: {
      annBar: 'Selamat Hari Raya! <strong>3 Bulan PERCUMA + RM10 Diskaun Kekal</strong> — Tawaran Terhad',
      stepsTitle: 'Dapatkan Unifi <span class="hl">Raya Ini</span> dalam 3 Langkah',
      plansTitle: 'Promosi Raya: Unifi Home Plans',
      whyTitle: 'Kenapa Keluarga <span class="hl">Pilih Unifi</span>',
      testiTitle: 'Dipercayai <span class="hl">Jutaan</span> Rakyat Malaysia',
      faqTitle: 'Soalan Lazim',
      finalTitle: 'Raikan Raya Dengan <span class="final-ul">Internet Laju</span>',
      finalSub: 'Jangan lepaskan promosi Raya ini. WhatsApp kami sekarang!',
      finalUrgency: 'Promosi Hari Raya — Tawaran Terhad',
      midCta: 'Raya tanpa internet laju? Jangan! <strong>Semak coverage dalam 30 saat.</strong>',
      coverageTitle: 'Ada Unifi di Kawasan Anda?',
      coverageDesc: 'Lebih 3 juta rumah di seluruh Malaysia. Semak coverage sekarang — hanya 30 saat.',
      winbackTitle: 'Tukar ke Unifi sempena Raya!',
      winbackDesc: 'Dapatkan <strong>6 bulan PERCUMA</strong> bila anda tukar dari Maxis, Time, Celcom atau ISP lain.',
      promoPopupTitle: 'Promosi Raya Istimewa!',
      promoPopupDesc: 'Raikan Raya dengan <strong>3 bulan PERCUMA</strong> untuk plan 300 & 500Mbps + <strong>RM10 diskaun kekal</strong>. Pemasangan hari yang sama!',
      promoPopupBadge: 'RAYA SPECIAL',
      exitPopupTitle: 'Jangan Pergi Dulu!',
      exitPopupDesc: 'Promosi Raya ini terhad! Semak coverage anda sekarang — <strong>hanya 30 saat</strong>, percuma sepenuhnya.',
    },
  },
  christmas: {
    colors: { primary: '#C41E3A', primaryLight: '#FDE8EC', primaryDark: '#8B0000', accent: '#FFD700' },
    heroImage: '/hero-christmas.webp',
    heroOverlay: 'rgba(40,5,10,0.6)',
    lang: 'en',
    festiveIcons: [],
    copy: {
      annBar: 'Merry Christmas! <strong>3 Months FREE + RM10 Off Forever</strong> — Holiday Special',
      finalTitle: 'Christmas Special: <span class="final-ul">3 Months Free</span>',
      promoPopupBadge: 'CHRISTMAS SPECIAL',
    },
  },
  cny: {
    colors: { primary: '#CC0000', primaryLight: '#FFF0F0', primaryDark: '#990000', accent: '#FFD700' },
    heroImage: '/hero-cny.webp',
    heroOverlay: 'rgba(40,5,5,0.6)',
    lang: 'en',
    festiveIcons: [],
    copy: {
      annBar: 'Gong Xi Fa Cai! <strong>3 Months FREE + RM10 Off Forever</strong> — CNY Special',
      finalTitle: 'CNY Special: <span class="final-ul">3 Months Free</span>',
      promoPopupBadge: 'CNY SPECIAL',
    },
  },
  merdeka: {
    colors: { primary: '#0032A0', primaryLight: '#E8EEF9', primaryDark: '#001F6C', accent: '#FFD700' },
    heroImage: '/hero-merdeka.webp',
    heroOverlay: 'rgba(0,10,40,0.6)',
    lang: 'en',
    festiveIcons: [],
    copy: {
      annBar: 'Selamat Hari Merdeka! <strong>3 Months FREE + RM10 Off Forever</strong>',
      finalTitle: 'Merdeka Special: <span class="final-ul">3 Months Free</span>',
      promoPopupBadge: 'MERDEKA SPECIAL',
    },
  },
};
