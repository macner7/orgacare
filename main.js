/**
 * OrgaCare — Βιολογική Φροντίδα Κήπων & Οικοπέδων | Ερμιονίδα Αργολίδας
 * Core JavaScript Engine — Bilingual (EL default / EN), Interactive Eco-Cycle,
 * Green Impact Calculator, FAQ Accordion, and WhatsApp-Powered Booking Form.
 */

const PHONE_RAW = '306947728664';

// Default to Greek ('el')
let currentLang = localStorage.getItem('orgacare_lang') || 'el';

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNavbarScroll();
  initEcoCycle();
  initImpactCalculator();
  initLanguageSwitcher();
  initFaqAccordion();
  initScrollSpy();
  initBackToTop();
  initScrollReveal();
  initCurrentSeasonHighlight();
});

/* ==========================================================================
   1. BILINGUAL LANGUAGE ENGINE (EL DEFAULT + EN)
   ========================================================================== */
function initLanguageSwitcher() {
  const btnEl = document.getElementById('lang-btn-el');
  const btnEn = document.getElementById('lang-btn-en');
  const mobEl = document.getElementById('mobile-lang-btn-el');
  const mobEn = document.getElementById('mobile-lang-btn-en');

  const activeDesktopCls =
    'px-2.5 py-1 rounded-full transition-all duration-300 focus:outline-none bg-[#1b381c] text-[#f9f7f4] cursor-pointer';
  const inactiveDesktopCls =
    'px-2.5 py-1 rounded-full transition-all duration-300 focus:outline-none text-[#402b1c]/65 hover:text-[#1b381c] cursor-pointer';

  const activeMobileCls =
    'flex-1 py-2 text-center rounded-full transition-all duration-300 focus:outline-none bg-[#1b381c] text-[#f9f7f4] cursor-pointer';
  const inactiveMobileCls =
    'flex-1 py-2 text-center rounded-full transition-all duration-300 focus:outline-none text-[#402b1c]/65 hover:text-[#1b381c] cursor-pointer';

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('orgacare_lang', lang);
    document.documentElement.lang = lang;

    // Update browser tab title dynamically
    document.title =
      lang === 'el'
        ? 'OrgaCare — Βιολογική Φροντίδα Κήπων & Οικοπέδων | Ερμιονίδα Αργολίδας'
        : 'OrgaCare — 100% Organic Garden, Plot & Estate Care | Ermionida, Argolida';

    const enElements = document.querySelectorAll('.lang-en');
    const elElements = document.querySelectorAll('.lang-el');

    const formName = document.getElementById('form-name');
    const formPhone = document.getElementById('form-phone');
    const formArea = document.getElementById('form-area');
    const formDetails = document.getElementById('form-details');
    const formService = document.getElementById('form-service');
    const waLinks = document.querySelectorAll('.wa-dynamic-link');

    if (lang === 'el') {
      enElements.forEach((el) => el.classList.add('hidden'));
      elElements.forEach((el) => el.classList.remove('hidden'));

      if (btnEl && btnEn) {
        btnEl.className = activeDesktopCls;
        btnEn.className = inactiveDesktopCls;
      }
      if (mobEl && mobEn) {
        mobEl.className = activeMobileCls;
        mobEn.className = inactiveMobileCls;
      }

      if (formName) formName.placeholder = 'π.χ. Νίκος Παπαδόπουλος';
      if (formPhone) formPhone.placeholder = '69X XXX XXXX';
      if (formArea) formArea.placeholder = 'π.χ. Κρανίδι, Ερμιόνη, Πόρτο Χέλι...';
      if (formDetails) {
        formDetails.placeholder =
          'Περιγράψτε μας τον χώρο σας (κήπος ή οικόπεδο, περίπου τ.μ., δέντρα, αν θέλετε θρυμματισμό ή φρεζάρισμα)...';
      }

      if (formService) {
        formService.options[0].text = 'Γενική Εκτίμηση / Ερώτηση';
        formService.options[1].text = 'Καθαρισμός Οικοπέδου & Αντιπυρική Προστασία';
        formService.options[2].text = 'Φρεζάρισμα & Προετοιμασία Εδάφους';
        formService.options[3].text = 'Επιτόπιος Θρυμματισμός Κλαδιών';
        formService.options[4].text = 'Κλάδεμα Ελαιώνα & Δέντρων';
        formService.options[5].text = 'Φύτευση & Μεσογειακοί Κήποι';
        formService.options[6].text = 'Τακτική Συντήρηση Κήπου / Βίλας';
      }

      const waMsgEl = encodeURIComponent(
        'Γεια σου Γιώργο! Είδα το OrgaCare και θα ήθελα μια δωρεάν εκτίμηση για τον χώρο μου στην Ερμιονίδα.'
      );
      waLinks.forEach((link) => {
        link.href = `https://wa.me/${PHONE_RAW}?text=${waMsgEl}`;
      });

      const waShareBtn = document.getElementById('wa-share-btn');
      if (waShareBtn) {
        const liveUrl = window.location.protocol.startsWith('http') ? `\n${window.location.href}` : '';
        const shareMsgEl = encodeURIComponent(
          `Δες το OrgaCare — ο Γιώργος στην Ερμιονίδα κάνει 100% βιολογική φροντίδα κήπων, καθαρισμό οικοπέδων, φρεζάρισμα, κλάδεμα & επιτόπιο θρυμματισμό κλαδιών (0% χημικά). Τηλ: +30 694 772 8664${liveUrl}`
        );
        waShareBtn.href = `https://wa.me/?text=${shareMsgEl}`;
      }
    } else {
      enElements.forEach((el) => el.classList.remove('hidden'));
      elElements.forEach((el) => el.classList.add('hidden'));

      if (btnEl && btnEn) {
        btnEl.className = inactiveDesktopCls;
        btnEn.className = activeDesktopCls;
      }
      if (mobEl && mobEn) {
        mobEl.className = inactiveMobileCls;
        mobEn.className = activeMobileCls;
      }

      if (formName) formName.placeholder = 'e.g. Maria Papadopoulou';
      if (formPhone) formPhone.placeholder = '+30 69X XXX XXXX';
      if (formArea) formArea.placeholder = 'e.g. Porto Heli, Ermioni, Kranidi...';
      if (formDetails) {
        formDetails.placeholder =
          'Tell us about your garden or plot (approx. size, trees, whether you need wood chipping, tilling, or clearing)...';
      }

      if (formService) {
        formService.options[0].text = 'General Inquiry / Free Estimate';
        formService.options[1].text = 'Plot Clearing & Fire Prevention';
        formService.options[2].text = 'Rotary Tilling & Organic Soil Prep';
        formService.options[3].text = 'On-Site Wood Chipping';
        formService.options[4].text = 'Olive Grove & Tree Pruning';
        formService.options[5].text = 'Native Planting & Mediterranean Gardens';
        formService.options[6].text = 'Year-Round Garden & Villa Maintenance';
      }

      const waMsgEn = encodeURIComponent(
        "Hi George! I found OrgaCare and I'd like a free organic care estimate for my property in Ermionida."
      );
      waLinks.forEach((link) => {
        link.href = `https://wa.me/${PHONE_RAW}?text=${waMsgEn}`;
      });

      const waShareBtn = document.getElementById('wa-share-btn');
      if (waShareBtn) {
        const liveUrl = window.location.protocol.startsWith('http') ? `\n${window.location.href}` : '';
        const shareMsgEn = encodeURIComponent(
          `Check out OrgaCare — George in Ermionida offers 100% organic garden care, plot clearing, rotary tilling, pruning & on-site wood chipping (0% chemicals). Tel: +30 694 772 8664${liveUrl}`
        );
        waShareBtn.href = `https://wa.me/?text=${shareMsgEn}`;
      }
    }

    if (typeof window.updateEcoCycleLanguage === 'function') {
      window.updateEcoCycleLanguage(lang);
    }
    if (typeof window.updateCalculatorLanguage === 'function') {
      window.updateCalculatorLanguage(lang);
    }

    [btnEl, mobEl].forEach((b) => b && b.setAttribute('aria-pressed', String(lang === 'el')));
    [btnEn, mobEn].forEach((b) => b && b.setAttribute('aria-pressed', String(lang === 'en')));

    document.documentElement.classList.remove('lang-boot-en');
  }

  if (btnEl) btnEl.addEventListener('click', () => setLanguage('el'));
  if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));
  if (mobEl) mobEl.addEventListener('click', () => setLanguage('el'));
  if (mobEn) mobEn.addEventListener('click', () => setLanguage('en'));

  setLanguage(currentLang);
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const line1 = document.getElementById('nav-line-1');
  const line2 = document.getElementById('nav-line-2');
  const line3 = document.getElementById('nav-line-3');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !mobileMenu) return;

  function setMenuA11y(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (open) mobileMenu.removeAttribute('inert');
    else mobileMenu.setAttribute('inert', '');
  }

  function toggleMenu() {
    const isOpen = mobileMenu.classList.contains('translate-x-0');
    setMenuA11y(!isOpen);

    if (isOpen) {
      mobileMenu.classList.remove('translate-x-0');
      mobileMenu.classList.add('translate-x-full');
      line1.classList.remove('rotate-45', 'translate-y-2');
      line2.classList.remove('opacity-0');
      line3.classList.remove('-rotate-45', '-translate-y-2');
      document.body.style.overflow = '';
    } else {
      mobileMenu.classList.remove('translate-x-full');
      mobileMenu.classList.add('translate-x-0');
      line1.classList.add('rotate-45', 'translate-y-2');
      line2.classList.add('opacity-0');
      line3.classList.add('-rotate-45', '-translate-y-2');
      document.body.style.overflow = 'hidden';
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('translate-x-0')) {
      toggleMenu();
      menuBtn.focus();
    }
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('translate-x-0')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================================================
   3. NAVBAR SCROLL RESPONSIVENESS
   ========================================================================== */
function initNavbarScroll() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 20) {
        nav.classList.add('py-2.5', 'shadow-md');
        nav.classList.remove('py-3.5');
      } else {
        nav.classList.add('py-3.5');
        nav.classList.remove('py-2.5', 'shadow-md');
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   4. INTERACTIVE "ECO-CYCLE" SYSTEM
   ========================================================================== */
function initEcoCycle() {
  const nodes = document.querySelectorAll('.cycle-node');
  const stepNum = document.getElementById('cycle-step-num');
  const greekTitle = document.getElementById('cycle-greek-title');
  const englishTitle = document.getElementById('cycle-english-title');
  const description = document.getElementById('cycle-description');
  const bulletList = document.getElementById('cycle-bullet-list');

  if (nodes.length === 0) return;

  const stepsData = {
    el: {
      1: {
        num: '01',
        greek: 'ΚΛΑΔΕΜΑ & ΚΑΘΑΡΙΣΜΟΣ',
        english: 'Επιλεκτικό Κλάδεμα με Σεβασμό στο Δέντρο',
        desc: 'Κλαδεύουμε ελιές, οπωροφόρα και καλλωπιστικά δέντρα με σωστή τεχνική, ώστε να μπαίνει φως και αέρας στο εσωτερικό τους. Δεν καίμε και δεν πετάμε ποτέ τα κλαδιά — είναι πολύτιμη πρώτη ύλη για το ίδιο σας το χώμα.',
        bullets: [
          'Καλύτερος αερισμός & φυσική πρόληψη ασθενειών χωρίς ψεκασμούς',
          'Καθαρές τομές που βοηθούν το δέντρο να δυναμώσει και να καρπίσει',
          'Μηδενικό κόστος αποκομιδής — όλα αξιοποιούνται επιτόπου'
        ]
      },
      2: {
        num: '02',
        greek: 'ΕΠΙΤΟΠΙΟΣ ΘΡΥΜΜΑΤΙΣΜΟΣ',
        english: 'Μετατροπή Κλαδιών σε Φυσικό Θρύμμα',
        desc: 'Με τον επαγγελματικό μας θρυμματιστή αλέθουμε τα κλαδιά απευθείας στον χώρο σας. Μέσα σε λίγα λεπτά, οι μεγάλοι σωροί από κλαδιά μετατρέπονται σε καθαρό, ομοιόμορφο οργανικό θρύμμα ξύλου (woodchips).',
        bullets: [
          'Τέλος στην επικίνδυνη καύση κλαδιών και στον καπνό',
          'Οικονομία — δεν πληρώνετε φορτηγά και κάδους αποκομιδής',
          'Το κτήμα ή ο κήπος παραδίδεται πεντακάθαρος αυθημερόν'
        ]
      },
      3: {
        num: '03',
        greek: 'ΕΔΑΦΟΚΑΛΥΨΗ & ΘΡΕΨΗ',
        english: 'Επιστροφή στη Γη — Φυσικό Λίπασμα & Υγρασία',
        desc: 'Απλώνουμε το θρύμμα γύρω από τις ρίζες ή το ενσωματώνουμε με τις φρέζες. Μιμούμαστε το φυσικό δάσος: η υγρασία μένει στο χώμα, τα ζιζάνια περιορίζονται φυσικά και το έδαφος μετατρέπεται σε ζωντανό, πλούσιο χούμους.',
        bullets: [
          'Μείωση των αναγκών ποτίσματος έως και 60% τα ζεστά καλοκαίρια',
          'Φυσικός περιορισμός αγριόχορτων χωρίς σταγόνα ζιζανιοκτόνου',
          'Σταδιακή θρέψη του εδάφους χωρίς χημικά λιπάσματα'
        ]
      }
    },
    en: {
      1: {
        num: '01',
        greek: 'PRUNING & CLEARING',
        english: 'Selective Pruning with Biological Care',
        desc: 'We prune olive groves, fruit orchards, and ornamental trees with precision so sunlight and airflow naturally prevent disease. We never burn or dump cut branches — every branch is valuable nourishment for your soil.',
        bullets: [
          'Airflow and sunlight naturally prevent pests without chemical sprays',
          'Clean, strategic cuts boost tree vitality and fruit yield',
          'Zero haulage or landfill disposal fees — everything stays on-site'
        ]
      },
      2: {
        num: '02',
        greek: 'ON-SITE CHIPPING',
        english: 'Mechanical Wood Chipping at Your Property',
        desc: 'Using our professional wood chipper directly on your land, massive branch piles are turned within minutes into clean, uniform organic woodchips — zero smoke, zero mess.',
        bullets: [
          'Eliminates hazardous open-air burning and air pollution',
          'Saves truck removal and green-waste disposal costs',
          'Leaves your garden or plot spotless the very same day'
        ]
      },
      3: {
        num: '03',
        greek: 'MULCHING & NOURISHING',
        english: 'Back to the Earth — Natural Moisture & Humus',
        desc: 'We spread the woodchips around root zones or till organic matter into the soil. Mimicking a natural forest floor, it locks in moisture, suppresses weeds naturally, and feeds soil life.',
        bullets: [
          'Cuts summer irrigation needs by up to 60% in dry Argolida heat',
          'Naturally suppresses weeds with 0% chemical herbicides',
          'Slowly decomposes into rich organic humus without synthetic fertilizers'
        ]
      }
    }
  };

  let activeStep = 1;
  let autoplayTimer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cyclePanel = document.getElementById('cycle-panel');
  const cycleSection = document.getElementById('eco-cycle');

  function renderStep(step, animate = true) {
    activeStep = parseInt(step, 10);

    nodes.forEach((node) => {
      const isActive = parseInt(node.getAttribute('data-step'), 10) === activeStep;
      node.classList.toggle('active', isActive);
      node.classList.toggle('pulse-glow', isActive);
      node.setAttribute('aria-pressed', String(isActive));
    });

    const applyContent = () => {
      const data = stepsData[currentLang][activeStep];
      stepNum.textContent = data.num;
      greekTitle.textContent = data.greek;
      englishTitle.textContent = data.english;
      description.textContent = data.desc;

      bulletList.innerHTML = '';
      data.bullets.forEach((bullet) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2.5 font-medium';
        li.innerHTML = `<i class="ph-bold ph-check text-[#2c592e] text-sm mt-0.5 flex-shrink-0"></i><span>${bullet}</span>`;
        bulletList.appendChild(li);
      });
    };

    if (!animate) {
      applyContent();
      return;
    }

    description.classList.add('fade-hidden');
    bulletList.classList.add('fade-hidden');

    setTimeout(() => {
      applyContent();
      description.classList.remove('fade-hidden');
      bulletList.classList.remove('fade-hidden');
    }, 180);
  }

  window.updateEcoCycleLanguage = function () {
    renderStep(activeStep, false);
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      const step = node.getAttribute('data-step');
      // Announce to screen readers only when the user picks a step
      if (cyclePanel) cyclePanel.setAttribute('aria-live', 'polite');
      renderStep(step, true);
      stopAutoplay(); // user took control — don't change content under them
    });
  });

  function stopAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function startAutoplay() {
    if (reduceMotion || autoplayTimer) return;
    if (cyclePanel) cyclePanel.setAttribute('aria-live', 'off');
    autoplayTimer = setInterval(() => {
      let nextStep = activeStep + 1;
      if (nextStep > 3) nextStep = 1;
      renderStep(nextStep, true);
    }, 8500);
  }

  // Pause while the visitor is reading or navigating inside the section
  let userEngaged = false;
  if (cycleSection) {
    cycleSection.addEventListener('mouseenter', stopAutoplay);
    cycleSection.addEventListener('mouseleave', () => { if (!userEngaged) startAutoplay(); });
    cycleSection.addEventListener('focusin', stopAutoplay);
    nodes.forEach((n) => n.addEventListener('click', () => { userEngaged = true; }));
  }

  renderStep(1, false);
  startAutoplay();
}

