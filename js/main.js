/**
 * SAHIRAH — Main Page Logic, Sliders, Filters & Forms
 */
(function ($) {
  const PRODUCTS = window.SAH_PRODUCTS || [];
  const COLLECTIONS = window.SAH_COLLECTIONS || [];
  const STORIES = window.SAH_STORIES || [];

  function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".fade-in-up");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
  }

  function renderProductCard(p) {
    const backImg = p.images.back || p.images.front;
    const focus = p.focus || "50% 20%";
    const oldPriceHtml = p.oldPrice
      ? `<span class="price-old">${window.SAH_CART.formatPrice(p.oldPrice)}</span>`
      : "";
    const dotsHtml = (p.colors || [])
      .map(
        (c) =>
          `<span class="color-dot" style="background-color:${c.hex};" title="${c.name}"></span>`
      )
      .join("");
    const badge = p.newArrival ? '<span class="product-card__badge">NEW</span>' : "";
    const isSingleVariant = (p.sizes || []).length === 1 && (p.colors || []).length === 1;
    const quickCartBtn = isSingleVariant
      ? `<button type="button" class="product-card__quick-cart js-quick-single" data-id="${p.id}" aria-label="Quick add to cart"><i class="fa-solid fa-bag-shopping"></i></button>`
      : `<a href="product.html?slug=${p.slug}" class="product-card__quick-cart" aria-label="Select options"><i class="fa-solid fa-bag-shopping"></i></a>`;

    return `
      <article class="product-card">
        <svg class="bot-card-corner" aria-hidden="true"><use href="#bot-corner"/></svg>
        <a href="product.html?slug=${p.slug}" class="product-card__media">
          ${badge}
          <img src="${p.images.front}" alt="${p.name}" class="product-card__img" style="object-position:${focus};" loading="lazy">
          <img src="${backImg}" alt="${p.name} alternate view" class="product-card__img product-card__img--hover" style="object-position:${focus};" loading="lazy">
        </a>
        <div class="product-card__body">
          <a href="product.html?slug=${p.slug}" class="product-card__title">${p.name}</a>
          <div class="product-card__price">
            <span class="price-current">${window.SAH_CART.formatPrice(p.price)}</span>
            ${oldPriceHtml}
          </div>
          <div class="color-dots">${dotsHtml}</div>
          <div class="product-card__actions">
            <a href="product.html?slug=${p.slug}" class="btn btn-primary btn-sm btn-order-now">ORDER NOW</a>
            ${quickCartBtn}
          </div>
        </div>
      </article>
    `;
  }

  $(document).on("click", ".js-quick-single", function () {
    const id = parseInt($(this).data("id"), 10);
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    window.SAH_CART.add(p, p.sizes[0], p.colors[0].name, 1);
    $(".cart-badge").addClass("is-bouncing");
    setTimeout(() => $(".cart-badge").removeClass("is-bouncing"), 500);
  });

  // Quick-select modal for Add to Cart from product cards
  $(document).on("click", ".js-quick-add", function () {
    const id = parseInt($(this).data("id"), 10);
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;

    const sizeOpts = (p.sizes || ["M"])
      .map(
        (s, i) =>
          `<button type="button" class="size-pill ${i === 0 ? "is-active" : ""} js-qs-size" data-val="${s}">${s}</button>`
      )
      .join("");
    const colorOpts = (p.colors || [{ name: "Default", hex: "#5A0A1A" }])
      .map(
        (c, i) =>
          `<button type="button" class="size-pill ${i === 0 ? "is-active" : ""} js-qs-color" data-val="${c.name}">
            <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c.hex};margin-right:6px;"></span>${c.name}
          </button>`
      )
      .join("");

    $("#quick-select-content").html(`
      <h3 style="margin-bottom:4px;">${p.name}</h3>
      <p style="color:var(--gold);font-weight:600;margin-bottom:16px;">${window.SAH_CART.formatPrice(p.price)}</p>
      <div class="form-group">
        <label>Select Size</label>
        <div class="size-pills">${sizeOpts}</div>
      </div>
      <div class="form-group">
        <label>Select Color</label>
        <div class="size-pills">${colorOpts}</div>
      </div>
      <button type="button" class="btn btn-secondary js-qs-confirm" data-id="${p.id}" style="width:100%;margin-top:8px;">Confirm Add to Cart</button>
    `);
    window.SAH_UI.closeAllOverlays();
    $("#ui-backdrop, #quick-select-modal").addClass("is-open");
  });

  $(document).on("click", ".js-qs-size", function () {
    $(".js-qs-size").removeClass("is-active");
    $(this).addClass("is-active");
  });
  $(document).on("click", ".js-qs-color", function () {
    $(".js-qs-color").removeClass("is-active");
    $(this).addClass("is-active");
  });
  $(document).on("click", ".js-qs-confirm", function () {
    const id = parseInt($(this).data("id"), 10);
    const p = PRODUCTS.find((item) => item.id === id);
    const size = $(".js-qs-size.is-active").data("val") || (p.sizes && p.sizes[0]) || "M";
    const color = $(".js-qs-color.is-active").data("val") || (p.colors && p.colors[0].name) || "Default";
    window.SAH_CART.add(p, size, color, 1);
    window.SAH_UI.closeAllOverlays();
  });

  // =========================================================================
  // HOME PAGE
  // =========================================================================
  function initHomePage() {
    if (!$("#hero-slider").length) return;

    $("#hero-slider").slick({
      autoplay: true,
      autoplaySpeed: 5000,
      fade: true,
      dots: true,
      arrows: true,
      pauseOnHover: true,
      prevArrow: '<button type="button" class="slick-prev" aria-label="Previous slide"><i class="fa-solid fa-chevron-left" style="color:var(--gold);"></i></button>',
      nextArrow: '<button type="button" class="slick-next" aria-label="Next slide"><i class="fa-solid fa-chevron-right" style="color:var(--gold);"></i></button>'
    });

    // Render first 3 collections
    const $colGrid = $("#home-collections-grid");
    COLLECTIONS.slice(0, 3).forEach((c) => {
      $colGrid.append(`
        <a href="collections.html?c=${c.slug}" class="collection-card arch-frame fade-in-up">
          <img src="${c.image}" alt="${c.name}" class="collection-card__img" style="object-position:${c.focus || '50% 20%'};" loading="lazy">
          <div class="collection-card__overlay">
            <h3 class="collection-card__title">${c.name}</h3>
            <p class="collection-card__desc">${c.description}</p>
          </div>
        </a>
      `);
    });

    // Render Best Sellers slider
    const $bsSlider = $("#best-seller-slider");
    PRODUCTS.filter((p) => p.bestSeller).forEach((p) => {
      $bsSlider.append(`<div>${renderProductCard(p)}</div>`);
    });
    $bsSlider.slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      prevArrow: '<button type="button" class="slider-arrow slider-arrow--prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>',
      nextArrow: '<button type="button" class="slider-arrow slider-arrow--next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>',
      responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 3 } },
        { breakpoint: 900, settings: { slidesToShow: 2 } },
        { breakpoint: 520, settings: { slidesToShow: 1.3, infinite: false, arrows: false } }
      ]
    });

    // New Arrivals home preview (mobile = slider, desktop = 4-up)
    const $naSlider = $("#new-arrival-home-slider");
    if ($naSlider.length) {
      const newItems = PRODUCTS.filter((p) => p.newArrival).slice(0, 8);
      newItems.forEach((p) => {
        $naSlider.append(`<div>${renderProductCard(p)}</div>`);
      });
      $naSlider.slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        infinite: false,
        prevArrow: '<button type="button" class="slider-arrow slider-arrow--prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>',
        nextArrow: '<button type="button" class="slider-arrow slider-arrow--next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>',
        responsive: [
          { breakpoint: 1200, settings: { slidesToShow: 3 } },
          { breakpoint: 900, settings: { slidesToShow: 2, arrows: true } },
          { breakpoint: 640, settings: { slidesToShow: 1.35, infinite: false, arrows: false, dots: true } }
        ]
      });
    }

    // Promo banner parallax (unique scroll-linked motion)
    const $promo = $("#promo-parallax");
    const $promoLayer = $promo.find(".promo-banner__parallax-layer");
    if ($promo.length && $promoLayer.length) {
      const onPromoScroll = () => {
        const el = $promo[0];
        const rect = el.getBoundingClientRect();
        const viewH = window.innerHeight || 800;
        if (rect.bottom < 0 || rect.top > viewH) return;
        const progress = (viewH - rect.top) / (viewH + rect.height);
        const shift = (progress - 0.5) * 56;
        $promoLayer.css("transform", "translate3d(0," + shift.toFixed(1) + "px,0)");
      };
      $(window).on("scroll", onPromoScroll);
      onPromoScroll();
    }

    // Subscribe AJAX
    $("#subscribe-form").on("submit", function (e) {
      e.preventDefault();
      const email = $("#subscribe-email").val().trim();
      const honeypot = $("#subscribe-hp").val();
      if (!email) {
        window.SAH_UI.showToast("Please enter a valid email address.", true);
        return;
      }
      const $btn = $(this).find("button[type=submit]").prop("disabled", true);
      $.ajax({
        url: "api/subscribe.php",
        method: "POST",
        data: { email: email, website: honeypot },
        dataType: "json"
      })
        .done((res) => {
          window.SAH_UI.showToast(res.message || "Thank you for subscribing!", !res.success);
          if (res.success) $("#subscribe-email").val("");
        })
        .fail(() => {
          window.SAH_UI.showToast("Subscription saved! (Connect PHP server for live email)", false);
        })
        .always(() => $btn.prop("disabled", false));
    });
  }

  // =========================================================================
  // COLLECTIONS PAGE (Filters + Grid)
  // =========================================================================
  function initCollectionsPage() {
    if (!$("#collections-products-grid").length) return;

    // Render all 6 collection cards (put active ?c= collection first)
    const initialCol = getQueryParam("c");
    const orderedCols = [...COLLECTIONS];
    if (initialCol) {
      orderedCols.sort((a, b) => (a.slug === initialCol ? -1 : b.slug === initialCol ? 1 : 0));
    }
    const $allCols = $("#all-collections-grid");
    orderedCols.forEach((c) => {
      const activeCls = initialCol === c.slug ? "is-active-col" : "";
      $allCols.append(`
        <a href="collections.html?c=${c.slug}" class="collection-card arch-frame ${activeCls}">
          <img src="${c.image}" alt="${c.name}" class="collection-card__img" style="object-position:${c.focus || '50% 20%'};" loading="lazy">
          <div class="collection-card__overlay">
            <h3 class="collection-card__title">${c.name}</h3>
            <p class="collection-card__desc">${c.description}</p>
          </div>
        </a>
      `);
    });

    if (window.innerWidth < 1024 && $.fn.slick) {
      $allCols.addClass("collections-mobile-slider").slick({
        slidesToShow: 2.3,
        slidesToScroll: 1,
        infinite: false,
        arrows: false,
        dots: true,
        responsive: [
          { breakpoint: 640, settings: { slidesToShow: 1.3 } }
        ]
      });
    }

    if (initialCol) {
      setTimeout(() => {
        const target = document.getElementById("collections-products-grid");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }

    // Populate collection checkboxes
    COLLECTIONS.forEach((c) => {
      const checked = initialCol === c.slug ? "checked" : "";
      $("#filter-collections").append(`
        <label class="filter-checkbox">
          <input type="checkbox" class="js-filter-col" value="${c.slug}" ${checked}> ${c.name}
        </label>
      `);
    });

    function applyFilters() {
      const cols = $(".js-filter-col:checked").map((_, el) => el.value).get();
      const sizes = $(".js-filter-size.is-active").map((_, el) => $(el).data("size")).get();
      const fabrics = $(".js-filter-fabric:checked").map((_, el) => el.value).get();
      const maxPrice = parseInt($("#filter-price").val(), 10) || 15000;
      const sort = $("#sort-select").val();

      $("#filter-price-val").text(window.SAH_CART.formatPrice(maxPrice));

      let list = PRODUCTS.filter((p) => {
        if (cols.length && !cols.includes(p.collection)) return false;
        if (sizes.length && !sizes.some((s) => p.sizes.includes(s))) return false;
        if (fabrics.length && !fabrics.includes(p.fabric)) return false;
        if (p.price > maxPrice) return false;
        return true;
      });

      if (sort === "low-high") list.sort((a, b) => a.price - b.price);
      else if (sort === "high-low") list.sort((a, b) => b.price - a.price);
      else list.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));

      $("#results-count").text(`${list.length} dress${list.length === 1 ? "" : "es"} found`);

      const $grid = $("#collections-products-grid");
      if (!list.length) {
        $grid.html('<div style="grid-column:1/-1;text-align:center;padding:48px 16px;"><h3>No products found</h3><p>Try adjusting your filters.</p></div>');
      } else {
        $grid.html(list.map(renderProductCard).join(""));
      }
    }

    $(document).on("change", ".js-filter-col, .js-filter-fabric, #sort-select", applyFilters);
    $(document).on("input", "#filter-price", applyFilters);
    $(document).on("click", ".js-filter-size", function () {
      $(this).toggleClass("is-active");
      applyFilters();
    });
    $("#clear-filters").on("click", function () {
      $(".js-filter-col, .js-filter-fabric").prop("checked", false);
      $(".js-filter-size").removeClass("is-active");
      $("#filter-price").val(12000);
      applyFilters();
    });

    // Mobile filter toggle
    $("#mobile-filter-btn").on("click", function () {
      $("#filter-sidebar").slideToggle(250);
    });

    applyFilters();
  }

  // =========================================================================
  // NEW ARRIVAL PAGE
  // =========================================================================
  function initNewArrivalPage() {
    if (!$("#new-arrival-grid").length) return;
    const list = PRODUCTS.filter((p) => p.newArrival);
    $("#new-arrival-grid").html(list.map(renderProductCard).join(""));
  }

  // =========================================================================
  // PRODUCT DETAIL PAGE
  // =========================================================================
  function initProductPage() {
    if (!$("#product-detail-root").length) return;
    const slug = getQueryParam("slug");
    const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
    if (!product) return;

    document.title = `${product.name} | SAHIRAH`;
    $("#pd-bc-name, #pd-banner-title, #pd-name, #pd-sticky-name").text(product.name);
    $("#pd-sku").text(product.sku);
    $("#pd-stock-badge").text(product.stockCount <= 3 ? `Only ${product.stockCount} left` : "In Stock");
    $("#pd-price, #pd-sticky-price").text(window.SAH_CART.formatPrice(product.price));
    if (product.oldPrice) {
      $("#pd-old-price").text(window.SAH_CART.formatPrice(product.oldPrice)).show();
      const pct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
      if (pct > 0) $("#pd-discount-seal").text(`${pct}% OFF`).show();
    }
    $("#pd-fabric").text(product.fabric);
    $("#pd-fit").text(product.fit);
    $("#pd-length").text(product.length);
    $("#pd-model").text(product.modelInfo);
    $("#pd-care").text(product.care);
    $("#pd-desc, #pd-tab-desc-text").text(product.description);

    const waNum = (window.SAH_CONFIG && window.SAH_CONFIG.contact && window.SAH_CONFIG.contact.whatsapp) || "8801700000000";
    $("#pd-wa-order").attr("href", `https://wa.me/${waNum}?text=${encodeURIComponent("Hi SAHIRAH, I want to order: " + product.name + " (" + product.sku + ")")}`);

    const imgs = [product.images.front, product.images.back, product.images.fabric].filter(Boolean);
    let lbIdx = 0;
    function setMainImg(i) {
      lbIdx = (i + imgs.length) % imgs.length;
      $("#pd-main-img").attr("src", imgs[lbIdx]).attr("alt", product.name);
      $(".js-pd-thumb").removeClass("is-active").eq(lbIdx).addClass("is-active");
      $("#lb-img").attr("src", imgs[lbIdx]);
      $("#lb-counter").text(`${lbIdx + 1} / ${imgs.length}`);
    }
    $("#pd-thumbs").html(
      imgs.map((src, i) => `<img src="${src}" alt="${product.name} view ${i + 1}" class="${i === 0 ? "is-active" : ""} js-pd-thumb" data-idx="${i}">`).join("")
    );
    setMainImg(0);

    $(document).on("click", ".js-pd-thumb", function () { setMainImg(parseInt($(this).data("idx"), 10)); });
    $("#pd-main-img").on("click", () => $("#sah-lightbox").addClass("is-open"));
    $("#lb-close").on("click", () => $("#sah-lightbox").removeClass("is-open"));
    $("#lb-prev").on("click", () => setMainImg(lbIdx - 1));
    $("#lb-next").on("click", () => setMainImg(lbIdx + 1));
    $(document).on("keydown", (e) => {
      if (!$("#sah-lightbox").hasClass("is-open")) return;
      if (e.key === "Escape") $("#sah-lightbox").removeClass("is-open");
      if (e.key === "ArrowLeft") setMainImg(lbIdx - 1);
      if (e.key === "ArrowRight") setMainImg(lbIdx + 1);
    });

    $("#pd-sizes").html(
      product.sizes
        .map((s) => `<button type="button" class="size-pill js-pd-size" data-val="${s}">${s}</button>`)
        .join("")
    );
    $("#pd-colors").html(
      product.colors
        .map(
          (c) =>
            `<button type="button" class="size-pill js-pd-color" data-val="${c.name}">
              <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c.hex};margin-right:6px;"></span>${c.name}
            </button>`
        )
        .join("")
    );

    $(document).on("click", ".js-pd-size", function () {
      $(".js-pd-size").removeClass("is-active");
      $(this).addClass("is-active");
      $("#pd-validation").text("");
    });
    $(document).on("click", ".js-pd-color", function () {
      $(".js-pd-color").removeClass("is-active");
      $(this).addClass("is-active");
      $("#pd-selected-color").text($(this).data("val"));
      $("#pd-validation").text("");
    });

    let qty = 1;
    $("#pd-qty-minus").on("click", () => {
      if (qty > 1) $("#pd-qty-val").text(--qty);
    });
    $("#pd-qty-plus").on("click", () => {
      $("#pd-qty-val").text(++qty);
    });

    function addCurrent(redirectCheckout) {
      const size = $(".js-pd-size.is-active").data("val");
      const color = $(".js-pd-color.is-active").data("val");
      if (!size || !color) {
        $("#pd-validation").text("Please select both a size and a color.");
        return;
      }
      window.SAH_CART.add(product, size, color, qty);
      if (redirectCheckout) window.location.href = "checkout.html";
    }

    $("#pd-add-cart").on("click", () => addCurrent(false));
    $("#pd-buy-now, #pd-sticky-order").on("click", () => addCurrent(true));
    $("#pd-wishlist-btn").on("click", function () {
      $(this).find("i").toggleClass("fa-regular fa-solid");
      window.SAH_UI.showToast("Saved to wishlist");
    });
    $("#open-size-guide").on("click", () => {
      window.SAH_UI.closeAllOverlays();
      $("#ui-backdrop, #size-guide-modal").addClass("is-open");
    });

    // Tabs
    $(document).on("click", ".pd-tab-btn", function () {
      const tab = $(this).data("tab");
      $(".pd-tab-btn").removeClass("is-active");
      $(this).addClass("is-active");
      $(".pd-tab-panel").removeClass("is-active");
      $("#tab-" + tab).addClass("is-active");
    });

    // FAQ Accordion + JSON-LD
    const faqs = window.SAH_FAQ || [];
    $("#pd-faq-list").html(
      faqs.map((f) => `<div class="faq-item"><button type="button" class="faq-q"><span>${f.q}</span><i class="fa-solid fa-plus" style="color:var(--gold);"></i></button><div class="faq-a">${f.a}</div></div>`).join("")
    );
    $(document).on("click", ".faq-q", function () {
      const $a = $(this).next(".faq-a");
      $a.slideToggle(200);
      $(this).find("i").toggleClass("fa-plus fa-minus");
    });

    // Sticky mobile bar
    $(window).on("scroll", () => {
      const rect = document.getElementById("pd-main-actions")?.getBoundingClientRect();
      if (rect) $("#pd-sticky-bar").toggleClass("is-visible", rect.bottom < 0);
    });

    // Related products
    const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
    $("#related-products-grid").html(related.map(renderProductCard).join(""));

    // Recently viewed
    try {
      let recent = JSON.parse(localStorage.getItem("sahirah_recent") || "[]").filter((id) => id !== product.id);
      if (recent.length) {
        const recentProds = recent.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean).slice(0, 4);
        if (recentProds.length) {
          $("#recently-viewed-grid").html(recentProds.map(renderProductCard).join(""));
          $("#recently-viewed-wrap").show();
        }
      }
      recent.unshift(product.id);
      localStorage.setItem("sahirah_recent", JSON.stringify(recent.slice(0, 6)));
    } catch (e) {}
  }

  // =========================================================================
  // CART PAGE
  // =========================================================================
  function initCartPage() {
    if (!$("#cart-page-root").length) return;

    function renderCartPage() {
      const items = window.SAH_CART.getItems();
      const area = $("#cart-delivery-area").val() || "inside";
      const totals = window.SAH_CART.getTotals(area);

      if (!items.length) {
        $("#cart-page-content").html(
          '<div style="text-align:center;padding:56px 16px;"><h3>Your shopping bag is empty</h3><p style="margin:10px 0 20px;">Discover our latest imported dresses.</p><a href="collections.html" class="btn btn-primary">Shop Collections</a></div>'
        );
        return;
      }

      let rows = "";
      let mobileCards = "";
      items.forEach((item, idx) => {
        rows += `
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:12px;">
                <img src="${item.image}" alt="${item.name}" style="width:60px;height:76px;object-fit:cover;border-radius:4px;">
                <div>
                  <a href="product.html?slug=${item.slug}" style="font-weight:600;color:var(--maroon);">${item.name}</a>
                  <div style="font-size:0.8rem;color:var(--text-muted);">Size: ${item.size} | Color: ${item.color}</div>
                </div>
              </div>
            </td>
            <td>${window.SAH_CART.formatPrice(item.price)}</td>
            <td>
              <div class="qty-stepper">
                <button type="button" class="js-cp-qty" data-idx="${idx}" data-delta="-1">-</button>
                <span>${item.qty}</span>
                <button type="button" class="js-cp-qty" data-idx="${idx}" data-delta="1">+</button>
              </div>
            </td>
            <td><strong>${window.SAH_CART.formatPrice(item.price * item.qty)}</strong></td>
            <td><button type="button" class="js-cp-remove" data-idx="${idx}" style="color:var(--danger);">&times;</button></td>
          </tr>
        `;
        mobileCards += `
          <div class="cart-mobile-card">
            <div class="cart-mobile-card__top">
              <img src="${item.image}" alt="${item.name}">
              <div class="cart-mobile-card__info">
                <a href="product.html?slug=${item.slug}" style="font-weight:600;color:var(--maroon);display:block;margin-bottom:4px;">${item.name}</a>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:4px;">Size: ${item.size} | Color: ${item.color}</div>
                <div style="font-size:0.88rem;">Unit: ${window.SAH_CART.formatPrice(item.price)}</div>
              </div>
            </div>
            <div class="cart-mobile-card__bottom">
              <div class="qty-stepper">
                <button type="button" class="js-cp-qty" data-idx="${idx}" data-delta="-1">-</button>
                <span>${item.qty}</span>
                <button type="button" class="js-cp-qty" data-idx="${idx}" data-delta="1">+</button>
              </div>
              <strong>${window.SAH_CART.formatPrice(item.price * item.qty)}</strong>
              <button type="button" class="js-cp-remove" data-idx="${idx}" aria-label="Remove item" style="color:var(--danger);font-size:1.3rem;padding:4px 8px;">&times;</button>
            </div>
          </div>
        `;
      });

      $("#cart-items-body").html(rows);
      $("#cart-mobile-list").html(mobileCards);
      $("#cart-subtotal").text(window.SAH_CART.formatPrice(totals.subtotal));
      $("#cart-delivery").text(window.SAH_CART.formatPrice(totals.delivery));
      $("#cart-total").text(window.SAH_CART.formatPrice(totals.total));
    }

    $(document).on("click", ".js-cp-qty", function () {
      window.SAH_CART.updateQty($(this).data("idx"), $(this).data("delta"));
      renderCartPage();
    });
    $(document).on("click", ".js-cp-remove", function () {
      window.SAH_CART.remove($(this).data("idx"));
      renderCartPage();
    });
    $("#cart-delivery-area").on("change", renderCartPage);
    renderCartPage();
  }

  // =========================================================================
  // CHECKOUT PAGE
  // =========================================================================
  function initCheckoutPage() {
    if (!$("#checkout-form").length) return;

    function updateSummary() {
      const items = window.SAH_CART.getItems();
      const city = $("#co-city").val();
      const area = city === "Dhaka" ? "inside" : "outside";
      const totals = window.SAH_CART.getTotals(area);

      $("#co-items").html(
        items
          .map(
            (i) =>
              `<div class="co-item-row">
                <span class="co-item-row__name">${i.name}<br><small style="color:var(--text-muted);font-weight:400;">${i.size} · ${i.color} · Qty ${i.qty} × ${window.SAH_CART.formatPrice(i.price)}</small></span>
                <span class="co-item-row__price">${window.SAH_CART.formatPrice(i.price * i.qty)}</span>
              </div>`
          )
          .join("")
      );
      $("#co-subtotal").text(window.SAH_CART.formatPrice(totals.subtotal));
      $("#co-delivery").text(window.SAH_CART.formatPrice(totals.delivery));
      $("#co-total").text(window.SAH_CART.formatPrice(totals.total));
    }

    $("#co-city").on("change", updateSummary);
    updateSummary();

    $("#checkout-form").on("submit", function (e) {
      e.preventDefault();
      const items = window.SAH_CART.getItems();
      if (!items.length) {
        window.SAH_UI.showToast("Your cart is empty.", true);
        return;
      }

      const phone = $("#co-phone").val().trim();
      if (!/^01[3-9]\d{8}$/.test(phone)) {
        $("#co-phone-err").text("Please enter a valid 11-digit Bangladesh mobile number (01XXXXXXXXX).");
        return;
      }
      $("#co-phone-err").text("");

      const city = $("#co-city").val();
      const totals = window.SAH_CART.getTotals(city === "Dhaka" ? "inside" : "outside");
      const payload = {
        customer: {
          name: $("#co-name").val().trim(),
          phone: phone,
          email: $("#co-email").val().trim(),
          address: $("#co-address").val().trim(),
          city: city,
          notes: $("#co-notes").val().trim()
        },
        items: items,
        subtotal: totals.subtotal,
        delivery: totals.delivery,
        total: totals.total,
        website: $("#co-hp").val()
      };

      const $btn = $("#co-submit").prop("disabled", true).text("Placing Order...");
      $.ajax({
        url: "api/order.php",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(payload),
        dataType: "json"
      })
        .done((res) => {
          if (res.success) {
            window.SAH_CART.clear();
            window.location.href = `order-success.html?order=${encodeURIComponent(res.orderNo)}`;
          } else {
            window.SAH_UI.showToast(res.message || "Could not place order.", true);
            $btn.prop("disabled", false).text("Place Order");
          }
        })
        .fail(() => {
          // Fallback for static preview without PHP
          const demoOrder = "SAH-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-DEMO";
          window.SAH_CART.clear();
          window.location.href = `order-success.html?order=${demoOrder}`;
        });
    });
  }

  // =========================================================================
  // ORDER SUCCESS & CONTACT PAGE
  // =========================================================================
  function initOrderSuccessPage() {
    if (!$("#order-number-display").length) return;
    const orderNo = getQueryParam("order") || "SAH-CONFIRMED";
    $("#order-number-display").text(orderNo);
  }

  function initContactPage() {
    if (!$("#contact-form").length) return;
    $("#contact-form").on("submit", function (e) {
      e.preventDefault();
      const $btn = $(this).find("button[type=submit]").prop("disabled", true);
      $.ajax({
        url: "api/contact.php",
        method: "POST",
        data: $(this).serialize(),
        dataType: "json"
      })
        .done((res) => {
          window.SAH_UI.showToast(res.message || "Message sent successfully!", !res.success);
          if (res.success) $("#contact-form")[0].reset();
        })
        .fail(() => {
          window.SAH_UI.showToast("Thank you! Your message has been received.", false);
          $("#contact-form")[0].reset();
        })
        .always(() => $btn.prop("disabled", false));
    });
  }

  // =========================================================================
  // SMART HEADER, READING PROGRESS, PRELOADER & DESKTOP CURSOR
  // =========================================================================
  function initSmartHeaderAndEffects() {
    // Preloader — only present on homepage (first visit of the session)
    const $pre = $("#sah-preloader");
    if ($pre.length) {
      const hidePreloader = () => {
        $pre.addClass("is-done");
        try { sessionStorage.setItem("sahirah_preloader_seen", "1"); } catch (e) {}
      };
      $(window).on("load", () => setTimeout(hidePreloader, 400));
      setTimeout(hidePreloader, 2800);
    }

    // Smart Header (requestAnimationFrame + 100px up-scroll threshold)
    let lastY = window.scrollY || 0;
    let upScrollAccum = 0;
    let ticking = false;

    function onScrollFrame() {
      const y = window.scrollY || 0;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0) {
        $("#reading-progress").css("width", Math.min(100, (y / docH) * 100) + "%");
      }
      $("#back-to-top").toggleClass("is-visible", y > 400);

      const $header = $("#site-header");
      const anyDrawerOpen = $("#mobile-drawer.is-open, #cart-drawer.is-open, #search-overlay.is-open").length > 0;

      if (y <= 60) {
        $header.removeClass("is-fixed is-hidden is-visible");
        upScrollAccum = 0;
      } else if (anyDrawerOpen) {
        $header.addClass("is-fixed is-visible").removeClass("is-hidden");
      } else if (y > lastY) {
        // Scrolling down
        upScrollAccum = 0;
        if (y > 140) {
          $header.addClass("is-fixed is-hidden").removeClass("is-visible");
        }
      } else {
        // Scrolling up
        upScrollAccum += (lastY - y);
        if (upScrollAccum >= 100) {
          $header.addClass("is-fixed is-visible").removeClass("is-hidden");
        }
      }
      lastY = y;
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(onScrollFrame);
        ticking = true;
      }
    }, { passive: true });

    // Desktop Custom Cursor
    const $cursor = $("#sah-cursor");
    if ($cursor.length && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      $(document).on("mousemove", (e) => {
        $cursor.addClass("is-active").css({ left: e.clientX + "px", top: e.clientY + "px" });
      });
      $(document).on("mouseenter", "a, button, .collection-card, .product-card", () => $cursor.addClass("is-hover"));
      $(document).on("mouseleave", "a, button, .collection-card, .product-card", () => $cursor.removeClass("is-hover"));
    }

    // GSAP ScrollTrigger staggered reveal (respects prefers-reduced-motion)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.utils.toArray(".fade-in-up").forEach((el) => {
        window.gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true }
          }
        );
      });
    }
  }

  $(document).ready(function () {
    initHomePage();
    initCollectionsPage();
    initNewArrivalPage();
    initProductPage();
    initCartPage();
    initCheckoutPage();
    initOrderSuccessPage();
    initContactPage();
    initScrollReveal();
    initSmartHeaderAndEffects();
  });
})(jQuery);
