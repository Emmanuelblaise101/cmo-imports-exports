/* C:\Users\hp\OneDrive\Desktop\CMO Import & Export\js\animations.js */

// Wait for scripts to load
document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initGSAPAnimations();
  } else {
    initCSSFallbackReveal();
  }
});

function initGSAPAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Staggered reveal for grid layouts
  gsap.utils.toArray('.stagger-grid').forEach(grid => {
    const items = grid.querySelectorAll('.stagger-item');
    gsap.from(items, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: grid,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Single fade-up reveals
  gsap.utils.toArray('.reveal-up').forEach(element => {
    gsap.from(element, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Animated stat number count-up
  gsap.utils.toArray('.stat-counter').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
    
    // Animate a plain object to control count-up increments
    const countObj = { val: 0 };
    gsap.to(countObj, {
      val: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        counter.innerText = Math.floor(countObj.val);
      },
      scrollTrigger: {
        trigger: counter,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  });
}

/**
 * Fallback Intersection Observer reveal for when GSAP CDN is blocked or unavailable
 */
function initCSSFallbackReveal() {
  const observerOptions = {
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-up, .stagger-item').forEach(el => {
    el.classList.add('reveal-on-scroll');
    observer.observe(el);
  });
}
