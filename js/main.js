/* =============================================================================
   MUHAMMAD RABIU - PORTFOLIO JAVASCRIPT
   Author       : Muhammad Rabiu (Mataxuh)
   Description  : Main script for portfolio interactivity
   Last Updated : 2026
   ============================================================================= */


/* =============================================================================
   0. THEME TOGGLE — Light / Dark
      Light is the default. The choice is remembered in the browser.
      The theme colours live in css/theme-light.css and css/theme-dark.css.
   ============================================================================= */

function getSavedTheme() {
  try { return localStorage.getItem('theme'); } catch (e) { return null; }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  // Lets other scripts (like the hero particles) update their colours
  document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
}

// Which theme a first-time visitor sees:
//   'system' = match the visitor's device setting (light if it cannot be read)
//   'dark' or 'light' = always start with that theme
// Once a visitor uses the toggle, their choice is remembered and wins.
const DEFAULT_THEME = 'system';

function startingTheme() {
  const saved = getSavedTheme();
  if (saved === 'dark' || saved === 'light') return saved;
  if (DEFAULT_THEME === 'dark' || DEFAULT_THEME === 'light') return DEFAULT_THEME;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

applyTheme(startingTheme());

const themeList = document.querySelector('.nav-links');

if (themeList) {
  const themeItem = document.createElement('li');
  themeItem.className = 'theme-toggle-item';

  const themeBtn = document.createElement('button');
  themeBtn.id   = 'theme-toggle';
  themeBtn.type = 'button';
  themeItem.appendChild(themeBtn);
  themeList.appendChild(themeItem);

  const updateThemeButton = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = isDark
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
    const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  };

  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
    updateThemeButton();
  });

  updateThemeButton();
}


/* =============================================================================
   0b. SPLASH SCREEN (homepage only, about 1 second)
       - Shows when the page is refreshed, or when someone arrives from outside
         the site (typed address, a link, a search result)
       - Does not show when moving around inside the site (for example, clicking
         Home from another page) or when using the browser's back button
       - Skipped for visitors who asked their device to reduce motion
       - CSS hides it automatically after ~2 seconds even if this script fails
       To remove it completely: delete this whole section and the
       "SPLASH SCREEN" block in css/theme-common.css.
   ============================================================================= */

(function showSplash() {
  if (!document.querySelector('.hero')) return;                                   // homepage only
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;       // respect reduce-motion

  // How did the visitor get here?
  const navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  const navType  = navEntry ? navEntry.type : 'navigate';   // 'navigate', 'reload' or 'back_forward'
  let cameFromInsideSite = false;
  try {
    cameFromInsideSite = !!document.referrer && new URL(document.referrer).origin === window.location.origin;
  } catch (e) { /* unknown referrer: treat as outside */ }

  if (navType === 'back_forward') return;                           // browser back or forward button
  if (navType !== 'reload' && cameFromInsideSite) return;           // clicked a link within the site

  const splash = document.createElement('div');
  splash.id = 'splash';
  splash.setAttribute('aria-hidden', 'true');
  splash.innerHTML = '<svg class="splash-logo" viewBox="0 0 120 120" aria-hidden="true"><path class="splash-star" pathLength="1" d="M110.0,60.0 L95.4,74.7 L95.4,95.4 L74.7,95.4 L60.0,110.0 L45.3,95.4 L24.6,95.4 L24.6,74.7 L10.0,60.0 L24.6,45.3 L24.6,24.6 L45.3,24.6 L60.0,10.0 L74.7,24.6 L95.4,24.6 L95.4,45.3 Z"/><path class="splash-star2" pathLength="1" d="M88.3,71.7 L73.5,73.5 L71.7,88.3 L60.0,79.2 L48.3,88.3 L46.5,73.5 L31.7,71.7 L40.9,60.0 L31.7,48.3 L46.5,46.5 L48.3,31.7 L60.0,40.9 L71.7,31.7 L73.5,46.5 L88.3,48.3 L79.2,60.0 Z"/><path class="splash-md" d="M43.5,68.5 L43.5,51.5 L52.0,62.0 L60.5,51.5 L60.5,68.5 M64.5,51.5 L68.0,51.5 A8.5,8.5 0 0 1 68.0,68.5 L64.5,68.5 Z"/></svg><div class="splash-bar"></div>';
  document.documentElement.appendChild(splash);
  window.splashActive = true;   // other scripts (the typing animation) wait for "splashdone"

  // start the loading bar on the next frame so its first state is painted
  requestAnimationFrame(() => requestAnimationFrame(() => splash.classList.add('run')));

  const shownAt  = performance.now();
  const MIN_TIME = 400;   // shortest time the splash stays on screen (milliseconds)

  const hideSplash = () => {
    const wait = Math.max(0, MIN_TIME - (performance.now() - shownAt));
    setTimeout(() => {
      splash.classList.add('done');                  // bar fills to 100%
      setTimeout(() => {
        splash.classList.add('hide');                // fade out
        setTimeout(() => {
          splash.remove();
          window.splashActive = false;
          document.dispatchEvent(new Event('splashdone'));
        }, 350);
      }, 220);
    }, wait);
  };

  hideSplash();   // the page is already parsed here, no need to wait for every file
})();


