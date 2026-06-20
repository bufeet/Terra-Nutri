/* ============================================================
   TERRA NUTRI — SCROLL.JS (Lenis Smooth Scroll)
   ============================================================ */

'use strict';

function initLenis() {
  // Check if Lenis is available
  if (typeof Lenis === 'undefined') return;

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Make lenis globally accessible
  window.lenis = lenis;
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize after a short delay to ensure GSAP is ready
  setTimeout(initLenis, 100);
});
