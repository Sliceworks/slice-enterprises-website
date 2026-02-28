/**
 * Slice Enterprises → Slice Incorporated redirect popup & nav link
 * Drop this script into any page: <script src="site-redirect.js" defer></script>
 */
(function () {
  const NEW_SITE = 'https://sliceincorporated.site';

  /* ───── 1. Inject CSS ───── */
  const style = document.createElement('style');
  style.textContent = `
    /* ── Redirect Popup Overlay ── */
    .sr-overlay {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: rgba(0,0,0,.65);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity .35s ease;
      pointer-events: none;
    }
    .sr-overlay.sr-visible {
      opacity: 1;
      pointer-events: auto;
    }

    .sr-card {
      width: min(440px, 90vw);
      background: linear-gradient(180deg, #1a1c22, #14161c);
      border: 1px solid rgba(255,255,255,.10);
      border-radius: 26px;
      padding: 44px 36px 36px;
      text-align: center;
      box-shadow: 0 40px 120px rgba(0,0,0,.7);
      transform: translateY(24px) scale(.97);
      transition: transform .4s cubic-bezier(.22,.9,.36,1), opacity .35s ease;
      opacity: 0;
      position: relative;
    }
    .sr-overlay.sr-visible .sr-card {
      transform: translateY(0) scale(1);
      opacity: 1;
    }

    .sr-badge {
      display: inline-block;
      font-size: 11px;
      letter-spacing: .22em;
      text-transform: uppercase;
      color: rgba(255,255,255,.50);
      margin-bottom: 18px;
    }

    .sr-title {
      margin: 0 0 10px;
      font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: .01em;
      line-height: 1.15;
      color: rgba(255,255,255,.94);
    }

    .sr-desc {
      margin: 0 0 30px;
      font-size: 15px;
      line-height: 1.55;
      color: rgba(255,255,255,.58);
    }

    .sr-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 14px 28px;
      border: 1px solid rgba(210,181,121,.50);
      border-radius: 12px;
      background: linear-gradient(180deg, rgba(209,181,121,.28), rgba(183,155,90,.16));
      color: rgba(255,255,255,.94);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: .16em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      transition: filter .2s ease, transform .2s ease, box-shadow .2s ease;
      box-shadow: 0 12px 36px rgba(0,0,0,.35);
    }
    .sr-btn-primary:hover {
      filter: brightness(1.12);
      transform: translateY(-2px);
      box-shadow: 0 16px 44px rgba(0,0,0,.45);
    }

    .sr-btn-dismiss {
      display: block;
      margin: 16px auto 0;
      background: none;
      border: none;
      color: rgba(255,255,255,.38);
      font-size: 13px;
      letter-spacing: .06em;
      cursor: pointer;
      padding: 8px 16px;
      transition: color .2s ease;
      font-family: inherit;
    }
    .sr-btn-dismiss:hover {
      color: rgba(255,255,255,.65);
    }

    .sr-close {
      position: absolute;
      top: 16px;
      right: 18px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,.08);
      background: rgba(255,255,255,.04);
      color: rgba(255,255,255,.45);
      font-size: 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background .2s ease, color .2s ease;
    }
    .sr-close:hover {
      background: rgba(255,255,255,.10);
      color: rgba(255,255,255,.75);
    }

    /* ── Nav "NEW SITE" pill ── */
    .sr-nav-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 16px;
      border-radius: 10px;
      border: 1px solid rgba(210,181,121,.45);
      background: linear-gradient(180deg, rgba(209,181,121,.22), rgba(183,155,90,.14));
      color: rgba(255,255,255,.92) !important;
      text-decoration: none !important;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      backdrop-filter: blur(10px);
      transition: filter .2s ease, transform .15s ease;
      white-space: nowrap;
      animation: sr-glow 3s ease-in-out infinite;
    }
    .sr-nav-link:hover {
      filter: brightness(1.1);
      transform: translateY(-1px);
    }

    /* Type-A pages (about, contact) use different nav styling */
    .nav-links .sr-nav-link {
      padding: 10px 20px;
      border-radius: 4px;
      font-size: 0.75rem;
      letter-spacing: 1px;
      font-weight: 700;
      box-shadow: inset 0 1px 1px rgba(255,255,255,.4), inset 0 0 10px rgba(255,255,255,.1);
    }

    @keyframes sr-glow {
      0%, 100% { box-shadow: 0 0 0 rgba(183,155,90,0); }
      50% { box-shadow: 0 0 18px rgba(183,155,90,.18); }
    }

    /* Mobile tweaks */
    @media (max-width: 520px) {
      .sr-card {
        padding: 32px 24px 28px;
      }
      .sr-title {
        font-size: 22px;
      }
      .sr-nav-link {
        padding: 8px 12px;
        font-size: 11px;
        letter-spacing: .10em;
      }
    }
  `;
  document.head.appendChild(style);

  /* ───── 2. Inject nav link ───── */
  function injectNavLink() {
    var link = document.createElement('a');
    link.href = NEW_SITE;
    link.target = '_blank';
    link.rel = 'noopener';
    link.className = 'sr-nav-link';
    link.innerHTML = 'NEW SITE <span style="font-size:11px;">↗</span>';

    // Type B pages: <div class="nav">
    var navDiv = document.querySelector('header .nav, div.nav');
    if (navDiv) {
      // Insert before the DIRECT LINE / gold pill
      var gold = navDiv.querySelector('.pill.gold');
      if (gold) {
        navDiv.insertBefore(link, gold);
      } else {
        navDiv.appendChild(link);
      }
      return;
    }

    // Type A pages: <div class="nav-links">
    var navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      var directLine = navLinks.querySelector('.btn-direct-line');
      if (directLine) {
        navLinks.insertBefore(link, directLine);
      } else {
        navLinks.appendChild(link);
      }
    }
  }

  injectNavLink();

  /* ───── 3. Popup modal (once per session) ───── */
  if (sessionStorage.getItem('sr-dismissed')) return;

  var overlay = document.createElement('div');
  overlay.className = 'sr-overlay';
  overlay.innerHTML =
    '<div class="sr-card">' +
      '<button class="sr-close" aria-label="Close">&times;</button>' +
      '<div class="sr-badge">✦ &nbsp;W E &nbsp; M O V E D</div>' +
      '<h2 class="sr-title">We Have a New Home.</h2>' +
      '<p class="sr-desc">Slice has a brand-new website with a fresh look, updated services, and everything you need in one place.</p>' +
      '<a class="sr-btn-primary" href="' + NEW_SITE + '" target="_blank" rel="noopener">VISIT NEW SITE <span>↗</span></a>' +
      '<button class="sr-btn-dismiss">Continue to old site</button>' +
    '</div>';

  document.body.appendChild(overlay);

  // Show with slight delay for smooth entrance
  setTimeout(function () {
    overlay.classList.add('sr-visible');
  }, 400);

  function dismiss() {
    sessionStorage.setItem('sr-dismissed', '1');
    overlay.classList.remove('sr-visible');
    setTimeout(function () {
      overlay.remove();
    }, 400);
  }

  overlay.querySelector('.sr-close').addEventListener('click', dismiss);
  overlay.querySelector('.sr-btn-dismiss').addEventListener('click', dismiss);

  // Click outside the card to dismiss
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) dismiss();
  });

  // Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('sr-visible')) dismiss();
  });
})();