/* =============================================================================
   1. MOBILE NAVIGATION — Hamburger Menu Toggle
   ============================================================================= */

const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open') ? 'true' : 'false');
  });
}

// Close the mobile menu when any nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  });
});

// "Skip to main content" link for keyboard and screen-reader users
const mainArea = document.querySelector('.page-wrapper');
if (mainArea) {
  mainArea.id = mainArea.id || 'main-content';
  mainArea.setAttribute('tabindex', '-1');
  const skipLink = document.createElement('a');
  skipLink.href = '#' + mainArea.id;
  skipLink.className = 'skip-link';
  skipLink.textContent = 'Skip to main content';
  document.body.prepend(skipLink);
}


/* =============================================================================
   2. ACTIVE NAV LINK HIGHLIGHT
      Automatically highlights the nav link for the current page
   ============================================================================= */

const currentPage = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(link => {
  const linkPage = link.getAttribute('href').split('/').pop();
  if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
    link.classList.add('active');
  }
});


/* =============================================================================
   2b. NAV SHADOW ON SCROLL
       Adds a soft shadow under the header once the page has been scrolled
       (the shadow itself is styled in css/theme-common.css)
   ============================================================================= */

const topNav = document.querySelector('nav');

if (topNav) {
  const updateNavShadow = () => topNav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', updateNavShadow, { passive: true });
  updateNavShadow();
}


/* =============================================================================
   2c. NO TILT ON TOUCH SCREENS
       The 3D card tilt follows a mouse. On a phone a tap would only make the
       card twitch once, so the tilt is switched off on devices without hover.
   ============================================================================= */

window.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach(el => {
    if (el.vanillaTilt) el.vanillaTilt.destroy();
  });
});


/* =============================================================================
   3. SCROLL PROGRESS BAR
      Thin blue line at the top of the page showing scroll progress
   ============================================================================= */

const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
progressBar.style.cssText = `
  position: fixed;
  top: 0; left: 0;
  height: 3px;
  width: 0%;
  background: linear-gradient(90deg, var(--accent), var(--accent-lt));
  z-index: 9999;
  transition: width 0.1s linear;
  border-radius: 0 2px 2px 0;
  pointer-events: none;
`;
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop    = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress     = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
});


/* =============================================================================
   4. BACK TO TOP BUTTON
      Appears after scrolling 400px, smoothly scrolls back to the top
   ============================================================================= */

const backTop = document.createElement('button');
backTop.id    = 'back-to-top';
backTop.setAttribute('aria-label', 'Back to top');
backTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
backTop.style.cssText = `
  position: fixed;
  bottom: 32px; right: 32px;
  width: 44px; height: 44px;
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.3s, transform 0.3s, background 0.2s;
  z-index: 998;
  box-shadow: 0 4px 16px rgba(var(--accent-rgb, 37, 99, 235), 0.4);
`;
document.body.appendChild(backTop);

// Show or hide based on scroll position
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backTop.style.opacity = '1';
    backTop.style.transform = 'translateY(0)';
  } else {
    backTop.style.opacity = '0';
    backTop.style.transform = 'translateY(16px)';
  }
});

// Scroll to top on click
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Hover effect
backTop.addEventListener('mouseenter', () => { backTop.style.background = 'var(--accent-hover, var(--accent-lt))'; });
backTop.addEventListener('mouseleave', () => { backTop.style.background = 'var(--accent)'; });


/* =============================================================================
   5. PAGE FADE IN
      Smooth opacity transition when the page loads
   ============================================================================= */

// The page now shows as soon as it is ready (no fade), which makes navigation feel faster.

// Fetch a page early when the visitor points at or presses its link (supported browsers only)
if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
  const rules = document.createElement('script');
  rules.type = 'speculationrules';
  rules.textContent = JSON.stringify({ prefetch: [{ where: { href_matches: '/*' }, eagerness: 'moderate' }] });
  document.head.appendChild(rules);
}


