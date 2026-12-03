/**
 * SAHIRAH — Shared UI Components Injector
 * Injects Top Bar, Header, Mobile Drawer, Search Overlay, Cart Drawer,
 * Account Modal, Quick-Select Modal, and Footer into every page.
 */
(function ($) {
  const cfg = window.SAH_CONFIG || {};
  const contact = cfg.contact || {};
  const social = cfg.social || {};

  function getActivePage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function navLink(href, label, activePage, isMobile) {
    const isActive = activePage === href || (activePage === "" && href === "index.html");
    const cls = isMobile ? "mobile-drawer__link" : "main-nav__link";
    return `<a href="${href}" class="${cls} ${isActive ? "is-active" : ""}">${label}</a>`;
  }

  function getLogoSvg(variant) {
    const isFooter = variant === "footer";
    const primary = isFooter ? "#E3C98F" : "#5A0A1A";
    const accent = "#C9A25B";
    const sub = isFooter ? "#F3E6D0" : "#C9A25B";
    return `
      <svg class="brand-logo-svg ${isFooter ? "brand-logo-svg--footer" : ""}" viewBox="0 0 220 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="26" stroke="${accent}" stroke-width="1.5"/>
        <circle cx="32" cy="32" r="21" stroke="${accent}" stroke-width="0.75" stroke-dasharray="2 2"/>
        <path d="M25 8 L32 3 L39 8" stroke="${accent}" stroke-width="1.2" fill="none"/>
        <text x="32" y="40" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="26" font-weight="700" fill="${primary}">S</text>
        <text x="70" y="34" font-family="'Cormorant Garamond', Georgia, serif" font-size="26" font-weight="700" letter-spacing="4" fill="${primary}">SAHIRAH</text>
        <line x1="70" y1="41" x2="198" y2="41" stroke="${accent}" stroke-width="0.75"/>
        <text x="70" y="53" font-family="'Poppins', sans-serif" font-size="8.5" font-weight="500" letter-spacing="3.5" fill="${sub}">IMPORTED</text>
      </svg>`;
  }

  function renderSharedUI() {
    const activePage = getActivePage();
    const topBarClosed = sessionStorage.getItem("sahirah_topbar_closed") === "1";

    const botanicalSprite = `
      <svg id="sah-botanical-sprite" style="display:none;" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <symbol id="bot-branch" viewBox="0 0 180 180">
          <path d="M12,168 Q65,115 162,18" stroke="#C9A25B" stroke-width="1.3" fill="none"/>
          <path d="M45,135 Q25,112 42,95 Q58,112 45,135 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.32"/>
          <path d="M72,108 Q98,120 108,100 Q88,90 72,108 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.28"/>
          <path d="M98,82 Q78,58 96,42 Q112,60 98,82 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.35"/>
          <path d="M128,52 Q152,62 160,44 Q142,35 128,52 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.28"/>
          <circle cx="164" cy="16" r="2.5" fill="#E3C98F"/>
        </symbol>
        <symbol id="bot-gypso" viewBox="0 0 140 160">
          <path d="M70,155 Q68,105 42,52 M70,115 Q92,82 108,42 M58,85 Q35,72 24,52" stroke="#C9A25B" stroke-width="1.1" fill="none"/>
          <circle cx="42" cy="50" r="4" fill="#E3C98F" fill-opacity="0.45" stroke="#C9A25B" stroke-width="0.9"/>
          <circle cx="108" cy="40" r="3.5" fill="#E3C98F" fill-opacity="0.45" stroke="#C9A25B" stroke-width="0.9"/>
          <circle cx="24" cy="50" r="3" fill="#E3C98F" fill-opacity="0.45" stroke="#C9A25B" stroke-width="0.9"/>
          <circle cx="72" cy="34" r="3.5" fill="#E3C98F" fill-opacity="0.45" stroke="#C9A25B" stroke-width="0.9"/>
          <circle cx="88" cy="68" r="2.5" fill="#E3C98F" fill-opacity="0.45" stroke="#C9A25B" stroke-width="0.9"/>
        </symbol>
        <symbol id="bot-vine" viewBox="0 0 100 200">
          <path d="M50,195 Q20,145 55,98 T48,10" stroke="#C9A25B" stroke-width="1.2" fill="none"/>
          <path d="M38,155 Q18,145 22,128 Q40,136 38,155 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.3"/>
          <path d="M52,110 Q74,102 72,84 Q54,92 52,110 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.3"/>
          <path d="M44,62 Q24,52 28,36 Q46,44 44,62 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.3"/>
        </symbol>
        <symbol id="bot-divider" viewBox="0 0 320 48">
          <line x1="10" y1="24" x2="118" y2="24" stroke="#C9A25B" stroke-width="1"/>
          <line x1="202" y1="24" x2="310" y2="24" stroke="#C9A25B" stroke-width="1"/>
          <path d="M160,14 L168,24 L160,34 L152,24 Z" stroke="#C9A25B" stroke-width="1.2" fill="#E3C98F" fill-opacity="0.35"/>
          <path d="M148,24 Q134,12 122,18 Q132,30 148,24 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.3"/>
          <path d="M172,24 Q186,12 198,18 Q188,30 172,24 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.3"/>
        </symbol>
        <symbol id="bot-petal" viewBox="0 0 24 24">
          <path d="M12,2 Q20,10 12,22 Q4,10 12,2 Z" stroke="#C9A25B" stroke-width="1" fill="#E3C98F" fill-opacity="0.4"/>
        </symbol>
        <symbol id="bot-corner" viewBox="0 0 48 48">
          <path d="M4,6 L42,6 L42,44" stroke="#C9A25B" stroke-width="1.2" fill="none"/>
          <path d="M42,6 Q28,10 26,20 Q36,18 42,6 Z" stroke="#C9A25B" stroke-width="0.9" fill="#E3C98F" fill-opacity="0.35"/>
        </symbol>
      </svg>
    `;

    // Preloader ONLY on homepage, and only once per browser session
    // (no preloader on checkout / cart / product / other pages)
    const isHome =
      activePage === "index.html" ||
      activePage === "" ||
      activePage === "/";
    const alreadySeen = sessionStorage.getItem("sahirah_preloader_seen") === "1";
    const showPreloader = isHome && !alreadySeen;

    const preloaderHtml = showPreloader
      ? `
      <div class="sah-preloader" id="sah-preloader" aria-hidden="true">
        <div class="sah-preloader__inner">
          <div class="sah-preloader__logo">
            <svg class="sah-preloader__mark" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="32" cy="32" r="28" stroke="#C9A25B" stroke-width="1.5"/>
              <circle cx="32" cy="32" r="22" stroke="#C9A25B" stroke-width="0.75" stroke-dasharray="2 2"/>
              <path d="M25 10 L32 5 L39 10" stroke="#C9A25B" stroke-width="1.2" fill="none"/>
              <text x="32" y="40" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="28" font-weight="700" fill="#5A0A1A">S</text>
            </svg>
          </div>
          <div class="sah-preloader__text-wrap">
            <span class="sah-preloader__text" id="sah-preloader-text" aria-label="SAHIRAH">SAHIRAH</span>
            <span class="sah-preloader__cursor" aria-hidden="true"></span>
          </div>
          <div class="sah-preloader__tagline">Live Your Dream Enough</div>
          <div class="sah-preloader__progress">
            <div class="sah-preloader__progress-bar" id="sah-preloader-bar"></div>
          </div>
        </div>
      </div>`
      : "";

    const extraChromeHtml = `
      <div class="reading-progress" id="reading-progress"></div>
      <div class="sah-cursor" id="sah-cursor" aria-hidden="true"></div>
    `;

    const topBarHtml = topBarClosed
      ? ""
      : `
      <div class="top-bar" id="top-bar">
        <span>BLACK FRIDAY SALE – Up to 50% OFF | Cash on Delivery All Over Bangladesh</span>
        <button type="button" class="top-bar__close" id="top-bar-close" aria-label="Close announcement">&times;</button>
      </div>`;

    const headerHtml = `
      <div class="header-placeholder" id="header-placeholder">
        <header class="site-header" id="site-header">
          <div class="container header-inner">
            <div class="header-left">
              <button type="button" class="hamburger-btn" id="mobile-menu-open" aria-label="Open menu">
                <i class="fa-solid fa-bars"></i>
              </button>
              <a href="index.html" class="brand-logo" aria-label="SAHIRAH Home">
                ${getLogoSvg("header")}
              </a>
            </div>

          <nav class="main-nav" aria-label="Main navigation">
            <ul class="main-nav__list">
              <li>${navLink("index.html", "Home", activePage, false)}</li>
              <li>${navLink("collections.html", "Collections", activePage, false)}</li>
              <li>${navLink("new-arrival.html", "New Arrival", activePage, false)}</li>
              <li>${navLink("about.html", "About Us", activePage, false)}</li>
              <li>${navLink("contact.html", "Contact", activePage, false)}</li>
            </ul>
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="search-open" aria-label="Search products">
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <button type="button" class="icon-btn" id="account-open" aria-label="Account">
              <i class="fa-regular fa-user"></i>
            </button>
            <button type="button" class="icon-btn" id="cart-open" aria-label="Shopping Cart">
              <i class="fa-solid fa-bag-shopping"></i>
              <span class="cart-badge">0</span>
            </button>
          </div>
        </div>
      </header>
      </div>
    `;

    const drawersAndModalsHtml = `
      <div class="backdrop" id="ui-backdrop"></div>

      <!-- Mobile Drawer -->
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile menu">
        <div class="mobile-drawer__head">
          <span class="brand-logo__name" style="color:var(--soft-gold);">SAHIRAH</span>
          <button type="button" class="mobile-drawer__close" id="mobile-menu-close" aria-label="Close menu">&times;</button>
        </div>
        <nav class="mobile-drawer__nav">
          ${navLink("index.html", "Home", activePage, true)}
          ${navLink("collections.html", "Collections", activePage, true)}
          ${navLink("new-arrival.html", "New Arrival", activePage, true)}
          ${navLink("about.html", "About Us", activePage, true)}
          ${navLink("contact.html", "Contact", activePage, true)}
          ${navLink("cart.html", "Shopping Bag", activePage, true)}
        </nav>
      </aside>

      <!-- Search Overlay -->
      <div class="search-overlay" id="search-overlay" role="dialog" aria-label="Search products">
        <div class="search-overlay__bar">
          <i class="fa-solid fa-magnifying-glass" style="color:var(--gold);"></i>
          <input type="text" class="search-overlay__input" id="search-input" placeholder="Search imported dresses, fabrics, colors..." aria-label="Search input">
          <button type="button" class="icon-btn" id="search-close" aria-label="Close search">&times;</button>
        </div>
        <div class="search-results" id="search-results"></div>
      </div>

      <!-- Cart Drawer -->
      <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping bag">
        <div class="cart-drawer__head">
          <h3>Your Bag</h3>
          <button type="button" id="cart-close" aria-label="Close bag" style="color:var(--soft-gold);font-size:1.5rem;width:40px;height:40px;">&times;</button>
        </div>
        <div class="cart-drawer__body" id="cart-drawer-body"></div>
        <div class="cart-drawer__foot">
          <div class="cart-drawer__subtotal">
            <span>Subtotal</span>
            <span id="cart-drawer-subtotal">৳ 0</span>
          </div>
          <div class="cart-drawer__actions">
            <a href="cart.html" class="btn btn-outline-gold btn-sm" style="color:var(--maroon);">View Cart</a>
            <a href="checkout.html" class="btn btn-primary btn-sm">Checkout</a>
          </div>
        </div>
      </aside>

      <!-- Account Modal (Visual Only) -->
      <div class="modal" id="account-modal" role="dialog" aria-label="Account">
        <button type="button" class="modal__close js-modal-close" aria-label="Close modal">&times;</button>
        <div style="text-align:center;margin-bottom:18px;">
          <span class="eyebrow">Member Access</span>
          <h3>Welcome to SAHIRAH</h3>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-top:6px;">Customer accounts &amp; order history are coming soon. You can checkout as a guest anytime with Cash on Delivery.</p>
        </div>
        <div class="form-group">
          <label for="acc-email">Email</label>
          <input type="email" id="acc-email" class="form-control" placeholder="you@example.com" disabled>
        </div>
        <div class="form-group">
          <label for="acc-pass">Password</label>
          <input type="password" id="acc-pass" class="form-control" placeholder="••••••••" disabled>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;" disabled>Coming Soon</button>
      </div>

      <!-- Quick Select Modal (for Add to Cart from cards) -->
      <div class="modal" id="quick-select-modal" role="dialog" aria-label="Select Size and Color">
        <button type="button" class="modal__close js-modal-close" aria-label="Close modal">&times;</button>
        <div id="quick-select-content"></div>
      </div>

      <div class="toast-container" id="toast-container" aria-live="polite"></div>
    `;

    const footerHtml = `
      <footer class="site-footer" style="position:relative;overflow:hidden;">
        <svg class="bot-corner-tl" aria-hidden="true"><use href="#bot-branch"/></svg>
        <svg class="bot-corner-tr" aria-hidden="true"><use href="#bot-branch"/></svg>
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="margin-bottom:14px;">${getLogoSvg("footer")}</div>
              <p style="font-size:0.9rem;max-width:300px;">SAHIRAH — Live Your Dream Enough. Curated imported women's dresses crafted with timeless luxury and delivered across Bangladesh.</p>
              <div class="social-links">
                <a href="${social.facebook || '#'}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="${social.instagram || '#'}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="https://wa.me/${contact.whatsapp || '8801700000000'}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
              </div>
            </div>
            <div>
              <h4 class="footer-heading">Quick Links</h4>
              <ul class="footer-links">
                <li><a href="collections.html">Collections</a></li>
                <li><a href="new-arrival.html">New Arrival</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Customer Care</h4>
              <ul class="footer-links">
                <li><a href="cart.html">Shopping Bag</a></li>
                <li><a href="checkout.html">Cash on Delivery</a></li>
                <li><a href="collections.html?c=party-wear">Party Wear</a></li>
                <li><a href="collections.html?c=bridal-occasion">Bridal &amp; Occasion</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Contact Us</h4>
              <ul class="footer-links" style="font-size:0.9rem;">
                <li><i class="fa-solid fa-phone" style="color:var(--gold);margin-right:8px;"></i> ${contact.phone || '+880 1700-000000'}</li>
                <li><i class="fa-solid fa-envelope" style="color:var(--gold);margin-right:8px;"></i> ${contact.email || 'hello@sahirah.com'}</li>
                <li><i class="fa-solid fa-location-dot" style="color:var(--gold);margin-right:8px;"></i> ${contact.address || 'Banani, Dhaka, Bangladesh'}</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} SAHIRAH. All rights reserved. | Cash on Delivery All Over Bangladesh</p>
          </div>
        </div>
      </footer>

      <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">
        <i class="fa-solid fa-arrow-up"></i>
      </button>
      <a href="https://wa.me/${contact.whatsapp || '8801700000000'}" target="_blank" rel="noopener" class="floating-whatsapp" aria-label="Chat on WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
    `;

    $("#shared-header").html(botanicalSprite + preloaderHtml + extraChromeHtml + topBarHtml + headerHtml);
    $("#shared-footer").html(footerHtml + drawersAndModalsHtml);
  }

  // Global UI helpers
  window.SAH_UI = {
    showToast: function (msg, isError) {
      const $toast = $(`<div class="toast ${isError ? "toast--error" : ""}">${msg}</div>`);
      $("#toast-container").append($toast);
      setTimeout(() => $toast.fadeOut(300, () => $toast.remove()), 2800);
    },
    closeAllOverlays: function () {
      $("#ui-backdrop, #mobile-drawer, #cart-drawer, #search-overlay, .modal").removeClass("is-open");
      $("body").removeClass("no-scroll");
    }
  };

  $(document).ready(function () {
    renderSharedUI();
    if (window.SAH_CART) window.SAH_CART.updateUI();

    // Top bar close
    $(document).on("click", "#top-bar-close", function () {
      $("#top-bar").slideUp(200);
      sessionStorage.setItem("sahirah_topbar_closed", "1");
    });

    // Sticky header shadow & back-to-top
    $(window).on("scroll", function () {
      const y = $(this).scrollTop();
      $("#site-header").toggleClass("is-scrolled", y > 20);
      $("#back-to-top").toggleClass("is-visible", y > 400);
    });

    $(document).on("click", "#back-to-top", function () {
      $("html, body").animate({ scrollTop: 0 }, 450);
    });

    // Mobile drawer
    $(document).on("click", "#mobile-menu-open", function () {
      window.SAH_UI.closeAllOverlays();
      $("#ui-backdrop, #mobile-drawer").addClass("is-open");
      $("body").addClass("no-scroll");
    });
    $(document).on("click", "#mobile-menu-close", window.SAH_UI.closeAllOverlays);

    // Cart drawer
    $(document).on("click", "#cart-open", function () {
      window.SAH_UI.closeAllOverlays();
      $("#ui-backdrop, #cart-drawer").addClass("is-open");
      $("body").addClass("no-scroll");
    });
    $(document).on("click", "#cart-close", window.SAH_UI.closeAllOverlays);

    // Cart drawer qty & remove
    $(document).on("click", ".js-drawer-qty", function () {
      window.SAH_CART.updateQty($(this).data("idx"), $(this).data("delta"));
    });
    $(document).on("click", ".js-drawer-remove", function () {
      window.SAH_CART.remove($(this).data("idx"));
    });

    // Search overlay
    $(document).on("click", "#search-open", function () {
      window.SAH_UI.closeAllOverlays();
      $("#ui-backdrop, #search-overlay").addClass("is-open");
      setTimeout(() => $("#search-input").focus(), 150);
    });
    $(document).on("click", "#search-close", window.SAH_UI.closeAllOverlays);

    $(document).on("input", "#search-input", function () {
      const q = $(this).val().trim().toLowerCase();
      const $res = $("#search-results");
      if (!q) {
        $res.empty();
        return;
      }
      const matches = (window.SAH_PRODUCTS || []).filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q)
      );
      if (!matches.length) {
        $res.html('<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No dresses found matching your search.</p>');
        return;
      }
      let html = "";
      matches.forEach((p) => {
        html += `
          <a href="product.html?slug=${p.slug}" class="search-result-item">
            <img src="${p.images.front}" alt="${p.name}">
            <div>
              <div style="font-family:var(--font-heading);font-weight:600;color:var(--maroon);">${p.name}</div>
              <div style="font-size:0.85rem;color:var(--gold);font-weight:600;">${window.SAH_CART.formatPrice(p.price)}</div>
            </div>
          </a>`;
      });
      $res.html(html);
    });

    // Account modal
    $(document).on("click", "#account-open", function () {
      window.SAH_UI.closeAllOverlays();
      $("#ui-backdrop, #account-modal").addClass("is-open");
    });

    $(document).on("click", "#ui-backdrop, .js-modal-close", window.SAH_UI.closeAllOverlays);
  });
})(jQuery);
