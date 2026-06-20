/* ============================================================
   TERRA NUTRI — ANIMATIONS.JS (GSAP + ScrollTrigger)
   ============================================================ */

'use strict';

function initAnimations() {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ── Hero Animations ──────────────────────────────────────
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .to('.hero__badge', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.1
    })
    .to('.hero__title', {
      opacity: 1,
      y: 0,
      duration: 1,
    }, '-=0.4')
    .to('.hero__subtitle', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, '-=0.6')
    .to('.hero__actions', {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, '-=0.5')
    .to('.hero__scroll', {
      opacity: 1,
      duration: 0.6,
    }, '-=0.3')
    .from('.hero__stat', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1
    }, '-=0.4');

  // Hero parallax
  gsap.to('.hero__bg-img', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    }
  });

  // ── Utility: animate element when it enters viewport ─────
  function animateOnScroll(selector, fromVars, triggerSelector) {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    elements.forEach(function(el) {
      // Set initial state
      gsap.set(el, { opacity: 0, y: fromVars.y || 0, x: fromVars.x || 0, scale: fromVars.scale || 1 });

      ScrollTrigger.create({
        trigger: triggerSelector ? el.closest(triggerSelector) || el : el,
        start: 'top 90%',
        once: true,
        onEnter: function() {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: fromVars.duration || 0.8,
            ease: fromVars.ease || 'power3.out',
            delay: fromVars.delay || 0,
            clearProps: 'transform,opacity'
          });
        }
      });
    });
  }

  function animateGroupOnScroll(selector, fromVars, groupTrigger) {
    const group = document.querySelector(groupTrigger || selector);
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    // Set initial state for all
    gsap.set(elements, { opacity: 0, y: fromVars.y || 0, x: fromVars.x || 0, scale: fromVars.scale || 1 });

    ScrollTrigger.create({
      trigger: group,
      start: 'top 88%',
      once: true,
      onEnter: function() {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: fromVars.duration || 0.8,
          stagger: fromVars.stagger || 0.1,
          ease: fromVars.ease || 'power3.out',
          clearProps: 'transform,opacity'
        });
      }
    });
  }

  // ── About Section ────────────────────────────────────────
  animateOnScroll('.about__image-wrapper', { x: -60, duration: 1 });
  animateGroupOnScroll('.about__content > *', { y: 40, duration: 0.8, stagger: 0.15 }, '.about__content');
  animateOnScroll('.about__image-badge', { scale: 0.5, duration: 0.8 });
  animateOnScroll('.about__image-accent', { scale: 0.7, x: 30, duration: 0.9 });
  animateGroupOnScroll('.counter-item', { y: 30, duration: 0.7, stagger: 0.12 }, '.about__counters');

  // ── Substrates Section ───────────────────────────────────
  animateOnScroll('.substrates__header', { y: 40, duration: 0.9 });
  animateGroupOnScroll('.substrate-card', { y: 50, duration: 0.8, stagger: 0.08 }, '.substrates__grid');

  // ── Applications Section ─────────────────────────────────
  animateOnScroll('.applications__header', { y: 40, duration: 0.9 });

  document.querySelectorAll('.application-block').forEach(function(block) {
    var isReverse = block.classList.contains('application-block--reverse');
    var imgWrapper = block.querySelector('.application-block__image-wrapper');
    var content = block.querySelector('.application-block__content');

    if (imgWrapper) {
      gsap.set(imgWrapper, { opacity: 0, x: isReverse ? 60 : -60 });
      ScrollTrigger.create({
        trigger: block,
        start: 'top 88%',
        once: true,
        onEnter: function() {
          gsap.to(imgWrapper, {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });
        }
      });
    }

    if (content) {
      var children = Array.from(content.children);
      gsap.set(children, { opacity: 0, y: 30 });
      ScrollTrigger.create({
        trigger: block,
        start: 'top 88%',
        once: true,
        onEnter: function() {
          gsap.to(children, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });
        }
      });
    }
  });

  // ── Benefits Strip ───────────────────────────────────────
  animateGroupOnScroll('.benefit-strip-item', { y: 30, duration: 0.7, stagger: 0.1 }, '.benefits-strip__grid');

  // ── Why Choose Us Section ────────────────────────────────
  animateOnScroll('.why-us__header', { y: 40, duration: 0.9 });
  animateGroupOnScroll('.why-card', { y: 50, duration: 0.8, stagger: 0.1 }, '.why-us__grid');
  animateOnScroll('.why-us__cta-block', { y: 40, scale: 0.97, duration: 1 });

  // ── Section Labels ───────────────────────────────────────
  animateGroupOnScroll('.section-label', { y: 20, duration: 0.6, stagger: 0 });
  animateGroupOnScroll('.divider', { y: 10, duration: 0.5, stagger: 0 });

  // ── Footer ───────────────────────────────────────────────
  animateGroupOnScroll('.footer__grid > *', { y: 30, duration: 0.7, stagger: 0.1 }, '.footer__grid');

  // ── Refresh ScrollTrigger after setup ────────────────────
  ScrollTrigger.refresh();
}

// Export for main.js
window.initAnimations = initAnimations;