/* =============================================================================
   6. SCROLL REVEAL ANIMATION
      Cards fade in and slide up as they enter the viewport
   ============================================================================= */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity  = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target); // Only animate once
    }
  });
}, { threshold: 0, rootMargin: '0px 0px 160px 0px' });   // start a little before the card is on screen

// Apply to all these card types
const revealTargets = '.project-card, .skill-card, .highlight-card, .timeline-item, .contact-card';
document.querySelectorAll(revealTargets).forEach(el => {
  // Cards already visible when the page opens are left alone: no delay at all
  if (el.getBoundingClientRect().top < window.innerHeight) return;
  el.style.opacity   = '0';
  el.style.transform = 'translateY(14px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  revealObserver.observe(el);
});


/* =============================================================================
   7. COPY EMAIL BUTTON
      Copies email to clipboard and shows "Copied!" confirmation
      Note: clicking the email card itself opens Gmail/Outlook via mailto
   ============================================================================= */

document.querySelectorAll('.copy-email-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Stop the click from also triggering the parent card's mailto link
    e.preventDefault();
    e.stopPropagation();

    navigator.clipboard.writeText('muhammadrabiumtz@gmail.com').then(() => {
      const original = btn.innerHTML;
      btn.innerHTML  = '<i class="fa-solid fa-check"></i> Copied!';
      btn.style.color        = '#10b981';
      btn.style.borderColor  = '#10b981';
      setTimeout(() => {
        btn.innerHTML        = original;
        btn.style.color      = '';
        btn.style.borderColor = '';
      }, 2500);
    }).catch(() => {
      // Fallback if clipboard API not available
      btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Failed';
      setTimeout(() => { btn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy'; }, 2000);
    });
  });
});


/* =============================================================================
   8. SUCCESS MESSAGE — Formspree Form Submission
      Shows a confirmation in place of the form after a message is sent
   ============================================================================= */

function showSentToast() {
  // Replaces the form with a confirmation that stays until the visitor closes it
  const form = document.querySelector('form[action^="https://formspree.io/"]');
  if (!form) return;

  const panel = document.createElement('div');
  panel.setAttribute('role', 'status');
  panel.setAttribute('tabindex', '-1');
  panel.style.cssText = 'text-align:center;padding:40px 12px;';
  panel.innerHTML =
    '<i class="fa-solid fa-circle-check" style="font-size:48px;color:var(--success);"></i>' +
    '<h4 style="font-size:20px;margin:18px 0 8px;">Message sent</h4>' +
    '<p style="color:var(--text-soft);margin-bottom:24px;">Thank you for reaching out. I will reply to the email address you gave.</p>' +
    '<button type="button" class="btn btn-outline">Send another message</button>';

  panel.querySelector('button').addEventListener('click', () => {
    panel.remove();
    form.style.display = '';
  });

  form.style.display = 'none';
  form.after(panel);
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'center', behavior: 'smooth' });
}

if (window.location.search.includes('sent=true')) {
  showSentToast();
  // Clean the URL so the toast doesn't show on refresh
  window.history.replaceState({}, document.title, window.location.pathname);
}

// Send the form in the background so the visitor stays on this page
// instead of seeing Formspree's own "Thanks" screen
const contactForm = document.querySelector('form[action^="https://formspree.io/"]');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button   = contactForm.querySelector('.form-submit');
    const original = button.innerHTML;
    button.disabled    = true;
    button.textContent = 'Sending...';

    // Put the sender's name (and subject, if given) in the email subject line
    const data    = new FormData(contactForm);
    const sender  = (data.get('name') || '').toString().trim();
    const topic   = (data.get('subject') || '').toString().trim();
    if (sender) data.set('_subject', 'Portfolio enquiry from ' + sender + (topic ? ': ' + topic : ''));

    try {
      const response = await fetch(contactForm.action, {
        method : 'POST',
        body   : data,
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) throw new Error('Not sent');
      contactForm.reset();
      showSentToast();
    } catch (err) {
      alert('Sorry, your message could not be sent. Please try again, or email muhammadrabiumtz@gmail.com.');
    }

    button.disabled  = false;
    button.innerHTML = original;
  });
}

/* =============================================================================
   9. PRELOAD LAZY IMAGES
      Screenshots are lazy-loaded so the page opens fast. A moment after the
      page has finished loading, the remaining ones are fetched in the
      background, so they are already there when the visitor scrolls down.
   ============================================================================= */

window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      img.loading = 'eager';
    });
  }, 300);
});