/* ==========================================================================
   5. GREEN FOOTPRINT IMPACT CALCULATOR
   ========================================================================== */
function initImpactCalculator() {
  const sliderSize = document.getElementById('slider-size');
  const sliderTrees = document.getElementById('slider-trees');
  const valSize = document.getElementById('calc-val-size');
  const valTrees = document.getElementById('calc-val-trees');

  const outWater = document.getElementById('out-water');
  const outMulch = document.getElementById('out-mulch');
  const outCO2 = document.getElementById('out-co2');

  if (!sliderSize || !sliderTrees) return;

  function calculateImpact() {
    const size = parseInt(sliderSize.value, 10);
    const trees = parseInt(sliderTrees.value, 10);
    const lang = currentLang;

    if (lang === 'el') {
      valSize.textContent = `${size.toLocaleString('el-GR')} τ.μ.`;
      valTrees.textContent = `${trees} ${trees === 1 ? 'Δέντρο' : 'Δέντρα'}`;
    } else {
      valSize.textContent = `${size.toLocaleString('en-US')} m²`;
      valTrees.textContent = `${trees} ${trees === 1 ? 'Tree' : 'Trees'}`;
    }

    const waterSavedVal = Math.round(size * 15 + trees * 900);
    const mulchProducedVal = Math.round(size * 0.1 + trees * 18);
    const co2SavedVal = Math.round(mulchProducedVal * 1.58);

    if (lang === 'el') {
      outWater.textContent = `${waterSavedVal.toLocaleString('el-GR')} Λίτρα`;
      outMulch.textContent = `${mulchProducedVal.toLocaleString('el-GR')} κιλά`;
      outCO2.textContent = `${co2SavedVal.toLocaleString('el-GR')} κιλά CO₂`;
    } else {
      outWater.textContent = `${waterSavedVal.toLocaleString('en-US')} Liters`;
      outMulch.textContent = `${mulchProducedVal.toLocaleString('en-US')} kg`;
      outCO2.textContent = `${co2SavedVal.toLocaleString('en-US')} kg CO₂`;
    }
  }

  window.updateCalculatorLanguage = function () {
    calculateImpact();
  };

  sliderSize.addEventListener('input', calculateImpact);
  sliderTrees.addEventListener('input', calculateImpact);

  calculateImpact();
}

