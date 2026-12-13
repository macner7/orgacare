/**
 * OrgaCare — Βιολογική Φροντίδα Κήπων & Οικοπέδων | Ερμιονίδα Αργολίδας
 * Shared by both language pages (/ and /en/). The page language comes from <html lang>.
 */

const PHONE_RAW = '306947728664';
const LANG = document.documentElement.lang === 'en' ? 'en' : 'el';
const t = (el, en) => (LANG === 'en' ? en : el);
const fmt = (n) => n.toLocaleString(LANG === 'en' ? 'en-US' : 'el-GR');

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initMobileMenu();
  initNavbarScroll();
  initEcoCycle();
  initImpactCalculator();
  initFaqAccordion();
  initScrollSpy();
  initBackToTop();
  initScrollReveal();
  initCurrentSeasonHighlight();
  initMobileCollapsibles();
});

/* ==========================================================================
   1. WHATSAPP LINKS (pre-filled message in the page language)
   ========================================================================== */
function waUrl(message) {
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

function initWhatsAppLinks() {
  const greeting = t(
    'Γεια σου Γιώργο! Είδα το OrgaCare και θα ήθελα μια δωρεάν εκτίμηση για τον χώρο μου στην Ερμιονίδα.',
    "Hi George! I found OrgaCare and I'd like a free estimate for my property in Ermionida."
  );
  document.querySelectorAll('.wa-dynamic-link').forEach((link) => {
    link.href = waUrl(greeting);
  });

  const shareBtn = document.getElementById('wa-share-btn');
  if (shareBtn) {
    const liveUrl = window.location.protocol.startsWith('http') ? `\n${window.location.origin}${window.location.pathname}` : '';
    const msg = t(
      `Δες το OrgaCare — ο Γιώργος στην Ερμιονίδα κάνει βιολογική φροντίδα κήπων, καθαρισμό οικοπέδων, κλάδεμα & θρυμματισμό κλαδιών (0% χημικά). Τηλ: 694 772 8664${liveUrl}`,
      `Check out OrgaCare — George in Ermionida does organic garden & villa care, plot clearing, pruning & wood chipping (zero chemicals). Tel: +30 694 772 8664${liveUrl}`
    );
    shareBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const closeBtn = document.getElementById('menu-close');
  const menu = document.getElementById('mobile-menu');
  if (!menuBtn || !menu) return;

  const isOpen = () => menu.classList.contains('is-open');

  function setOpen(open, { returnFocus = true } = {}) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    document.documentElement.classList.toggle('menu-open', open); // hides the bottom Call/WhatsApp bar
    if (open) {
      menu.removeAttribute('inert');
      setTimeout(() => closeBtn?.focus(), 50);
    } else {
      menu.setAttribute('inert', '');
      if (returnFocus) menuBtn.focus();
    }
  }

  menuBtn.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));

  // Navigating closes the menu; the browser then scrolls to the section
  menu.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false, { returnFocus: false }));
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') setOpen(false);
    if (e.key === 'Tab') {
      // keep keyboard focus inside the open menu
      const focusables = [...menu.querySelectorAll('a[href], button')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Close if the viewport grows to desktop while open
  window.matchMedia('(min-width: 1024px)').addEventListener?.('change', (e) => e.matches && isOpen() && setOpen(false, { returnFocus: false }));
}

/* ==========================================================================
   3. NAVBAR SHADOW ON SCROLL
   ========================================================================== */
function initNavbarScroll() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ==========================================================================
   4. INTERACTIVE ECO-CYCLE
   ========================================================================== */
function initEcoCycle() {
  const nodes = document.querySelectorAll('.cycle-node');
  const stepNum = document.getElementById('cycle-step-num');
  const kicker = document.getElementById('cycle-greek-title');
  const title = document.getElementById('cycle-english-title');
  const description = document.getElementById('cycle-description');
  const bulletList = document.getElementById('cycle-bullet-list');
  const cyclePanel = document.getElementById('cycle-panel');
  const cycleSection = document.getElementById('process');
  if (nodes.length === 0 || !description) return;

  const stepsData = {
    el: {
      1: {
        kicker: 'Κλάδεμα & καθαρισμός',
        title: 'Επιλεκτικό κλάδεμα με σεβασμό στο δέντρο',
        desc: 'Κλαδεύουμε ελιές, οπωροφόρα και καλλωπιστικά δέντρα με σωστή τεχνική, ώστε να μπαίνει φως και αέρας. Δεν καίμε και δεν πετάμε ποτέ τα κλαδιά — είναι πολύτιμη πρώτη ύλη για το ίδιο σας το χώμα.',
        bullets: [
          'Καλύτερος αερισμός και φυσική πρόληψη ασθενειών, χωρίς ψεκασμούς',
          'Καθαρές τομές που βοηθούν το δέντρο να δυναμώσει και να καρπίσει',
          'Μηδενικό κόστος αποκομιδής — όλα αξιοποιούνται επιτόπου'
        ]
      },
      2: {
        kicker: 'Επιτόπιος θρυμματισμός',
        title: 'Τα κλαδιά γίνονται φυσικό θρύμμα',
        desc: 'Με τον επαγγελματικό μας θρυμματιστή αλέθουμε τα κλαδιά απευθείας στον χώρο σας. Σε λίγα λεπτά, οι σωροί από κλαδιά γίνονται καθαρό, ομοιόμορφο θρύμμα ξύλου.',
        bullets: [
          'Τέλος στην επικίνδυνη καύση κλαδιών και στον καπνό',
          'Δεν πληρώνετε φορτηγά και κάδους αποκομιδής',
          'Ο χώρος παραδίδεται καθαρός αυθημερόν'
        ]
      },
      3: {
        kicker: 'Εδαφοκάλυψη & θρέψη',
        title: 'Επιστροφή στη γη — υγρασία και φυσικό λίπασμα',
        desc: 'Απλώνουμε το θρύμμα γύρω από τις ρίζες ή το ενσωματώνουμε με τις φρέζες. Μιμούμαστε το δάσος: η υγρασία μένει στο χώμα, τα ζιζάνια περιορίζονται και το έδαφος γίνεται ζωντανό χούμους.',
        bullets: [
          'Μείωση των αναγκών ποτίσματος έως και 60% τα ζεστά καλοκαίρια',
          'Φυσικός περιορισμός αγριόχορτων χωρίς ζιζανιοκτόνα',
          'Σταδιακή θρέψη του εδάφους χωρίς χημικά λιπάσματα'
        ]
      }
    },
    en: {
      1: {
        kicker: 'Pruning & clearing',
        title: 'Selective pruning that respects the tree',
        desc: 'We prune olives, fruit and ornamental trees with proper technique so light and air can reach inside. We never burn or dump the branches — they are valuable raw material for your own soil.',
        bullets: [
          'Better airflow and natural disease prevention, without sprays',
          'Clean cuts that help the tree grow stronger and fruit better',
          'Zero haulage costs — everything is used on-site'
        ]
      },
      2: {
        kicker: 'On-site chipping',
        title: 'Branches become natural mulch',
        desc: 'Our professional chipper grinds branches right on your property. Within minutes, piles of prunings become clean, even wood chips.',
        bullets: [
          'No more risky burning and smoke',
          'No trucks or skips to pay for',
          'Your property is left clean the same day'
        ]
      },
      3: {
        kicker: 'Mulching & nourishing',
        title: 'Back to the earth — moisture and natural feed',
        desc: 'We spread the chips around root zones or work them in with the tiller. Like a forest floor, the soil keeps its moisture, weeds are held back and the ground turns into living humus.',
        bullets: [
          'Up to 60% less irrigation in hot summers',
          'Weeds suppressed naturally, without herbicides',
          'Steady soil feeding without synthetic fertilizers'
        ]
      }
    }
  };

  let activeStep = 1;
  let autoplayTimer = null;
  let userEngaged = false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderStep(step, animate) {
    activeStep = parseInt(step, 10);
    nodes.forEach((node) => {
      const active = parseInt(node.dataset.step, 10) === activeStep;
      node.classList.toggle('active', active);
      node.setAttribute('aria-pressed', String(active));
    });

    const apply = () => {
      const data = stepsData[LANG][activeStep];
      stepNum.textContent = `0${activeStep}`;
      kicker.textContent = data.kicker;
      title.textContent = data.title;
      description.textContent = data.desc;
      bulletList.replaceChildren(
        ...data.bullets.map((text) => {
          const li = document.createElement('li');
          li.className = 'flex items-start gap-2.5';
          const icon = document.createElement('i');
          icon.className = 'ph ph-check text-forest-700 mt-0.5 flex-shrink-0';
          const span = document.createElement('span');
          span.textContent = text;
          li.append(icon, span);
          return li;
        })
      );
    };

    if (!animate || reduceMotion) return apply();
    description.classList.add('fade-hidden');
    bulletList.classList.add('fade-hidden');
    setTimeout(() => {
      apply();
      description.classList.remove('fade-hidden');
      bulletList.classList.remove('fade-hidden');
    }, 180);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function startAutoplay() {
    if (reduceMotion || autoplayTimer || userEngaged) return;
    if (cyclePanel) cyclePanel.setAttribute('aria-live', 'off');
    autoplayTimer = setInterval(() => renderStep((activeStep % 3) + 1, true), 8500);
  }

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      userEngaged = true; // user took control — stop changing content under them
      stopAutoplay();
      if (cyclePanel) cyclePanel.setAttribute('aria-live', 'polite');
      renderStep(node.dataset.step, true);
    });
  });

  if (cycleSection) {
    cycleSection.addEventListener('mouseenter', stopAutoplay);
    cycleSection.addEventListener('mouseleave', startAutoplay);
    cycleSection.addEventListener('focusin', stopAutoplay);
  }

  renderStep(1, false);
  startAutoplay();
}

