/**
 * Lumière Estates - Master GSAP & Lenis Animation Engine
 * Production-ready 60fps animations with ScrollTrigger, Parallax, and Magnetic effects.
 */

window.LumiereAnimations = (function() {
  let lenisInstance = null;
  let horizontalScrollTrigger = null;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Lenis Smooth Scrolling
  function initLenis() {
    if (isReducedMotion || typeof Lenis === 'undefined') return;

    try {
      lenisInstance = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.8,
      });

      lenisInstance.on('scroll', () => {
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.update();
        }
      });

      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    } catch (e) {
      console.warn("Lenis initialization skipped:", e);
    }
  }

  // Preloader & Page Load Intro Timeline
  function initPageLoadIntro() {
    const preloader = document.getElementById('site-preloader');
    const preloaderLine = document.querySelector('.preloader-gold-line');
    const preloaderBrand = document.querySelector('.preloader-brand');

    function removePreloader() {
      if (preloader && preloader.style.display !== 'none') {
        if (typeof gsap !== 'undefined') {
          gsap.to(preloader, {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => { preloader.style.display = 'none'; }
          });
        } else {
          preloader.style.display = 'none';
        }
      }
      initScrollTriggers();
    }

    // Safety timeout: Never leave user stuck on preloader
    setTimeout(removePreloader, 1000);

    if (isReducedMotion || typeof gsap === 'undefined') {
      removePreloader();
      return;
    }

    const introTl = gsap.timeline({
      onComplete: removePreloader
    });

    if (preloaderLine && preloaderBrand) {
      introTl
        .to(preloaderLine, { width: '100%', duration: 0.6, ease: 'power2.inOut' })
        .to(preloaderBrand, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '-=0.3')
        .to(preloader, { opacity: 0, duration: 0.35, delay: 0.1 });
    }

    // Hero Entrance
    introTl
      .from('#main-nav', { y: -20, opacity: 0.6, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      .from('.hero-badge-anim', { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      .from('.hero-title-line', {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.2')
      .from('.hero-subtitle-anim', { y: 25, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .from('.hero-search-anim', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'back.out(1.1)'
      }, '-=0.3');
  }

  // Sticky Always-Visible Navbar with Frosted Blur & Border on Scroll
  function initSmartNavbar() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 60) {
        nav.classList.add('shadow-2xl', 'border-b', 'border-gold/30', 'bg-navy-950/95');
      } else {
        nav.classList.remove('shadow-2xl', 'border-b', 'border-gold/30', 'bg-navy-950/95');
      }
    });
  }

  // Hero Parallax Background
  function initParallax() {
    if (isReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    const heroBg = document.querySelector('.hero-bg-img');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    const aboutImg = document.querySelector('.about-parallax-img');
    if (aboutImg) {
      gsap.to(aboutImg, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }
  }

  // Animated Numerical Counters
  function initAnimatedCounters() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    const counters = document.querySelectorAll('.stat-counter-number');
    counters.forEach(counter => {
      const targetVal = parseFloat(counter.getAttribute('data-target') || '0');
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const isDecimal = targetVal % 1 !== 0;

      ScrollTrigger.create({
        trigger: counter,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: targetVal,
            duration: 2.0,
            ease: 'power3.out',
            onUpdate: () => {
              const formattedVal = isDecimal ? obj.val.toFixed(1) : Math.floor(obj.val).toLocaleString();
              counter.innerText = prefix + formattedVal + suffix;
            }
          });
        }
      });
    });
  }

  // Pinned Horizontal Showcase Scroll
  function initHorizontalShowcase() {
    if (isReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    const showcaseSection = document.getElementById('showcase-section');
    const track = document.getElementById('showcase-track');

    if (!showcaseSection || !track) return;

    if (window.innerWidth >= 768) {
      const totalWidth = track.scrollWidth - window.innerWidth + 180;

      if (horizontalScrollTrigger) {
        horizontalScrollTrigger.kill();
      }

      horizontalScrollTrigger = gsap.to(track, {
        x: () => -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: showcaseSection,
          pin: true,
          scrub: 1.2,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
        }
      });
    }
  }

  // Staggered Scroll Triggers for Cards & Sections
  function initScrollTriggers() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // Reveal Headings
    gsap.utils.toArray('.reveal-heading').forEach(heading => {
      gsap.from(heading, {
        y: 35,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Featured Property Cards Stagger
    ScrollTrigger.batch('.property-card-batch', {
      interval: 0.1,
      batchMax: 3,
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 40, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }
      ),
      start: 'top 90%'
    });

    // Categories Cards Stagger
    ScrollTrigger.batch('.category-card-item', {
      interval: 0.1,
      batchMax: 4,
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }
      ),
      start: 'top 90%'
    });

    // Service Cards Stagger
    ScrollTrigger.batch('.service-card-item', {
      interval: 0.1,
      batchMax: 4,
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power2.out', overwrite: 'auto' }
      ),
      start: 'top 90%'
    });

    // Agent Cards Stagger
    ScrollTrigger.batch('.agent-card-item', {
      interval: 0.1,
      batchMax: 4,
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }
      ),
      start: 'top 90%'
    });

    // CTA Section Reveal
    const ctaCard = document.querySelector('.cta-reveal-card');
    if (ctaCard) {
      gsap.from(ctaCard, {
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaCard,
          start: 'top 85%'
        }
      });
    }

    ScrollTrigger.refresh();
  }

  // Magnetic Button Effect
  function initMagneticButtons() {
    if (isReducedMotion || typeof gsap === 'undefined' || window.innerWidth < 1024) return;

    const magneticElements = document.querySelectorAll('.btn-magnetic');
    magneticElements.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1.1, 0.4)'
        });
      });
    });
  }

  // Testimonials Auto-sliding Carousel
  function initTestimonialsCarousel() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    const prevBtn = document.getElementById('testi-prev');
    const nextBtn = document.getElementById('testi-next');
    if (slides.length === 0) return;

    let currentIndex = 0;
    let autoPlayTimer = null;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        if (i === index) {
          slide.classList.remove('hidden');
          gsap.fromTo(slide,
            { opacity: 0, x: 25 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }
          );
        } else {
          slide.classList.add('hidden');
        }
      });

      dots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.add('bg-gold-500', 'w-8');
          dot.classList.remove('bg-white/30', 'w-2.5');
        } else {
          dot.classList.remove('bg-gold-500', 'w-8');
          dot.classList.add('bg-white/30', 'w-2.5');
        }
      });

      currentIndex = index;
    }

    function nextSlide() {
      const next = (currentIndex + 1) % slides.length;
      showSlide(next);
    }

    function prevSlide() {
      const prev = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(prev);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { resetAutoPlay(); nextSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { resetAutoPlay(); prevSlide(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        resetAutoPlay();
        showSlide(i);
      });
    });

    function startAutoPlay() {
      autoPlayTimer = setInterval(nextSlide, 5500);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    }

    showSlide(0);
    startAutoPlay();

    const carouselContainer = document.getElementById('testimonials-container');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
      carouselContainer.addEventListener('mouseleave', () => startAutoPlay());
    }
  }

  // Battery & CPU optimization when tab is hidden or backgrounded
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (typeof gsap !== 'undefined') gsap.ticker.sleep();
    } else {
      if (typeof gsap !== 'undefined') gsap.ticker.wake();
    }
  });

  // Debounced Window Resize for smooth 60fps performance
  let resizeTimeout = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 250);
  });

  return {
    init: function() {
      initLenis();
      initPageLoadIntro();
      initSmartNavbar();
      initParallax();
      initAnimatedCounters();
      initHorizontalShowcase();
      initMagneticButtons();
      initTestimonialsCarousel();
    },
    refreshTriggers: function() {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }
  };
})();
