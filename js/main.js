/* C:\Users\hp\OneDrive\Desktop\CMO Import & Export\js\main.js */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initNewsletterForm();
  initSystemStatus();
  initActiveNav();
});

/**
 * Handles navbar visual changes when scrolling
 */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar-primary');
  if (!navbar) return;

  // Check if page has a transparent hero overlay setting
  const isOverlayPage = navbar.classList.contains('navbar-overlay');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      if (isOverlayPage) {
        navbar.classList.remove('bg-transparent', 'text-white');
        navbar.classList.add('bg-white', 'text-slate-900', 'shadow-md');
      } else {
        navbar.classList.add('shadow-md');
      }
    } else {
      if (isOverlayPage) {
        navbar.classList.add('bg-transparent', 'text-white');
        navbar.classList.remove('bg-white', 'text-slate-900', 'shadow-md');
      } else {
        navbar.classList.remove('shadow-md');
      }
    }
  });
}

/**
 * Mobile drawer open/close logic
 */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!hamburgerBtn || !mobileMenu) return;

  hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-full');
    document.body.classList.add('overflow-hidden');
  });

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    });
  }

  // Close drawer on clicking links
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    });
  });
}

/**
 * Handles client-side feedback for footer newsletter subscriptions
 */
function initNewsletterForm() {
  const newsletterForm = document.getElementById('newsletter-form');
  if (!newsletterForm) return;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const submitBtn = newsletterForm.querySelector('button');
    if (!emailInput || !submitBtn) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerText = 'Subscribing...';

    setTimeout(() => {
      emailInput.value = '';
      submitBtn.innerText = 'Subscribed!';
      submitBtn.classList.remove('bg-amber-500', 'text-slate-900');
      submitBtn.classList.add('bg-green-600', 'text-white');

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('bg-green-600', 'text-white');
        submitBtn.classList.add('bg-amber-500', 'text-slate-900');
        submitBtn.disabled = false;
      }, 3000);
    }, 1200);
  });
}

/**
 * Displays live time/system status update in the footer
 */
function initSystemStatus() {
  const timeEl = document.getElementById('system-time');
  if (!timeEl) return;

  function updateTime() {
    const now = new Date();
    const utcOptions = { timeZone: 'Africa/Lagos', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const timeStr = now.toLocaleTimeString('en-US', utcOptions);
    timeEl.textContent = `${timeStr} WAT`;
  }

  updateTime();
  setInterval(updateTime, 1000);
}

/**
 * Active navigation link highlighting based on current page path and hash
 */
function initActiveNav() {
  const links = document.querySelectorAll('.nav-link');
  if (links.length === 0) return;

  function updateActive() {
    const path = window.location.pathname;
    const hash = window.location.hash;

    links.forEach(link => {
      link.classList.remove('border-accent');
      link.classList.add('border-transparent');
      
      const href = link.getAttribute('href');
      if (href.includes('#')) {
        const [file, anchor] = href.split('#');
        if (path.endsWith(file) && hash === '#' + anchor) {
          link.classList.add('border-accent');
          link.classList.remove('border-transparent');
        }
      } else {
        if (path.endsWith(href) || (href === 'index.html' && (path.endsWith('/') || path.endsWith('index.html')))) {
          if (!hash) {
            link.classList.add('border-accent');
            link.classList.remove('border-transparent');
          }
        }
      }
    });
  }

  updateActive();
  window.addEventListener('hashchange', updateActive);
}