/* ==========================================================================
   5. GREEN IMPACT CALCULATOR (indicative figures)
   ========================================================================== */
function initImpactCalculator() {
  const sliderSize = document.getElementById('slider-size');
  const sliderTrees = document.getElementById('slider-trees');
  if (!sliderSize || !sliderTrees) return;

  const valSize = document.getElementById('calc-val-size');
  const valTrees = document.getElementById('calc-val-trees');
  const outWater = document.getElementById('out-water');
  const outMulch = document.getElementById('out-mulch');
  const outCO2 = document.getElementById('out-co2');
  const waBtn = document.getElementById('calc-wa-btn');

  function calculate() {
    const size = parseInt(sliderSize.value, 10);
    const trees = parseInt(sliderTrees.value, 10);

    const water = Math.round(size * 15 + trees * 900);
    const mulch = Math.round(size * 0.1 + trees * 18);
    const co2 = Math.round(mulch * 1.58);

    const sizeTxt = t(`${fmt(size)} τ.μ.`, `${fmt(size)} m²`);
    const treesTxt = t(`${trees} ${trees === 1 ? 'δέντρο' : 'δέντρα'}`, `${trees} ${trees === 1 ? 'tree' : 'trees'}`);

    valSize.textContent = sizeTxt;
    valTrees.textContent = treesTxt;
    outWater.textContent = t(`${fmt(water)} λίτρα`, `${fmt(water)} litres`);
    outMulch.textContent = t(`${fmt(mulch)} κιλά`, `${fmt(mulch)} kg`);
    outCO2.textContent = t(`${fmt(co2)} κιλά CO₂`, `${fmt(co2)} kg CO₂`);

    if (waBtn) {
      waBtn.href = waUrl(
        t(
          `Γεια σου Γιώργο! Έχω χώρο περίπου ${sizeTxt} με ${treesTxt} στην Ερμιονίδα και θα ήθελα μια δωρεάν εκτίμηση για θρυμματισμό / εδαφοκάλυψη.`,
          `Hi George! I have a property of about ${sizeTxt} with ${treesTxt} in Ermionida and I'd like a free estimate for chipping / mulching.`
        )
      );
    }
  }

  sliderSize.addEventListener('input', calculate);
  sliderTrees.addEventListener('input', calculate);
  calculate();
}