/* ==========================================================================
   6. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (items.length === 0) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq-trigger');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close others for clean UX
      items.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   7. NAVIGATION SCROLL-SPY ACTIVE HIGHLIGHTS
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav ul li a');

  if (sections.length === 0) return;

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        let currentId = '';
        const scrollPos = window.scrollY + 220;

        sections.forEach((section) => {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            currentId = section.getAttribute('id');
          }
        });

        navLinks.forEach((link) => {
          link.classList.remove('text-[#1b381c]', 'font-bold', 'nav-active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('text-[#1b381c]', 'font-bold', 'nav-active');
          }
        });
        ticking = false;
      });
    },
    { passive: true }
  );
}

/* ==========================================================================
   8. REAL WHATSAPP-POWERED CONTACT FORM & SERVICE BOOKING
   ========================================================================== */
window.scrollToContact = function (serviceIndex) {
  const contactSection = document.getElementById('contact');
  const serviceDropdown = document.getElementById('form-service');

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }

  if (serviceDropdown && typeof serviceIndex === 'number') {
    serviceDropdown.selectedIndex = serviceIndex;
    serviceDropdown.classList.add('border-[#c5a059]', 'shadow-md', 'ring-2', 'ring-[#c5a059]/30');
    setTimeout(() => {
      serviceDropdown.classList.remove('border-[#c5a059]', 'shadow-md', 'ring-2', 'ring-[#c5a059]/30');
    }, 2000);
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
  const successToast = document.getElementById('success-toast');

  const phoneDigits = phone.value.replace(/\D/g, '');
  const nameOk = name.value.trim().length >= 2;
  const phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 15;

  name.setAttribute('aria-invalid', String(!nameOk));
  phone.setAttribute('aria-invalid', String(!phoneOk));

  if (!nameOk || !phoneOk) {
    if (errorAlert) errorAlert.classList.remove('hidden');
    (nameOk ? phone : name).focus();
    return;
  }

  if (errorAlert) errorAlert.classList.add('hidden');

  const selectedServiceText = service ? service.options[service.selectedIndex].text : '';
  const areaText = area && area.value.trim() ? area.value.trim() : (currentLang === 'el' ? 'Ερμιονίδα' : 'Ermionida');
  const detailsText = details && details.value.trim() ? details.value.trim() : '-';

  // Build structured WhatsApp message so George receives the lead immediately
  const message =
    currentLang === 'el'
      ? `Γεια σου Γιώργο! Νέο αίτημα από το OrgaCare:\n\n• Όνομα: ${name.value.trim()}\n• Τηλέφωνο: ${phone.value.trim()}\n• Περιοχή: ${areaText}\n• Υπηρεσία: ${selectedServiceText}\n• Λεπτομέρειες: ${detailsText}`
      : `Hi George! New inquiry from OrgaCare:\n\n• Name: ${name.value.trim()}\n• Phone: ${phone.value.trim()}\n• Area: ${areaText}\n• Service: ${selectedServiceText}\n• Details: ${detailsText}`;

  const whatsappUrl = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  // Show confirmation toast
  if (successToast) {
    successToast.classList.remove('translate-y-[150%]', 'opacity-0', 'pointer-events-none');
    successToast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      successToast.classList.add('translate-y-[150%]', 'opacity-0', 'pointer-events-none');
      successToast.classList.remove('translate-y-0', 'opacity-100');
    }, 6500);
  }

  // Fields are intentionally kept: if WhatsApp didn't open (e.g. not installed),
  // the visitor can retry or call without retyping everything.
};

