/** SAHIRAH — wishlist, account/history, checkout, coming soon, discounts */
window.SAH_SHOP = (function ($) {
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = (s) => $("<i>").text(s == null ? "" : s).html().replace(/"/g, "&quot;");
  const money = (n) => window.SAH_CART.formatPrice(n);
  const products = () => window.SAH_PRODUCTS || [];
  const soon = () => window.SAH_COMING_SOON || [];
  const discount = (p) => p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  /* ---------- Wishlist ---------- */
  const wishes = () => get("sahirah_wishlist", []);
  const heart = (id) => {
    const on = wishes().includes(id);
    return `<button type="button" class="wish-btn js-wish ${on ? "is-on" : ""}" data-id="${id}" aria-label="Wishlist" aria-pressed="${on}"><i class="${on ? "fa-solid" : "fa-regular"} fa-heart"></i></button>`;
  };
  function syncHearts() {
    const list = wishes();
    $(".js-wish").each(function () {
      const on = list.includes(Number($(this).attr("data-id")));
      $(this).toggleClass("is-on", on).attr("aria-pressed", on)
        .find("i").toggleClass("fa-solid", on).toggleClass("fa-regular", !on);
    });
  }
  $(document).on("click", ".js-wish", function (e) {
    e.preventDefault();
    const id = Number($(this).attr("data-id"));
    let list = wishes();
    const had = list.includes(id);
    list = had ? list.filter((x) => x !== id) : list.concat(id);
    set("sahirah_wishlist", list);
    syncHearts();
    window.SAH_UI.showToast(had ? "Removed from wishlist" : "Saved to wishlist");
    renderWishlist();
  });

  function renderWishlist() {
    const $g = $("#wishlist-grid");
    if (!$g.length) return;
    const html = wishes().map((id) => products().find((x) => x.id === id)).filter(Boolean)
      .map((p) => window.SAH_SHOP.card(p)).join("");
    $g.html(html || '<div class="empty-state"><p>Your wishlist is empty.</p><a href="collections.html" class="btn btn-primary btn-sm">Browse dresses</a></div>');
  }

  /* ---------- Account & history (stored in this browser) ---------- */
  const profile = () => get("sahirah_profile", null);
  const keyOf = (p) => p ? "sahirah_hist_" + p.email.toLowerCase() + "_" + p.phone : "sahirah_hist_guest";
  const history = () => Object.assign({ viewed: [], carted: [], orders: [] }, get(keyOf(profile()), {}));
  function log(type, entry) {
    const h = history();
    if (type === "orders") h.orders.unshift(entry);
    else h[type] = [entry].concat(h[type].filter((x) => x !== entry)).slice(0, 12);
    set(keyOf(profile()), h);
  }
  $(document).on("sahirah:added", (e, p) => log("carted", p.id));

  function renderAccount() {
    if (!$("#account-root").length) return;
    const me = profile();
    $("#account-form-wrap").toggle(!me);
    $("#account-panel").toggle(!!me);
    if (!me) return;
    const h = history();
    $("#account-hello").text(me.name);
    $("#account-contact").text(me.email + " | " + me.phone);
    const list = (ids) => ids.map((id) => products().find((p) => p.id === id)).filter(Boolean)
      .map((p) => `<a class="hist-item" href="product.html?slug=${p.slug}"><img src="${p.images.front}" alt=""><span>${p.name}<br><strong>${money(p.price)}</strong></span></a>`).join("")
      || "<p>Nothing here yet.</p>";
    $("#hist-viewed").html(list(h.viewed));
    $("#hist-carted").html(list(h.carted));
    $("#hist-orders").html(h.orders.map((o) => `<div class="order-box">
        <strong>${esc(o.no)}</strong> <small>${esc(o.date)}</small>
        <div>${o.items.map((i) => `${esc(i.name)} (${esc(i.size)}) × ${i.qty}`).join("<br>")}</div>
        <div>Total ${money(o.total)} | Advance ${money(o.advance)} | Due ${money(o.due)}</div>
      </div>`).join("") || "<p>No orders yet.</p>");
  }
  function initAccount() {
    $("#account-form").on("submit", function (e) {
      e.preventDefault();
      const me = { name: $("#ac-name").val().trim(), email: $("#ac-email").val().trim(), phone: $("#ac-phone").val().trim() };
      if (!/^01[3-9]\d{8}$/.test(me.phone)) return window.SAH_UI.showToast("Enter a valid 11-digit mobile number.", true);
      const guest = history();
      set("sahirah_profile", me);
      const mine = history();
      ["viewed", "carted"].forEach((k) => { mine[k] = [...new Set(guest[k].concat(mine[k]))].slice(0, 12); });
      mine.orders = guest.orders.concat(mine.orders);
      set(keyOf(me), mine);
      localStorage.removeItem("sahirah_hist_guest");
      renderAccount();
    });
    $("#account-logout").on("click", () => { localStorage.removeItem("sahirah_profile"); renderAccount(); });
    renderAccount();
  }

  /* ---------- Districts ---------- */
  function fillDistricts($sel) {
    const saved = get("sahirah_district", "Dhaka");
    $sel.html((window.SAH_DISTRICTS || []).map((d) =>
      `<option value="${esc(d)}">${esc(d)} (৳ ${d === "Dhaka" ? window.SAH_CONFIG.delivery.insideDhaka : window.SAH_CONFIG.delivery.outsideDhaka})</option>`).join("")).val(saved);
  }

  /* ---------- Checkout: coupon + 50% advance ---------- */
  function initCheckout() {
    if (!$("#checkout-form").length) return;
    const pay = window.SAH_PAYMENT;
    let coupon = null, sums = {};
    fillDistricts($("#co-city"));
    $("#co-city").prepend('<option value="">Select your district</option>').val("");
    const me = profile();
    if (me) { $("#co-name").val(me.name); $("#co-email").val(me.email); $("#co-phone").val(me.phone); }

    function update() {
      const items = window.SAH_CART.getItems();
      const city = $("#co-city").val();
      const t = window.SAH_CART.getTotals(city === "Dhaka" ? "inside" : "outside");
      const delivery = city ? t.delivery : 0;
      let off = 0;
      if (coupon && t.subtotal >= coupon.min) {
        off = Math.min(t.subtotal, coupon.type === "percent" ? Math.round(t.subtotal * coupon.value / 100) : coupon.value);
      }
      const goods = t.subtotal - off;
      const advance = Math.ceil(goods * pay.advancePercent / 100);
      sums = { subtotal: t.subtotal, off, delivery, total: goods + delivery, advance, due: goods + delivery - advance };
      let regular = 0;
      $("#co-items").html(items.map((i) => {
        const p = products().find((x) => x.id === i.id) || {};
        const old = p.oldPrice > i.price ? p.oldPrice : i.price;
        regular += old * i.qty;
        return `<div class="co-item-row"><span class="co-item-row__name">${i.name}${p.comingSoon ? " <em>(Pre-order)</em>" : ""}<br><small>${i.size} · ${i.color} · Qty ${i.qty}</small></span>
          <span class="co-item-row__price">${old > i.price ? `<del>${money(old * i.qty)}</del> ` : ""}${money(i.price * i.qty)}</span></div>`;
      }).join("") || "<p>Your cart is empty.</p>");
      $("#co-regular").text(money(regular));
      $("#co-saving").text("- " + money(regular - t.subtotal));
      $("#co-subtotal").text(money(t.subtotal));
      $("#co-coupon-off").text("- " + money(off));
      $("#co-delivery").text(city ? money(delivery) : "Select district");
      $("#co-total").text(money(sums.total));
      $(".js-advance").text(money(advance));
      $("#co-due").text(money(sums.due));
      if (coupon) $("#co-coupon-msg").text(off ? `${coupon.code} applied. You save ${money(off)}.` : `${coupon.code} needs a minimum of ${money(coupon.min)}.`);
    }

    $("#co-coupon-btn").on("click", () => {
      const code = $("#co-coupon").val().trim().toUpperCase();
      coupon = window.SAH_COUPONS.find((c) => c.code === code) || null;
      $("#co-coupon-msg").text(coupon ? "" : "This coupon code is not valid.");
      update();
    });
    $("#co-coupon").on("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#co-coupon-btn").click(); } });
    $("#co-city").on("change", function () { set("sahirah_district", this.value); update(); });
    $(document).on("sahirah:cartUpdated", update);

    $("#pay-methods").html(pay.methods.map((m) => `<label class="pay-option"><input type="radio" name="payment" value="${m.id}" required> <span class="pay-logo"><i class="fa-solid ${m.icon}"></i><img src="${m.logo}" alt="" onload="this.previousElementSibling.remove()" onerror="this.remove()"></span> ${m.name}</label>`).join(""));
    $("#pay-methods").on("change", "input", function () {
      const m = pay.methods.find((x) => x.id === this.value);
      const qr = m.qr ? `<figure class="pay-qr"><img src="${m.qr}" alt="${m.name} QR code" onerror="this.parentNode.textContent='QR code is not available. Please use the number above.'"><figcaption>Scan with the ${m.name} app, then send the advance amount</figcaption></figure>` : "";
      $("#pay-info").html(m.info.map((r) => `<div><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("") + qr).show();
      $("#co-sender-label").text(m.id === "bank" ? "Your bank account number *" : `Your ${m.name} number *`);
    });
    update();

    $("#checkout-form").on("submit", function (e) {
      e.preventDefault();
      const items = window.SAH_CART.getItems();
      const fail = (msg) => window.SAH_UI.showToast(msg, true);
      const val = (id) => $(id).val().trim();
      const method = $("input[name=payment]:checked").val();
      if (!items.length) return fail("Your cart is empty.");
      if (!/^01[3-9]\d{8}$/.test(val("#co-phone"))) return fail("Enter a valid 11-digit mobile number.");
      if (method !== "bank" && !/^01[3-9]\d{8}$/.test(val("#co-sender"))) return fail("Enter the number you sent the money from.");
      if (!/^[A-Za-z0-9-]{6,30}$/.test(val("#co-trx"))) return fail("Enter a valid Transaction ID.");
      const payload = {
        customer: { name: val("#co-name"), phone: val("#co-phone"), email: val("#co-email"), address: val("#co-address"), city: $("#co-city").val(), notes: val("#co-notes") },
        items, coupon: sums.off ? coupon.code : "",
        payment: { method, sender: val("#co-sender"), trx: val("#co-trx").toUpperCase() },
        website: $("#co-hp").val()
      };
      const $btn = $("#co-submit").prop("disabled", true).text("Submitting...");
      const reset = (msg) => { fail(msg); $btn.prop("disabled", false).text("Submit Order"); };
      const done = (no, s) => {
        log("orders", { no, date: new Date().toLocaleDateString("en-GB"), items, total: s.total, advance: s.advance, due: s.due });
        window.SAH_CART.clear();
        location.href = `order-success.html?order=${encodeURIComponent(no)}&adv=${s.advance}&due=${s.due}`;
      };
      const local = ["", "localhost", "127.0.0.1"].includes(location.hostname);
      $.ajax({ url: "api/order.php", method: "POST", contentType: "application/json", data: JSON.stringify(payload), dataType: "json" })
        .done((r) => r.success ? done(r.orderNo, r) : reset(r.message || "Could not place order."))
        .fail(() => local ? done("SAH-DEMO", sums) : reset("Order not sent. Keep your Transaction ID and try again, or contact us on WhatsApp."));
    });
  }

  $(function () {
    const row = (list) => list.map((p) => window.SAH_SHOP.card(p)).join("");
    $("#home-coming-soon, #coming-soon-grid").html(row(soon()));
    $("#discount-grid").html(row(products().filter(discount)));
    renderWishlist();
    initAccount();
    $(document).on("click", ".nav-sub__toggle", function (e) {
      e.stopPropagation();
      const open = !$(this).parent().hasClass("is-open");
      $(this).attr("aria-expanded", open).parent().toggleClass("is-open", open);
    });
    $(document).on("click", () => $(".main-nav .nav-sub").removeClass("is-open"));
  });

  return { discount, heart, syncHearts, log, fillDistricts, initCheckout, setDistrict: (d) => set("sahirah_district", d) };
})(jQuery);
