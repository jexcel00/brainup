/* ===== NAV ===== */
const navbar = document.getElementById('navbar');
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

if (burger) {
  burger.addEventListener('click', () => {
    navMobile.classList.toggle('open');
  });
}

/* ===== HERO LIVE FEED ===== */
const FEED_EVENTS = [
  { badge: 'CAPTÉ',    cls: 'fb-blue',   label: 'Nouveau lead — SeLoger.com',    detail: 'À l\'instant' },
  { badge: 'RÉPONSE',  cls: 'fb-green',  label: 'Message personnalisé envoyé',   detail: 'En 2 min 54 sec' },
  { badge: 'RELANCE',  cls: 'fb-violet', label: 'Suivi planifié automatiquement', detail: 'Demain · 9h00' },
  { badge: 'QUALIFIÉ', cls: 'fb-violet', label: 'Score 91/100 — Prospect chaud',  detail: 'Auto-qualification' },
  { badge: 'ALERTE',   cls: 'fb-green',  label: 'Équipe notifiée',               detail: 'Prêt à visiter' },
  { badge: 'CAPTÉ',    cls: 'fb-blue',   label: 'Nouveau lead — PAP.fr',          detail: 'À l\'instant' },
  { badge: 'RÉPONSE',  cls: 'fb-green',  label: 'Réponse WhatsApp envoyée',       detail: 'En 1 min 38 sec' },
  { badge: 'CONVERTI', cls: 'fb-rose',   label: 'Visite confirmée — T3 Paris 11', detail: 'Demain 14h' },
];

const heroFeed = document.getElementById('heroFeed');
const leadsCount = document.getElementById('leadsCount');
const convRate = document.getElementById('convRate');

if (heroFeed) {
  let feedIdx = 0;
  let leads = 0;

  function addFeedItem() {
    const ev = FEED_EVENTS[feedIdx % FEED_EVENTS.length];
    feedIdx++;

    const el = document.createElement('div');
    el.className = 'feed-item';
    el.innerHTML = `
      <span class="feed-badge ${ev.cls}">${ev.badge}</span>
      <div class="feed-content">
        <strong>${ev.label}</strong>
        <span>${ev.detail}</span>
      </div>`;
    heroFeed.insertBefore(el, heroFeed.firstChild);

    if (ev.badge === 'CAPTÉ') {
      leads++;
      if (leadsCount) leadsCount.textContent = leads;
    }
    if (convRate) {
      const rate = Math.min(95, 60 + Math.floor(feedIdx * 2.5));
      convRate.textContent = rate + '%';
    }

    // Cap at 5 items
    while (heroFeed.children.length > 5) {
      const old = heroFeed.lastChild;
      old.classList.add('exiting');
      setTimeout(() => old.remove(), 320);
    }
  }

  // Seed immediately with a few items, then continue
  addFeedItem();
  setTimeout(addFeedItem, 800);
  setTimeout(addFeedItem, 1600);
  setInterval(addFeedItem, 2800);
}

/* ===== REVEAL SYSTEM (scroll + observer fallback) ===== */
function checkReveal(el) {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * 0.95 && r.bottom > 0;
}

function runReveal() {
  document.querySelectorAll('.reveal:not(.visible),.reveal-left:not(.visible),.reveal-right:not(.visible)').forEach(el => {
    if (checkReveal(el)) el.classList.add('visible');
  });
}

// Fire on scroll (throttled)
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (!scrollTicking) { requestAnimationFrame(() => { runReveal(); scrollTicking = false; }); scrollTicking = true; }
}, { passive: true });

// Fire on load and after a short delay (handles protocol quirks)
window.addEventListener('load', runReveal);
setTimeout(runReveal, 120);
setTimeout(runReveal, 500);

/* ===== COUNTER ANIMATION ===== */
function animateCount(el) {
  if (el._done) return;
  el._done = true;
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;
  const dur = 1600;
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min((now - t0) / dur, 1);
    const v = Math.round((1 - Math.pow(1 - p, 3)) * target);
    el.textContent = prefix + v + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCount(e.target); counterObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObs.observe(el));

/* ===== STAGGER DELAYS ===== */
[
  ['.pain-grid', '.pain-card', 100],
  ['.perso-right', '.compat-card', 80],
  ['.stats-row', '.stat', 100],
  ['.bento', '.bento-card', 80],
  ['.hero-left', '.reveal', 80],
].forEach(([parent, child, step]) => {
  document.querySelectorAll(parent).forEach(p => {
    p.querySelectorAll(child).forEach((c, i) => {
      c.style.transitionDelay = (i * step) + 'ms';
    });
  });
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ===== FAQ ===== */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const ans = item.querySelector('.faq-a');
    const isOpen = btn.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-q.open').forEach(b => {
      b.classList.remove('open');
      b.closest('.faq-item').querySelector('.faq-a').classList.remove('open');
    });
    if (!isOpen) {
      btn.classList.add('open');
      ans.classList.add('open');
    }
  });
});