/* ==========================================================================
   6. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   7. SCROLL-SPY FOR NAV LINKS
   ========================================================================== */
function initScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('nav-active', active);
          link.classList.toggle('text-forest-800', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ==========================================================================
   8. WHATSAPP-POWERED CONTACT FORM
   ========================================================================== */
window.scrollToContact = function (serviceIndex) {
  const contact = document.getElementById('contact');
  const select = document.getElementById('form-service');
  if (contact) contact.scrollIntoView({ behavior: 'smooth' });
  if (select && typeof serviceIndex === 'number') {
    select.selectedIndex = serviceIndex;
    select.classList.add('ring-2', 'ring-gold/50');
    setTimeout(() => select.classList.remove('ring-2', 'ring-gold/50'), 2000);
  }
};

window.handleFormSubmit = function (event) {
  event.preventDefault();

  const name = document.getElementById('form-name');
  const phone = document.getElementById('form-phone');
  const area = document.getElementById('form-area');
  const service = document.getElementById('form-service');
  const details = document.getElementById('form-details');
  const errorAlert = document.getElementById('form-error');
  const toast = document.getElementById('success-toast');

  const phoneDigits = phone.value.replace(/\D/g, '');
  const nameOk = name.value.trim().length >= 2;
  const phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 15;
  name.setAttribute('aria-invalid', String(!nameOk));
  phone.setAttribute('aria-invalid', String(!phoneOk));

  if (!nameOk || !phoneOk) {
    errorAlert?.classList.remove('hidden');
    (nameOk ? phone : name).focus();
    return;
  }
  errorAlert?.classList.add('hidden');

  const serviceText = service ? service.options[service.selectedIndex].text : '';
  const areaText = area?.value.trim() || t('Ερμιονίδα', 'Ermionida');
  const detailsText = details?.value.trim() || '-';

  const message = t(
    `Γεια σου Γιώργο! Νέο αίτημα από το OrgaCare:\n\n• Όνομα: ${name.value.trim()}\n• Τηλέφωνο: ${phone.value.trim()}\n• Περιοχή: ${areaText}\n• Υπηρεσία: ${serviceText}\n• Λεπτομέρειες: ${detailsText}`,
    `Hi George! New request from OrgaCare:\n\n• Name: ${name.value.trim()}\n• Phone: ${phone.value.trim()}\n• Area: ${areaText}\n• Service: ${serviceText}\n• Details: ${detailsText}`
  );
  window.open(waUrl(message), '_blank', 'noopener,noreferrer');

  if (toast) {
    toast.classList.remove('translate-y-[150%]', 'opacity-0', 'pointer-events-none');
    setTimeout(() => toast.classList.add('translate-y-[150%]', 'opacity-0', 'pointer-events-none'), 6500);
  }
  // Fields are intentionally kept so the visitor can retry or call without retyping.
};

/* ==========================================================================
   9. BACK TO TOP
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener(
    'scroll',
    () => {
      const show = window.scrollY > 600;
      btn.classList.toggle('scale-0', !show);
      btn.classList.toggle('opacity-0', !show);
      btn.classList.toggle('pointer-events-none', !show);
    },
    { passive: true }
  );
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ==========================================================================
   10. SCROLL REVEAL
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   11. CURRENT SEASON HIGHLIGHT
   ========================================================================== */
function initCurrentSeasonHighlight() {
  const month = new Date().getMonth();
  const season = month >= 2 && month <= 4 ? 'spring' : month >= 5 && month <= 7 ? 'summer' : month >= 8 && month <= 10 ? 'autumn' : 'winter';
  const card = document.querySelector(`.season-card[data-season="${season}"]`);
  if (!card) return;
  card.classList.add('is-now');
  card.querySelector('.season-now-badge')?.classList.remove('hidden');
}

/* ==========================================================================
   12. MOBILE COLLAPSIBLES (Seasons & Calculator)
   ========================================================================== */
function initMobileCollapsibles() {
  const seasonsBtn = document.getElementById('seasons-toggle-btn');
  const seasonsGrid = document.getElementById('seasons-grid');
  if (seasonsBtn && seasonsGrid) {
    seasonsBtn.addEventListener('click', () => {
      const expanded = seasonsGrid.classList.toggle('show-all');
      seasonsBtn.setAttribute('aria-expanded', String(expanded));
      seasonsBtn.querySelector('i')?.classList.toggle('rotate-180', expanded);
      const label = seasonsBtn.querySelector('span');
      if (label) {
        label.textContent = expanded
          ? t('Απόκρυψη εποχών', 'Hide other seasons')
          : t('Δείτε και τις 4 εποχές', 'Show all 4 seasons');
      }
    });
  }

  const calcBtn = document.getElementById('calc-toggle-btn');
  const calcBody = document.getElementById('calc-body');
  if (calcBtn && calcBody) {
    calcBtn.addEventListener('click', () => {
      const willOpen = calcBody.classList.contains('hidden');
      calcBody.classList.toggle('hidden', !willOpen);
      calcBody.classList.toggle('grid', willOpen);
      calcBtn.setAttribute('aria-expanded', String(willOpen));
      calcBtn.querySelector('i')?.classList.toggle('rotate-45', willOpen);
      const label = calcBtn.querySelector('span');
      if (label) {
        label.textContent = willOpen
          ? t('Κλείσιμο υπολογιστή', 'Hide calculator')
          : t('Άνοιγμα υπολογιστή', 'Open calculator');
      }
    });
  }
}
