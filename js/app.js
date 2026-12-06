/**
 * Lumière Estates - Master Application Logic
 * Live Internet USD/BDT Exchange Rate, Bilingual Engine (EN / BN),
 * Light / Dark Mode, Circular Round Scroll Progress, and Search Center.
 */

(function() {
  // Application State
  const state = {
    lang: localStorage.getItem('lumiere_lang') || 'en',
    theme: localStorage.getItem('lumiere_theme') || 'dark',
    currency: localStorage.getItem('lumiere_currency') || 'BDT',
    usdToBdtRate: parseFloat(localStorage.getItem('lumiere_usd_bdt_rate') || '121.85'),
    activeFilter: 'all',
    activeSearch: {
      location: '',
      type: 'all',
      priceTier: 'all'
    },
    activeShowcaseIndex: 0,
    showcaseLighting: 'day'
  };

  // DOM Elements Cache
  const elements = {
    html: document.documentElement,
    body: document.body,
    langBtn: document.getElementById('lang-toggle-btn'),
    themeBtn: document.getElementById('theme-toggle-btn'),
    currencyBtn: document.getElementById('currency-toggle-btn'),
    propertiesGrid: document.getElementById('properties-grid'),
    filterBtns: document.querySelectorAll('.property-filter-btn'),
    searchForm: document.getElementById('hero-search-form'),
    searchInputLocation: document.getElementById('search-location'),
    searchSelectType: document.getElementById('search-type'),
    searchSelectPrice: document.getElementById('search-price'),
    heroBgImage: document.getElementById('hero-bg-image'),
    propertyModal: document.getElementById('property-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalContainer: document.getElementById('modal-container'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    contactForm: document.getElementById('contact-form'),
    contactToast: document.getElementById('contact-toast'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
    mobileMenuClose: document.getElementById('mobile-menu-close'),
    calcModal: document.getElementById('calculator-modal'),
    calcBackdrop: document.getElementById('calc-backdrop'),
    calcContainer: document.getElementById('calc-container'),
    calcCloseBtn: document.getElementById('calc-close-btn'),
    openCalcBtn: document.getElementById('open-calc-btn'),
    mobileOpenCalcBtn: document.getElementById('mobile-open-calc-btn'),
    calcSliderPrice: document.getElementById('calc-slider-price'),
    calcSliderDown: document.getElementById('calc-slider-down'),
    calcSliderTenure: document.getElementById('calc-slider-tenure'),
    calcSliderRate: document.getElementById('calc-slider-rate')
  };

  // Helper: Format Bengali Digits
  function toBengaliNumerals(str) {
    const enToBnMap = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯',
      ',': ',', '.': '.'
    };
    return String(str).replace(/[0-9,\.]/g, match => enToBnMap[match] || match);
  }

  // Format Price Dynamically using Live Internet Exchange Rate
  function formatPrice(bdtAmount) {
    if (state.currency === 'USD') {
      const calculatedUSD = Math.round(bdtAmount / state.usdToBdtRate);
      const formattedUSD = `$${calculatedUSD.toLocaleString('en-US')}`;
      return state.lang === 'bn' ? toBengaliNumerals(formattedUSD) : formattedUSD;
    } else {
      const crores = (bdtAmount / 10000000).toFixed(2);
      if (state.lang === 'bn') {
        return `৳${toBengaliNumerals(crores)} কোটি`;
      } else {
        return `৳${crores} Cr`;
      }
    }
  }

  // Live Internet Exchange Rate Fetcher
  async function fetchLiveExchangeRate() {
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (res.ok) {
        const data = await res.json();
        if (data && data.rates && data.rates.BDT) {
          state.usdToBdtRate = parseFloat(data.rates.BDT);
          localStorage.setItem('lumiere_usd_bdt_rate', state.usdToBdtRate);
          updateExchangeRateUI();
          renderProperties();
          renderShowcase();
        }
      }
    } catch (err) {
      console.log('Using cached or fallback exchange rate:', state.usdToBdtRate);
      updateExchangeRateUI();
    }
  }

  // Update Exchange Rate UI Element
  function updateExchangeRateUI() {
    const rateEl = document.getElementById('topbar-rate');
    if (!rateEl) return;
    const rateStr = state.usdToBdtRate.toFixed(2);
    if (state.lang === 'bn') {
      rateEl.innerText = `১ ডলার ≈ ৳${toBengaliNumerals(rateStr)} টাকা (লাইভ)`;
    } else {
      rateEl.innerText = `1 USD ≈ ৳${rateStr} BDT (Live)`;
    }
  }

  // Switch Theme (Light / Dark)
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem('lumiere_theme', theme);

    const themeLabel = document.getElementById('theme-label');
    const themeIcon = document.getElementById('theme-icon');

    if (theme === 'light') {
      elements.html.classList.add('light');
      if (themeLabel) themeLabel.innerText = 'Light';
      if (themeIcon) themeIcon.className = 'fa-solid fa-moon text-amber-500 text-xs';
      if (elements.themeBtn) elements.themeBtn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      elements.html.classList.remove('light');
      if (themeLabel) themeLabel.innerText = 'Dark';
      if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-yellow-400 text-xs';
      if (elements.themeBtn) elements.themeBtn.setAttribute('title', 'Switch to Light Mode');
    }
  }

  // Toggle Theme
  function toggleTheme() {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  }

  // Toggle Currency
  function toggleCurrency() {
    state.currency = state.currency === 'BDT' ? 'USD' : 'BDT';
    localStorage.setItem('lumiere_currency', state.currency);
    if (elements.currencyBtn) {
      elements.currencyBtn.innerText = state.currency;
    }
    renderProperties();
    renderShowcase();
  }

  // Switch Language (ONLY in Header as requested)
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem('lumiere_lang', lang);

    elements.html.setAttribute('lang', lang);
    elements.body.classList.toggle('lang-bn', lang === 'bn');

    // Update Header Lang Indicators
    const enIndicator = document.getElementById('lang-indicator-en');
    const bnIndicator = document.getElementById('lang-indicator-bn');

    if (lang === 'en') {
      if (enIndicator) { enIndicator.className = 'font-bold text-gold-400'; }
      if (bnIndicator) { bnIndicator.className = 'opacity-60 theme-text-secondary'; }
    } else {
      if (enIndicator) { enIndicator.className = 'opacity-60 theme-text-secondary'; }
      if (bnIndicator) { bnIndicator.className = 'font-bold text-gold-400'; }
    }

    const t = window.SITE_DATA[lang];
    if (!t) return;

    // Top Bar
    updateText('#topbar-hotline', t.nav.hotline);
    updateText('#topbar-location', t.nav.location);
    updateExchangeRateUI();

    // Desktop Nav (Home, Services, Contact)
    updateText('#nav-home', t.nav.home);
    updateText('#nav-services', t.nav.services);
    updateText('#nav-contact', t.nav.contact);
    updateText('#nav-vip-tour-btn', t.nav.scheduleTour);

    // Mobile Nav (Home, Services, Contact)
    updateText('#mobile-nav-home', t.nav.home);
    updateText('#mobile-nav-services', t.nav.services);
    updateText('#mobile-nav-contact', t.nav.contact);

    // Redesigned Hero Section
    updateText('#hero-badge-text', t.hero.badge);
    updateText('#hero-title-line-1', t.hero.titleLine1);
    updateText('#hero-title-line-2', t.hero.titleLine2);
    updateText('#hero-subtitle', t.hero.subtitle);

    // Trust Pillars
    if (t.hero.trustBadges) {
      updateText('#hero-pillar-1', t.hero.trustBadges[0]);
      updateText('#hero-pillar-2', t.hero.trustBadges[1]);
      updateText('#hero-pillar-3', t.hero.trustBadges[2]);
    }

    // Search Tabs
    if (t.hero.tabs) {
      updateText('#tab-buy', t.hero.tabs.buy);
      updateText('#tab-rent', t.hero.tabs.rent);
      updateText('#tab-invest', t.hero.tabs.invest);
    }

    // Search Inputs
    if (elements.searchInputLocation) {
      elements.searchInputLocation.placeholder = t.hero.searchPlaceholderLocation;
    }
    updateSelectOptions(elements.searchSelectType, [
      { val: 'all', text: t.hero.searchTypeAll },
      { val: 'apartment', text: t.hero.searchTypeApartment },
      { val: 'villa', text: t.hero.searchTypeVilla },
      { val: 'penthouse', text: t.hero.searchTypePenthouse },
      { val: 'commercial', text: t.hero.searchTypeCommercial },
      { val: 'land', text: t.hero.searchTypeLand }
    ]);
    updateSelectOptions(elements.searchSelectPrice, [
      { val: 'all', text: t.hero.searchPriceAny },
      { val: 'tier1', text: t.hero.searchPriceTier1 },
      { val: 'tier2', text: t.hero.searchPriceTier2 },
      { val: 'tier3', text: t.hero.searchPriceTier3 }
    ]);
    updateText('#search-btn-text', t.hero.searchButton);
    updateText('#quick-loc-label', t.hero.quickLocationsLabel);

    // Featured Section
    updateText('#featured-tag', t.featured.tag);
    updateText('#featured-title', t.featured.title);
    updateText('#featured-desc', t.featured.description);
    updateText('#filter-all', t.featured.filterAll);
    updateText('#filter-penthouse', t.featured.filterPenthouse);
    updateText('#filter-villa', t.featured.filterVilla);
    updateText('#filter-apartment', t.featured.filterApartment);
    updateText('#filter-commercial', t.featured.filterCommercial);
    updateText('#filter-land', t.featured.filterLand);

    // Categories Section
    updateText('#categories-tag', t.categories.tag);
    updateText('#categories-title', t.categories.title);
    updateText('#categories-desc', t.categories.description);
    renderCategories();

    // About Section
    updateText('#about-tag', t.about.tag);
    updateText('#about-title', t.about.title);
    updateText('#about-p1', t.about.p1);
    updateText('#about-p2', t.about.p2);
    updateText('#about-quote', t.about.storyQuote);
    updateText('#about-founder-name', t.about.founderName);
    updateText('#about-founder-title', t.about.founderTitle);
    updateText('#about-badge-years', t.about.badgeYears);

    // Counters
    t.about.counters.forEach((c, idx) => {
      const labelEl = document.getElementById(`counter-label-${idx}`);
      if (labelEl) labelEl.innerText = lang === 'bn' ? c.bnLabel : c.label;
    });

    // Showcase
    updateText('#showcase-tag', t.showcase.tag);
    updateText('#showcase-title', t.showcase.title);
    updateText('#showcase-desc', t.showcase.description);
    updateText('#showcase-day-label', t.showcase.viewDay);
    updateText('#showcase-twilight-label', t.showcase.viewTwilight);
    updateText('#showcase-book-label', t.showcase.bookTour);
    updateText('#showcase-dossier-label', t.showcase.downloadBrochure);

    // Services
    updateText('#services-tag', t.services.tag);
    updateText('#services-title', t.services.title);
    updateText('#services-desc', t.services.description);
    renderServices();

    // Testimonials
    updateText('#testimonials-tag', t.testimonials.tag);
    updateText('#testimonials-title', t.testimonials.title);
    updateText('#testimonials-desc', t.testimonials.description);
    renderTestimonials();

    // Team
    updateText('#team-tag', t.team.tag);
    updateText('#team-title', t.team.title);
    updateText('#team-desc', t.team.description);
    renderTeam();

    // Redesigned Contact Section
    updateText('#contact-tag', t.contact.tag);
    updateText('#contact-title', t.contact.title);
    updateText('#contact-subtitle', t.contact.subtitle);
    updateText('#contact-principal-name', t.contact.office.principalName);
    updateText('#contact-principal-role', t.contact.office.principalRole);
    updateText('#form-intent-label', t.contact.form.intentLabel);
    updateText('#form-label-name', t.contact.form.fullName);
    updateText('#form-label-email', t.contact.form.email);
    updateText('#form-label-phone', t.contact.form.phone);
    updateText('#form-label-enclave', t.contact.form.enclave);
    updateText('#form-label-budget', t.contact.form.budget);
    updateText('#form-label-message', t.contact.form.message);
    updateText('#form-nda-label', t.contact.form.ndaText);
    updateText('#contact-submit-btn-text', t.contact.form.submitButton);

    const nameInput = document.getElementById('contact-name');
    if (nameInput) nameInput.placeholder = t.contact.form.fullNamePlaceholder;
    const emailInput = document.getElementById('contact-email');
    if (emailInput) emailInput.placeholder = t.contact.form.emailPlaceholder;
    const phoneInput = document.getElementById('contact-phone');
    if (phoneInput) phoneInput.placeholder = t.contact.form.phonePlaceholder;
    const msgInput = document.getElementById('contact-message');
    if (msgInput) msgInput.placeholder = t.contact.form.messagePlaceholder;

    // Contact Enclave Dropdown
    const enclaveSelect = document.getElementById('contact-enclave');
    if (enclaveSelect && t.contact.form.enclaveOptions) {
      const prevIndex = enclaveSelect.selectedIndex >= 0 ? enclaveSelect.selectedIndex : 0;
      enclaveSelect.innerHTML = t.contact.form.enclaveOptions.map(opt => `<option value="${opt}">${opt}</option>`).join('');
      if (prevIndex >= 0 && prevIndex < t.contact.form.enclaveOptions.length) {
        enclaveSelect.selectedIndex = prevIndex;
      }
    }

    // Contact Budget Dropdown
    const budgetSelect = document.getElementById('contact-budget');
    if (budgetSelect && t.contact.form.budgetOptions) {
      const prevIndex = budgetSelect.selectedIndex >= 0 ? budgetSelect.selectedIndex : 0;
      budgetSelect.innerHTML = t.contact.form.budgetOptions.map(opt => `<option value="${opt}">${opt}</option>`).join('');
      if (prevIndex >= 0 && prevIndex < t.contact.form.budgetOptions.length) {
        budgetSelect.selectedIndex = prevIndex;
      }
    }

    // Contact Intent Buttons Text
    const intentBtns = document.querySelectorAll('.intent-pill-btn');
    if (intentBtns.length === 4 && t.contact.form.intentOptions) {
      const shortLabels = state.lang === 'bn' 
        ? ['প্রপার্টি ক্রয়', 'প্রপার্টি বিক্রয়', 'কমার্শিয়াল', 'ওয়েলথ সার্ভিস']
        : ['Buying Asset', 'Selling Asset', 'Commercial', 'Wealth Advisory'];
      intentBtns.forEach((btn, idx) => {
        btn.setAttribute('data-intent', t.contact.form.intentOptions[idx]);
        btn.innerText = shortLabels[idx] || t.contact.form.intentOptions[idx];
      });
    }

    // Office Details
    updateText('#office-title', t.contact.office.title);
    updateText('#office-address-1', t.contact.office.addressLine1);
    updateText('#office-address-2', t.contact.office.addressLine2);
    updateText('#office-phone', state.lang === 'bn' ? `সরাসরি হটলাইন: ${t.contact.office.directLine}` : `Direct Advisory Line: ${t.contact.office.directLine}`);
    updateText('#office-hours', t.contact.office.hours);

    // Footer
    updateText('#footer-bio', t.footer.bio);
    updateText('#footer-quick-title', t.footer.quickLinks);
    updateText('#footer-locations-title', t.footer.primeLocations);
    updateText('#footer-news-title', t.footer.newsletterTitle);
    updateText('#footer-news-desc', t.footer.newsletterDesc);
    updateText('#footer-news-btn', t.footer.newsletterBtn);
    updateText('#footer-copyright', t.footer.copyright);
    updateText('#footer-privacy', t.footer.privacy);
    updateText('#footer-terms', t.footer.terms);
    updateText('#footer-rera', t.footer.rera);

    // VIP Investment & Mortgage Calculator
    if (t.calculator) {
      updateText('#calc-title', t.calculator.title);
      updateText('#calc-subtitle', t.calculator.subtitle);
      updateText('#calc-label-price', t.calculator.assetPrice);
      updateText('#calc-label-down', t.calculator.downPayment);
      updateText('#calc-label-tenure', t.calculator.tenure);
      updateText('#calc-label-rate', t.calculator.annualRate);
      updateText('#calc-res-emi-label', t.calculator.monthlyAmortization);
      updateText('#calc-res-yield-label', t.calculator.projectedYield);
      updateText('#calc-consult-label', t.calculator.structureFinancing);
      updateText('#calc-hud-badge', t.calculator.hudBadge || 'Executive Financial Audit');
      updateText('#calc-ledger-price-label', state.lang === 'bn' ? 'সম্পত্তির মূল্যায়ন:' : 'Asset Valuation:');
      updateText('#calc-ledger-down-label', state.lang === 'bn' ? 'প্রারম্ভিক ডাউন পেমেন্ট:' : 'Equity Down Payment:');
      updateText('#calc-ledger-loan-label', state.lang === 'bn' ? 'ব্যাংক ঋণ প্রিন্সিপাল:' : 'Bank Debt Principal:');
      updateText('#calc-ledger-interest-label', state.lang === 'bn' ? 'মোট আনুমানিক সুদ:' : 'Est. Total Interest:');
      updateText('#calc-nav-label', t.calculator.navLabel);
      updateText('#mobile-calc-nav-label', t.calculator.title);
      updateCalculator();
    }

    // Re-render Dynamic Content
    renderProperties();
    renderShowcase();

    if (window.LumiereAnimations) {
      window.LumiereAnimations.refreshTriggers();
    }
  }

  // Utility to safely update inner text
  function updateText(selector, text) {
    const el = document.querySelector(selector);
    if (el && text !== undefined) {
      el.innerText = text;
    }
  }

  // Utility to update select options safely
  function updateSelectOptions(selectEl, options) {
    if (!selectEl) return;
    const currentVal = selectEl.value;
    selectEl.innerHTML = options.map(o => `<option value="${o.val}">${o.text}</option>`).join('');
    selectEl.value = currentVal;
  }

  // Render Properties Grid
  function renderProperties() {
    if (!elements.propertiesGrid) return;

    const t = window.SITE_DATA[state.lang];
    const allProps = window.SITE_DATA.properties;

    // Filter Logic
    const filtered = allProps.filter(prop => {
      if (state.activeFilter !== 'all' && prop.category !== state.activeFilter) return false;
      if (state.activeSearch.type !== 'all' && prop.category !== state.activeSearch.type) return false;

      if (state.activeSearch.location.trim() !== '') {
        const query = state.activeSearch.location.toLowerCase();
        const locEn = prop.location_en.toLowerCase();
        const locBn = prop.location_bn.toLowerCase();
        const titleEn = prop.title_en.toLowerCase();
        const titleBn = prop.title_bn.toLowerCase();
        if (!locEn.includes(query) && !locBn.includes(query) && !titleEn.includes(query) && !titleBn.includes(query)) {
          return false;
        }
      }

      if (state.activeSearch.priceTier === 'tier1' && prop.priceBDT > 100000000) return false;
      if (state.activeSearch.priceTier === 'tier2' && (prop.priceBDT < 100000000 || prop.priceBDT > 200000000)) return false;
      if (state.activeSearch.priceTier === 'tier3' && prop.priceBDT <= 200000000) return false;

      return true;
    });

    if (filtered.length === 0) {
      elements.propertiesGrid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <i class="fa-solid fa-building-circle-xmark text-5xl text-gold-500/40 mb-4"></i>
          <h3 class="text-2xl font-serif font-bold theme-text-primary mb-2">
            ${state.lang === 'bn' ? 'কোনো প্রপার্টি খুঁজে পাওয়া যায়নি' : 'No Residences Found'}
          </h3>
          <p class="theme-text-secondary max-w-md mx-auto mb-6">
            ${state.lang === 'bn' ? 'অনুগ্রহ করে অন্য কোনো লোকেশন বা ক্যাটাগরি দিয়ে চেষ্টা করুন।' : 'Try refining your location keyword or adjusting the price tier filters.'}
          </p>
          <button id="reset-filters-btn" class="btn-gold px-6 py-2.5 rounded-full text-sm">
            ${state.lang === 'bn' ? 'সবগুলো প্রপার্টি দেখুন' : 'Reset All Filters'}
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.activeFilter = 'all';
          state.activeSearch = { location: '', type: 'all', priceTier: 'all' };
          elements.filterBtns.forEach(b => {
            b.classList.toggle('bg-gold-500', b.getAttribute('data-filter') === 'all');
            b.classList.toggle('text-navy-950', b.getAttribute('data-filter') === 'all');
          });
          renderProperties();
        });
      }
      return;
    }

    elements.propertiesGrid.innerHTML = filtered.map(prop => {
      const title = state.lang === 'bn' ? prop.title_bn : prop.title_en;
      const location = state.lang === 'bn' ? prop.location_bn : prop.location_en;
      const tag = state.lang === 'bn' ? prop.tag_bn : prop.tag_en;
      const priceFormatted = formatPrice(prop.priceBDT);
      const bedsLabel = state.lang === 'bn' ? toBengaliNumerals(prop.beds) : prop.beds;
      const bathsLabel = state.lang === 'bn' ? toBengaliNumerals(prop.baths) : prop.baths;
      const areaLabel = state.lang === 'bn' ? toBengaliNumerals(prop.area.toLocaleString()) : prop.area.toLocaleString();

      return `
        <article class="property-card-batch glass-card rounded-3xl overflow-hidden group flex flex-col justify-between shadow-xl" data-prop-id="${prop.id}">
          <div>
            <!-- Image Area with Parallax Wrapper & Badge -->
            <div class="parallax-wrapper h-72 w-full relative">
              <span class="property-tag shadow-md">${tag}</span>
              <img
                src="${prop.image}"
                alt="${title}"
                loading="lazy"
                decoding="async"
                class="parallax-img w-full h-full object-cover transition-transform duration-700 ease-out"
                onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-85"></div>
              
              <!-- Floating Price Badge -->
              <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                <span class="property-price text-xl md:text-2xl font-bold font-serif text-white tracking-wide drop-shadow-md num-font">
                  ${priceFormatted}
                </span>
                <span class="text-xs uppercase tracking-widest text-gold-400 font-semibold bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-gold/30">
                  ${prop.category}
                </span>
              </div>
            </div>

            <!-- Content Area -->
            <div class="p-6">
              <div class="flex items-center gap-2 text-xs text-gold-500 font-medium mb-2">
                <i class="fa-solid fa-location-dot"></i>
                <span class="truncate">${location}</span>
              </div>
              <h3 class="text-xl font-bold serif-font theme-text-primary group-hover:text-gold-400 transition-colors line-clamp-1 mb-3">
                ${title}
              </h3>
              
              <!-- Specs Bar (with num-font) -->
              <div class="grid grid-cols-3 gap-2 py-3 border-y theme-border my-4 text-xs md:text-sm">
                ${prop.beds > 0 ? `
                  <div class="spec-item justify-center">
                    <i class="fa-solid fa-bed text-gold-400"></i>
                    <span class="spec-number num-font">${bedsLabel}</span> <span>${t.featured.beds}</span>
                  </div>
                ` : `
                  <div class="spec-item justify-center">
                    <i class="fa-solid fa-fingerprint text-gold-400"></i>
                    <span>VIP Ready</span>
                  </div>
                `}
                ${prop.baths > 0 ? `
                  <div class="spec-item justify-center">
                    <i class="fa-solid fa-bath text-gold-400"></i>
                    <span class="spec-number num-font">${bathsLabel}</span> <span>${t.featured.baths}</span>
                  </div>
                ` : `
                  <div class="spec-item justify-center">
                    <i class="fa-solid fa-certificate text-gold-400"></i>
                    <span>Title Clear</span>
                  </div>
                `}
                <div class="spec-item justify-center">
                  <i class="fa-solid fa-ruler-combined text-gold-400"></i>
                  <span class="spec-number num-font">${areaLabel}</span> <span>${t.featured.sqft}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Button -->
          <div class="px-6 pb-6">
            <button
              class="open-modal-trigger w-full py-3 px-4 rounded-xl border border-gold/30 bg-gold/10 hover:bg-gold-500 hover:text-navy-950 text-gold-500 font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
              data-id="${prop.id}">
              <span>${t.featured.viewDetails}</span>
              <i class="fa-solid fa-arrow-right text-xs"></i>
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Attach Event Listeners to Modal Buttons
    document.querySelectorAll('.open-modal-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const propId = btn.getAttribute('data-id');
        openPropertyModal(propId);
      });
    });
  }

  // Render Property Categories
  function renderCategories() {
    const container = document.getElementById('categories-grid');
    if (!container) return;

    const t = window.SITE_DATA[state.lang];
    const items = t.categories.items;

    container.innerHTML = items.map((cat) => {
      return `
        <div
          class="category-card-item relative h-96 rounded-3xl overflow-hidden group cursor-pointer border theme-border hover:border-gold/60 transition-all duration-500 shadow-xl"
          data-cat-id="${cat.id}">
          <img
            src="${cat.image}"
            alt="${cat.name}"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80';"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          
          <div class="absolute inset-0 p-8 flex flex-col justify-between">
            <div class="flex justify-between items-start">
              <span class="pill-badge bg-black/80 backdrop-blur-md num-font">
                ${cat.count}
              </span>
              <span class="w-10 h-10 rounded-full bg-white/10 group-hover:bg-gold-500 text-white group-hover:text-navy-950 flex items-center justify-center transition-all duration-300">
                <i class="fa-solid fa-arrow-up-right-from-square text-sm"></i>
              </span>
            </div>

            <div>
              <h3 class="text-2xl font-serif font-bold text-white group-hover:text-gold-300 transition-colors mb-2">
                ${cat.name}
              </h3>
              <p class="text-gray-300 text-sm line-clamp-2 mb-4 opacity-90">
                ${cat.desc}
              </p>
              <span class="inline-flex items-center gap-2 text-xs font-semibold text-gold-400 uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                ${t.categories.viewAll} <i class="fa-solid fa-arrow-right"></i>
              </span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Category click handler filters the featured section
    document.querySelectorAll('.category-card-item').forEach(card => {
      card.addEventListener('click', () => {
        const catId = card.getAttribute('data-cat-id');
        let mappedFilter = 'all';
        if (catId === 'apartments') mappedFilter = 'apartment';
        if (catId === 'villas') mappedFilter = 'villa';
        if (catId === 'commercial') mappedFilter = 'commercial';
        if (catId === 'land') mappedFilter = 'land';

        state.activeFilter = mappedFilter;
        elements.filterBtns.forEach(btn => {
          const btnFilter = btn.getAttribute('data-filter');
          btn.classList.toggle('bg-gold-500', btnFilter === mappedFilter);
          btn.classList.toggle('text-navy-950', btnFilter === mappedFilter);
          btn.classList.toggle('bg-white/5', btnFilter !== mappedFilter);
        });

        renderProperties();
        const featSec = document.getElementById('featured');
        if (featSec) {
          featSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // Render Master Interactive Architectural Showcase Gallery
  function renderShowcase() {
    const items = window.SITE_DATA.showcaseProperties;
    if (!items || items.length === 0) return;

    if (state.activeShowcaseIndex < 0 || state.activeShowcaseIndex >= items.length) {
      state.activeShowcaseIndex = 0;
    }

    const activeItem = items[state.activeShowcaseIndex];
    const t = window.SITE_DATA[state.lang];

    // 1. Trophy Residence Switcher Tabs
    const tabsContainer = document.getElementById('showcase-tabs-container');
    if (tabsContainer) {
      tabsContainer.innerHTML = items.map((it, idx) => {
        const isActive = idx === state.activeShowcaseIndex;
        const shortTitle = state.lang === 'bn' ? it.title_bn : it.title_en;
        const numStr = state.lang === 'bn' ? toBengaliNumerals(it.number) : it.number;
        return `
          <button
            type="button"
            data-showcase-index="${idx}"
            class="showcase-tab-pill whitespace-nowrap px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-2 ${isActive ? 'bg-gold-500 text-navy-950 font-bold shadow-lg scale-105' : 'bg-white/5 theme-text-secondary border theme-border hover:bg-gold-500 hover:text-navy-950'}">
            <span class="num-font text-xs opacity-80 font-bold">${numStr}</span>
            <span class="truncate max-w-[130px] sm:max-w-[200px]">${shortTitle}</span>
          </button>
        `;
      }).join('');

      tabsContainer.querySelectorAll('.showcase-tab-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-showcase-index'), 10);
          state.activeShowcaseIndex = idx;
          renderShowcase();
        });
      });
    }

    // 2. Stage Background Image with Smooth Crossfade
    const targetImage = state.showcaseLighting === 'twilight' ? activeItem.twilightImage : activeItem.dayImage;
    const stageImg = document.getElementById('showcase-stage-img');
    if (stageImg) {
      if (stageImg.getAttribute('data-active-src') !== targetImage) {
        stageImg.setAttribute('data-active-src', targetImage);
        if (typeof gsap !== 'undefined') {
          gsap.to(stageImg, {
            opacity: 0.3,
            duration: 0.25,
            ease: 'power2.out',
            onComplete: () => {
              stageImg.src = targetImage;
              gsap.to(stageImg, { opacity: 1, duration: 0.45, ease: 'power2.out' });
            }
          });
        } else {
          stageImg.src = targetImage;
        }
      }
    }

    // 3. Stage HUD Information
    updateText('#showcase-number', state.lang === 'bn' ? toBengaliNumerals(activeItem.number) : activeItem.number);
    updateText('#showcase-accent-badge', activeItem.accent);
    updateText('#showcase-location', state.lang === 'bn' ? activeItem.location_bn : activeItem.location_en);
    updateText('#showcase-heading', state.lang === 'bn' ? activeItem.title_bn : activeItem.title_en);
    updateText('#showcase-specs-text', state.lang === 'bn' ? activeItem.specs_bn : activeItem.specs_en);
    updateText('#showcase-price', formatPrice(activeItem.priceBDT));

    const archLabel = state.lang === 'bn'
      ? `স্থাপত্য পরিকল্পনা: ${activeItem.architect_bn}`
      : `Architecture by ${activeItem.architect_en}`;
    updateText('#showcase-architect', archLabel);

    // 4. Feature Amenity Badges
    const featContainer = document.getElementById('showcase-features-container');
    if (featContainer && activeItem.features) {
      featContainer.innerHTML = activeItem.features.map(f => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] text-gray-200 border border-white/10 shadow-sm">
          <i class="fa-solid fa-circle-check text-gold-400 text-[10px]"></i>
          <span>${f}</span>
        </span>
      `).join('');
    }

    // 5. Day / Twilight Buttons Styling State
    const dayBtn = document.getElementById('showcase-view-day');
    const twilightBtn = document.getElementById('showcase-view-twilight');
    if (dayBtn && twilightBtn) {
      if (state.showcaseLighting === 'day') {
        dayBtn.className = 'showcase-lighting-btn active px-3 py-1 rounded-full text-xs font-semibold bg-gold-500 text-navy-950 transition-all flex items-center gap-1.5 shadow-md';
        twilightBtn.className = 'showcase-lighting-btn px-3 py-1 rounded-full text-xs font-semibold text-gray-300 hover:text-white transition-all flex items-center gap-1.5';
      } else {
        dayBtn.className = 'showcase-lighting-btn px-3 py-1 rounded-full text-xs font-semibold text-gray-300 hover:text-white transition-all flex items-center gap-1.5';
        twilightBtn.className = 'showcase-lighting-btn active px-3 py-1 rounded-full text-xs font-semibold bg-gold-500 text-navy-950 transition-all flex items-center gap-1.5 shadow-md';
      }
    }

    // 6. Thumbnails Filmstrip Below Stage
    const thumbGrid = document.getElementById('showcase-thumbnails-grid');
    if (thumbGrid) {
      thumbGrid.innerHTML = items.map((it, idx) => {
        const isActive = idx === state.activeShowcaseIndex;
        const title = state.lang === 'bn' ? it.title_bn : it.title_en;
        const loc = state.lang === 'bn' ? it.location_bn : it.location_en;
        const priceStr = formatPrice(it.priceBDT);
        const numStr = state.lang === 'bn' ? toBengaliNumerals(it.number) : it.number;
        const thumbImg = state.showcaseLighting === 'twilight' ? it.twilightImage : it.dayImage;

        return `
          <div
            class="showcase-thumb-item group relative rounded-2xl overflow-hidden glass-card p-3 border transition-all duration-300 cursor-pointer ${isActive ? 'border-gold-400 ring-2 ring-gold-400/40 shadow-xl scale-[1.02]' : 'theme-border hover:border-gold/50'}"
            data-index="${idx}">
            <div class="relative h-28 sm:h-32 rounded-xl overflow-hidden mb-3">
              <img
                src="${thumbImg}"
                alt="${title}"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80';"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
              <span class="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/80 text-gold-400 text-xs font-bold num-font">
                ${numStr}
              </span>
              <span class="absolute bottom-2 right-2 text-xs font-serif font-bold text-white bg-black/80 px-2 py-0.5 rounded num-font">
                ${priceStr}
              </span>
            </div>
            <h4 class="text-xs sm:text-sm font-bold theme-text-primary line-clamp-1 group-hover:text-gold-400 transition-colors">
              ${title}
            </h4>
            <p class="text-[11px] theme-text-secondary truncate mt-0.5">
              <i class="fa-solid fa-location-dot text-gold-500 mr-1"></i>${loc}
            </p>
          </div>
        `;
      }).join('');

      thumbGrid.querySelectorAll('.showcase-thumb-item').forEach(card => {
        card.addEventListener('click', () => {
          const idx = parseInt(card.getAttribute('data-index'), 10);
          state.activeShowcaseIndex = idx;
          renderShowcase();
          const stage = document.getElementById('showcase-stage');
          if (stage) {
            stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    }
  }

  // Render Services
  function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    const t = window.SITE_DATA[state.lang];
    container.innerHTML = t.services.items.map((srv) => {
      return `
        <div class="service-card-item glass-card p-8 rounded-3xl flex flex-col justify-between group hover:border-gold/50 transition-all duration-400 shadow-lg">
          <div>
            <div class="w-16 h-16 rounded-2xl bg-gold-500/10 border border-gold/30 flex items-center justify-center text-gold-400 text-2xl mb-6 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300">
              <i class="${srv.icon}"></i>
            </div>
            <h3 class="text-xl font-serif font-bold theme-text-primary mb-3 group-hover:text-gold-400 transition-colors">
              ${srv.title}
            </h3>
            <p class="theme-text-secondary text-sm leading-relaxed">
              ${srv.desc}
            </p>
          </div>
          <div class="mt-6 pt-4 border-t theme-border flex items-center text-xs font-semibold text-gold-400 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
            <span>Learn Advisory Scope</span>
            <i class="fa-solid fa-chevron-right ml-2 text-[10px]"></i>
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Testimonials
  function renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container) return;

    const testimonials = window.SITE_DATA.testimonials;
    container.innerHTML = testimonials.map((testi, idx) => {
      const name = state.lang === 'bn' ? testi.name_bn : testi.name_en;
      const role = state.lang === 'bn' ? testi.role_bn : testi.role_en;
      const quote = state.lang === 'bn' ? testi.quote_bn : testi.quote_en;

      return `
        <div class="testimonial-slide ${idx === 0 ? '' : 'hidden'} text-center max-w-3xl mx-auto px-4" data-slide-index="${idx}">
          <div class="flex justify-center gap-1 text-gold-400 text-lg mb-6">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <blockquote class="text-xl md:text-2xl font-serif italic theme-text-primary leading-relaxed mb-8">
            "${quote}"
          </blockquote>
          <div class="flex items-center justify-center gap-4">
            <img
              src="${testi.avatar}"
              alt="${name}"
              class="w-14 h-14 rounded-full object-cover border-2 border-gold/40 shadow-lg"
              onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80';"
            />
            <div class="text-left">
              <h4 class="font-bold theme-text-primary text-base">${name}</h4>
              <p class="text-xs text-gold-500 font-semibold">${role}</p>
              <p class="text-[11px] theme-text-secondary tracking-wide">${testi.property}</p>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Team
  function renderTeam() {
    const container = document.getElementById('team-grid');
    if (!container) return;

    const team = window.SITE_DATA.team;
    container.innerHTML = team.map(member => {
      const name = state.lang === 'bn' ? member.name_bn : member.name_en;
      const role = state.lang === 'bn' ? member.role_bn : member.role_en;
      const spec = state.lang === 'bn' ? member.specialty_bn : member.specialty_en;

      return `
        <div class="agent-card-item glass-card rounded-3xl overflow-hidden group border theme-border hover:border-gold/60 transition-all duration-400 shadow-xl">
          <div class="relative h-80 overflow-hidden">
            <img
              src="${member.image}"
              alt="${name}"
              loading="lazy"
              class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80';"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            
            <!-- Hover Reveal Contact Overlay -->
            <div class="absolute inset-0 bg-black/85 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <p class="text-xs text-gold-400 uppercase tracking-widest font-semibold mb-2">${spec}</p>
              <a href="tel:${member.phone}" class="w-full py-2 px-4 rounded-lg bg-white/10 hover:bg-gold-500 hover:text-navy-950 text-white text-xs font-semibold num-font transition-colors flex items-center justify-center gap-2">
                <i class="fa-solid fa-phone"></i> <span>${member.phone}</span>
              </a>
              <a href="mailto:${member.email}" class="w-full py-2 px-4 rounded-lg bg-white/10 hover:bg-gold-500 hover:text-navy-950 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2">
                <i class="fa-solid fa-envelope"></i> <span>Send Email</span>
              </a>
              <a href="${member.whatsapp}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-4 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2">
                <i class="fa-brands fa-whatsapp"></i> <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold font-serif theme-text-primary group-hover:text-gold-400 transition-colors">${name}</h3>
            <p class="text-xs text-gold-500 font-medium mb-1">${role}</p>
            <p class="text-xs theme-text-secondary line-clamp-1">${spec}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  // Open Property Details Modal (Exposed Globally)
  window.openPropertyModal = function(propId) {
    const prop = window.SITE_DATA.properties.find(p => p.id === propId);
    if (!prop || !elements.propertyModal) return;

    const title = state.lang === 'bn' ? prop.title_bn : prop.title_en;
    const location = state.lang === 'bn' ? prop.location_bn : prop.location_en;
    const desc = state.lang === 'bn' ? prop.description_bn : prop.description_en;
    const tag = state.lang === 'bn' ? prop.tag_bn : prop.tag_en;
    const priceFormatted = formatPrice(prop.priceBDT);
    const bdtCr = (prop.priceBDT / 10000000).toFixed(2);
    const calculatedUSD = Math.round(prop.priceBDT / state.usdToBdtRate);
    const usdStr = `$${calculatedUSD.toLocaleString()}`;

    const modalBody = document.getElementById('modal-dynamic-body');
    if (modalBody) {
      modalBody.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div class="relative h-72 sm:h-96 rounded-2xl overflow-hidden border theme-border shadow-2xl">
              <span class="property-tag shadow-lg">${tag}</span>
              <img
                src="${prop.image}"
                alt="${title}"
                class="w-full h-full object-cover"
                onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';"
              />
            </div>
            
            <!-- Quick Price Card (with num-font) -->
            <div class="mt-4 p-4 rounded-xl bg-white/5 border theme-border flex items-center justify-between">
              <div>
                <p class="text-xs theme-text-secondary uppercase tracking-widest">Investment Value</p>
                <p class="text-2xl font-serif font-bold text-gold-500 num-font">${priceFormatted}</p>
              </div>
              <div class="text-right text-xs theme-text-secondary num-font">
                <div>৳${bdtCr} Crore BDT</div>
                <div>${usdStr} USD</div>
              </div>
            </div>
          </div>

          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 text-xs text-gold-500 font-semibold mb-2">
                <i class="fa-solid fa-location-dot"></i>
                <span>${location}</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-serif font-bold theme-text-primary mb-4">${title}</h2>
              <p class="theme-text-secondary text-sm leading-relaxed mb-6">${desc}</p>

              <!-- Key Specs -->
              <div class="grid grid-cols-3 gap-3 p-4 rounded-xl bg-white/5 border theme-border mb-6 text-center">
                <div>
                  <p class="text-xs theme-text-secondary">Bedrooms</p>
                  <p class="text-lg font-bold theme-text-primary num-font">${prop.beds > 0 ? prop.beds : 'N/A'}</p>
                </div>
                <div>
                  <p class="text-xs theme-text-secondary">Bathrooms</p>
                  <p class="text-lg font-bold theme-text-primary num-font">${prop.baths > 0 ? prop.baths : 'N/A'}</p>
                </div>
                <div>
                  <p class="text-xs theme-text-secondary">Floor Area</p>
                  <p class="text-lg font-bold theme-text-primary num-font">${prop.area.toLocaleString()} sqft</p>
                </div>
              </div>

              <!-- Verified Amenities -->
              <h4 class="text-xs uppercase tracking-widest font-bold text-gold-500 mb-3">Architectural Features & Amenities</h4>
              <div class="grid grid-cols-2 gap-2 mb-8">
                ${prop.amenities.map(amenity => `
                  <div class="flex items-center gap-2 text-xs theme-text-secondary">
                    <i class="fa-solid fa-circle-check text-gold-500"></i>
                    <span>${amenity}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-2.5 pt-4 border-t theme-border">
              <a
                href="https://wa.me/8801711992001?text=Hello%20Lumiere%20Estates,%20I%20am%20inquiring%20about%20${encodeURIComponent(title)}"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors">
                <i class="fa-brands fa-whatsapp text-base"></i>
                <span>Direct WhatsApp</span>
              </a>
              <button
                id="modal-calc-cta"
                class="flex-1 py-3 px-3 rounded-xl border border-gold/40 hover:bg-gold/15 text-gold-400 font-semibold text-xs flex items-center justify-center gap-2 transition-colors">
                <i class="fa-solid fa-calculator"></i>
                <span>ROI Calculator</span>
              </button>
              <button
                id="modal-tour-cta"
                class="flex-1 py-3 px-3 rounded-xl btn-gold text-navy-950 font-semibold text-xs flex items-center justify-center gap-2">
                <i class="fa-regular fa-calendar-check"></i>
                <span>Schedule Showing</span>
              </button>
            </div>
          </div>
        </div>
      `;

      const calcCta = document.getElementById('modal-calc-cta');
      if (calcCta) {
        calcCta.addEventListener('click', () => {
          closePropertyModal();
          openCalculator(prop.priceBDT);
        });
      }

      const tourCta = document.getElementById('modal-tour-cta');
      if (tourCta) {
        tourCta.addEventListener('click', () => {
          closePropertyModal();
          const contactSec = document.getElementById('contact');
          if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }

    elements.propertyModal.classList.remove('hidden');
    elements.body.style.overflow = 'hidden';

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(elements.modalContainer,
        { scale: 0.92, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }
  };

  // Close Modal
  function closePropertyModal() {
    if (!elements.propertyModal) return;
    if (typeof gsap !== 'undefined') {
      gsap.to(elements.modalContainer, {
        scale: 0.95,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          elements.propertyModal.classList.add('hidden');
          elements.body.style.overflow = '';
        }
      });
    } else {
      elements.propertyModal.classList.add('hidden');
      elements.body.style.overflow = '';
    }
  }

  // VIP Investment & Mortgage Calculator Logic
  function updateCalculator() {
    if (!elements.calcSliderPrice) return;

    const price = parseFloat(elements.calcSliderPrice.value);
    const downPercent = parseFloat(elements.calcSliderDown ? elements.calcSliderDown.value : 25);
    const tenureYears = parseFloat(elements.calcSliderTenure ? elements.calcSliderTenure.value : 15);
    const annualRate = parseFloat(elements.calcSliderRate ? elements.calcSliderRate.value : 9.5);

    const downAmount = Math.round(price * (downPercent / 100));
    const loanPrincipal = price - downAmount;

    // Monthly Interest Rate & Total Months
    const monthlyRate = (annualRate / 100) / 12;
    const totalMonths = tenureYears * 12;

    // EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
    let monthlyEMI = 0;
    if (monthlyRate > 0) {
      const compound = Math.pow(1 + monthlyRate, totalMonths);
      monthlyEMI = Math.round((loanPrincipal * monthlyRate * compound) / (compound - 1));
    } else {
      monthlyEMI = Math.round(loanPrincipal / totalMonths);
    }

    const totalInterest = Math.max(0, (monthlyEMI * totalMonths) - loanPrincipal);

    // Projected Gross Yield (approx 6.8% per annum)
    const annualRental = Math.round(price * 0.068);
    const monthlyRental = Math.round(annualRental / 12);

    // Formatted Values
    const priceFormatted = formatPrice(price);
    const downAmtFormatted = formatPrice(downAmount);
    const loanFormatted = formatPrice(loanPrincipal);
    const totalInterestFormatted = formatPrice(totalInterest);

    let emiStr = '';
    if (state.currency === 'USD') {
      const emiValUSD = Math.round(monthlyEMI / state.usdToBdtRate);
      emiStr = `$${emiValUSD.toLocaleString()}`;
    } else {
      emiStr = `৳${monthlyEMI.toLocaleString()}`;
    }
    const emiUSDNumber = Math.round(monthlyEMI / state.usdToBdtRate);
    const emiUSD = `≈ $${emiUSDNumber.toLocaleString()} USD / mo`;

    const monthlyRentalStr = state.currency === 'USD'
      ? `$${Math.round(monthlyRental / state.usdToBdtRate).toLocaleString()} / mo rental`
      : `৳${monthlyRental.toLocaleString()} / mo rental`;

    // Update Slider Displays
    updateText('#calc-display-price', priceFormatted);
    updateText('#calc-display-down', `${downPercent}% (${downAmtFormatted})`);
    updateText('#calc-display-tenure', `${tenureYears} ${state.lang === 'bn' ? 'বছর' : 'Years'}`);
    updateText('#calc-display-rate', `${annualRate.toFixed(2)}%`);

    // Update Capital Structure Allocation Progress Bar
    const loanPercent = 100 - downPercent;
    const equityLabel = state.lang === 'bn' 
      ? `${toBengaliNumerals(downPercent)}% ইকুইটি • ${downAmtFormatted}` 
      : `${downPercent}% Equity • ${downAmtFormatted}`;
    const debtLabel = state.lang === 'bn' 
      ? `${toBengaliNumerals(loanPercent)}% ব্যাংক ঋণ • ${loanFormatted}` 
      : `${loanPercent}% Bank Loan • ${loanFormatted}`;

    const barDownText = document.querySelector('#calc-bar-down-pct span:last-child');
    if (barDownText) barDownText.innerText = equityLabel;
    const barLoanText = document.querySelector('#calc-bar-loan-pct span:last-child');
    if (barLoanText) barLoanText.innerText = debtLabel;

    const barDownFill = document.getElementById('calc-bar-down-fill');
    if (barDownFill) barDownFill.style.width = `${downPercent}%`;
    const barLoanFill = document.getElementById('calc-bar-loan-fill');
    if (barLoanFill) barLoanFill.style.width = `${loanPercent}%`;

    // Update HUD Results
    updateText('#calc-res-emi-val', state.lang === 'bn' ? toBengaliNumerals(emiStr) : emiStr);
    updateText('#calc-res-emi-usd', state.lang === 'bn' ? toBengaliNumerals(emiUSD) : emiUSD);
    updateText('#calc-res-yield-val', '6.8% p.a.');
    updateText('#calc-res-rental-val', state.lang === 'bn' ? toBengaliNumerals(monthlyRentalStr) : monthlyRentalStr);

    // Ledger Items
    updateText('#calc-res-total-asset', priceFormatted);
    updateText('#calc-res-down-amt', downAmtFormatted);
    updateText('#calc-res-loan', loanFormatted);
    updateText('#calc-res-total-interest', totalInterestFormatted);

    // Sync Active Preset Buttons
    document.querySelectorAll('.calc-preset-chip').forEach(chip => {
      const chipVal = parseFloat(chip.dataset.val);
      chip.classList.toggle('active', Math.abs(chipVal - price) < 1000000);
    });

    document.querySelectorAll('.calc-down-chip').forEach(chip => {
      const chipVal = parseFloat(chip.dataset.val);
      chip.classList.toggle('active', chipVal === downPercent);
    });

    document.querySelectorAll('.calc-tenure-btn').forEach(btn => {
      const btnVal = parseFloat(btn.dataset.val);
      btn.classList.toggle('active', btnVal === tenureYears);
    });
  }

  function openCalculator(initialPrice) {
    if (!elements.calcModal) return;
    if (initialPrice && elements.calcSliderPrice) {
      elements.calcSliderPrice.value = initialPrice;
    }
    updateCalculator();
    elements.calcModal.classList.remove('hidden');
    elements.body.style.overflow = 'hidden';

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(elements.calcContainer,
        { scale: 0.92, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }
  }

  function closeCalculator() {
    if (!elements.calcModal) return;
    if (typeof gsap !== 'undefined') {
      gsap.to(elements.calcContainer, {
        scale: 0.95,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          elements.calcModal.classList.add('hidden');
          elements.body.style.overflow = '';
        }
      });
    } else {
      elements.calcModal.classList.add('hidden');
      elements.body.style.overflow = '';
    }
  }

  // Circular Round Scroll Progress Indicator
  function initCircularScrollWidget() {
    const widget = document.getElementById('circular-scroll-indicator');
    const circle = document.getElementById('circular-scroll-circle');
    const pctLabel = document.getElementById('circular-scroll-percent');
    if (!widget || !circle) return;

    const circumference = 2 * Math.PI * 45; // ~282.74

    window.addEventListener('scroll', () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      const scrollPercent = totalHeight > 0 ? Math.min(100, Math.max(0, (scrollPos / totalHeight) * 100)) : 0;
      
      const offset = circumference - (scrollPercent / 100) * circumference;
      circle.style.strokeDashoffset = offset;
      if (pctLabel) pctLabel.innerText = Math.round(scrollPercent) + '%';
    });

    widget.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Bind Event Listeners
  function initEventListeners() {
    // Header Language Toggle Button (Only in Header)
    if (elements.langBtn) {
      elements.langBtn.addEventListener('click', () => {
        const nextLang = state.lang === 'en' ? 'bn' : 'en';
        applyLanguage(nextLang);
      });
    }

    // Header Theme Toggle Button
    if (elements.themeBtn) {
      elements.themeBtn.addEventListener('click', toggleTheme);
    }

    // Currency Toggle Button
    if (elements.currencyBtn) {
      elements.currencyBtn.addEventListener('click', toggleCurrency);
    }

    // Filter Buttons Click
    elements.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterVal = btn.getAttribute('data-filter');
        state.activeFilter = filterVal;

        elements.filterBtns.forEach(b => {
          const isCurrent = b === btn;
          b.classList.toggle('bg-gold-500', isCurrent);
          b.classList.toggle('text-navy-950', isCurrent);
          b.classList.toggle('bg-white/5', !isCurrent);
        });

        renderProperties();
      });
    });

    // Hero Search Intent Tabs
    document.querySelectorAll('.search-tab-btn').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.search-tab-btn').forEach(t => {
          t.classList.remove('active', 'bg-gold-500', 'text-navy-950');
          t.classList.add('theme-text-secondary');
        });
        tab.classList.add('active', 'bg-gold-500', 'text-navy-950');
        tab.classList.remove('theme-text-secondary');

        const intent = tab.getAttribute('data-intent');
        if (intent === 'buy') state.activeFilter = 'all';
        if (intent === 'rent') state.activeFilter = 'apartment';
        if (intent === 'invest') state.activeFilter = 'commercial';
        renderProperties();
      });
    });

    // Live Debounced Search Input
    let searchDebounceTimer = null;
    if (elements.searchInputLocation) {
      elements.searchInputLocation.addEventListener('input', (e) => {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
          state.activeSearch.location = e.target.value;
          renderProperties();
        }, 220);
      });
    }

    // Hero Quick Location Pills
    document.querySelectorAll('.quick-loc-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const loc = pill.getAttribute('data-loc');
        if (elements.searchInputLocation) {
          elements.searchInputLocation.value = loc;
        }
        state.activeSearch.location = loc;
        renderProperties();
        const featSec = document.getElementById('featured');
        if (featSec) {
          featSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Hero Background Switcher Buttons
    document.querySelectorAll('.hero-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.hero-thumb-btn').forEach(b => {
          b.classList.remove('active', 'border-gold-400', 'text-gold-300');
          b.classList.add('border-white/20', 'text-gray-200');
        });
        btn.classList.add('active', 'border-gold-400', 'text-gold-300');
        btn.classList.remove('border-white/20', 'text-gray-200');

        const newUrl = btn.getAttribute('data-bg');
        if (elements.heroBgImage && newUrl) {
          elements.heroBgImage.style.opacity = '0';
          setTimeout(() => {
            elements.heroBgImage.src = newUrl;
            elements.heroBgImage.style.opacity = '1';
          }, 250);
        }
      });
    });

    // Hero Search Form Submit
    if (elements.searchForm) {
      elements.searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.activeSearch.location = elements.searchInputLocation ? elements.searchInputLocation.value : '';
        state.activeSearch.type = elements.searchSelectType ? elements.searchSelectType.value : 'all';
        state.activeSearch.priceTier = elements.searchSelectPrice ? elements.searchSelectPrice.value : 'all';

        state.activeFilter = state.activeSearch.type === 'all' ? 'all' : state.activeSearch.type;
        elements.filterBtns.forEach(btn => {
          const btnFilter = btn.getAttribute('data-filter');
          const isMatch = btnFilter === state.activeFilter;
          btn.classList.toggle('bg-gold-500', isMatch);
          btn.classList.toggle('text-navy-950', isMatch);
          btn.classList.toggle('bg-white/5', !isMatch);
        });

        renderProperties();

        const featuredSec = document.getElementById('featured');
        if (featuredSec) {
          featuredSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Modal Close Triggers
    if (elements.modalCloseBtn) {
      elements.modalCloseBtn.addEventListener('click', closePropertyModal);
    }
    if (elements.modalBackdrop) {
      elements.modalBackdrop.addEventListener('click', closePropertyModal);
    }
    if (elements.calcCloseBtn) {
      elements.calcCloseBtn.addEventListener('click', closeCalculator);
    }
    if (elements.calcBackdrop) {
      elements.calcBackdrop.addEventListener('click', closeCalculator);
    }
    if (elements.openCalcBtn) {
      elements.openCalcBtn.addEventListener('click', () => openCalculator());
    }
    if (elements.mobileOpenCalcBtn) {
      elements.mobileOpenCalcBtn.addEventListener('click', () => {
        closeMobileNav();
        openCalculator();
      });
    }

    // Calculator Sliders Input Listeners
    ['calc-slider-price', 'calc-slider-down', 'calc-slider-tenure', 'calc-slider-rate'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateCalculator);
    });

    // Preset Valuation Chips
    document.querySelectorAll('.calc-preset-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-val');
        if (elements.calcSliderPrice && val) {
          elements.calcSliderPrice.value = val;
          updateCalculator();
        }
      });
    });

    // Preset Down Payment Chips
    document.querySelectorAll('.calc-down-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-val');
        if (elements.calcSliderDown && val) {
          elements.calcSliderDown.value = val;
          updateCalculator();
        }
      });
    });

    // Preset Tenure Buttons
    document.querySelectorAll('.calc-tenure-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-val');
        if (elements.calcSliderTenure && val) {
          elements.calcSliderTenure.value = val;
          updateCalculator();
        }
      });
    });

    const calcConsultBtn = document.getElementById('calc-consult-btn');
    if (calcConsultBtn) {
      calcConsultBtn.addEventListener('click', () => {
        closeCalculator();
        const wealthBtn = document.querySelector('.intent-pill-btn[data-intent*="Wealth"]') || document.querySelectorAll('.intent-pill-btn')[3];
        if (wealthBtn) wealthBtn.click();
        const contactSec = document.getElementById('contact');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePropertyModal();
        closeCalculator();
      }
    });

    // Showcase Day / Twilight Lighting Toggles
    const dayBtn = document.getElementById('showcase-view-day');
    const twilightBtn = document.getElementById('showcase-view-twilight');
    if (dayBtn) {
      dayBtn.addEventListener('click', () => {
        state.showcaseLighting = 'day';
        renderShowcase();
      });
    }
    if (twilightBtn) {
      twilightBtn.addEventListener('click', () => {
        state.showcaseLighting = 'twilight';
        renderShowcase();
      });
    }

    // Showcase Dossier PDF Button
    const dossierBtn = document.getElementById('showcase-dossier-btn');
    if (dossierBtn) {
      dossierBtn.addEventListener('click', () => {
        const msg = state.lang === 'bn'
          ? 'লুমিয়ের প্রাইভেট ডসিয়ার ও আর্কিটেকচারাল ব্রোশিউর আপনার ইমেইলে প্রেরণের জন্য সংরক্ষিত হয়েছে।'
          : 'Architectural Dossier & Specifications registered for secure transmission to your email.';
        showToast(msg);
      });
    }

    // Contact Intent Selector Pills
    const intentPills = document.querySelectorAll('.intent-pill-btn');
    const hiddenIntent = document.getElementById('selected-intent');
    intentPills.forEach(pill => {
      pill.addEventListener('click', () => {
        intentPills.forEach(p => {
          p.classList.remove('active', 'bg-gold-500', 'text-navy-950');
          p.classList.add('bg-white/5', 'theme-text-secondary', 'border', 'theme-border');
        });
        pill.classList.add('active', 'bg-gold-500', 'text-navy-950');
        pill.classList.remove('bg-white/5', 'theme-text-secondary', 'border', 'theme-border');

        const intentVal = pill.getAttribute('data-intent');
        if (hiddenIntent && intentVal) {
          hiddenIntent.value = intentVal;
        }
      });
    });

    // Contact Form Handler
    if (elements.contactForm) {
      elements.contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('contact-submit-btn');
        const submitText = document.getElementById('contact-submit-btn-text');
        const t = window.SITE_DATA[state.lang];

        if (submitBtn && submitText) {
          submitBtn.disabled = true;
          submitText.innerText = t.contact.form.submitting;
        }

        setTimeout(() => {
          if (submitBtn && submitText) {
            submitBtn.disabled = false;
            submitText.innerText = t.contact.form.submitButton;
          }
          elements.contactForm.reset();
          const ndaBox = document.getElementById('contact-nda');
          if (ndaBox) ndaBox.checked = true;
          showToast(t.contact.form.successMsg);
        }, 1200);
      });
    }

    // Mobile Menu Drawer
    if (elements.mobileMenuBtn && elements.mobileNavDrawer) {
      elements.mobileMenuBtn.addEventListener('click', () => {
        elements.mobileNavDrawer.classList.remove('hidden');
        if (typeof gsap !== 'undefined') {
          gsap.fromTo('#mobile-nav-panel',
            { x: '100%' },
            { x: '0%', duration: 0.35, ease: 'power3.out' }
          );
        }
      });
    }

    if (elements.mobileMenuClose && elements.mobileNavDrawer) {
      elements.mobileMenuClose.addEventListener('click', closeMobileNav);
    }

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    function closeMobileNav() {
      if (typeof gsap !== 'undefined') {
        gsap.to('#mobile-nav-panel', {
          x: '100%',
          duration: 0.25,
          ease: 'power2.in',
          onComplete: () => {
            elements.mobileNavDrawer.classList.add('hidden');
          }
        });
      } else {
        elements.mobileNavDrawer.classList.add('hidden');
      }
    }
  }

  // Show Toast
  function showToast(message) {
    if (!elements.contactToast) return;
    const msgEl = document.getElementById('toast-msg');
    if (msgEl) msgEl.innerText = message;

    elements.contactToast.classList.remove('hidden');
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(elements.contactToast,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.5)' }
      );
      setTimeout(() => {
        gsap.to(elements.contactToast, {
          y: 50,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => elements.contactToast.classList.add('hidden')
        });
      }, 4500);
    } else {
      setTimeout(() => elements.contactToast.classList.add('hidden'), 4500);
    }
  }

  // Initialize App on DOM Ready
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    applyLanguage(state.lang);
    initEventListeners();
    initCircularScrollWidget();
    fetchLiveExchangeRate();

    // Poll live exchange rate every 5 minutes
    setInterval(fetchLiveExchangeRate, 300000);

    if (window.LumiereAnimations) {
      window.LumiereAnimations.init();
    }
  });

})();