/* ==========================================================================
   9. BACK TO TOP FLOATING BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 450) {
        backToTopBtn.classList.remove('scale-0', 'opacity-0', 'pointer-events-none');
        backToTopBtn.classList.add('scale-100', 'opacity-100', 'pointer-events-auto');
      } else {
        backToTopBtn.classList.add('scale-0', 'opacity-0', 'pointer-events-none');
        backToTopBtn.classList.remove('scale-100', 'opacity-100', 'pointer-events-auto');
      }
    },
    { passive: true }
  );

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   10. SCROLL REVEAL ENTRANCE ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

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
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   11. AUTOMATIC CURRENT-SEASON HIGHLIGHT (ERMIONIDA CALENDAR)
   ========================================================================== */
function initCurrentSeasonHighlight() {
  const month = new Date().getMonth(); // 0 = Jan ... 11 = Dec
  let season = 'winter';
  if (month >= 2 && month <= 4) season = 'spring';
  else if (month >= 5 && month <= 7) season = 'summer';
  else if (month >= 8 && month <= 10) season = 'autumn';

  const activeCard = document.querySelector(`.season-card[data-season="${season}"]`);
  if (!activeCard) return;

  activeCard.classList.add('ring-2', 'ring-[#c9a55c]', 'shadow-xl');
  const badge = activeCard.querySelector('.season-now-badge');
  if (badge) badge.classList.remove('hidden');
}
