/**
 * SAHIRAH — Shopping Cart Logic (localStorage)
 * Key: "sahirah_cart"
 */
window.SAH_CART = (function ($) {
  const STORAGE_KEY = "sahirah_cart";

  function getItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const items = raw ? JSON.parse(raw) : [];
      // always use the current catalogue price
      items.forEach((i) => {
        const p = (window.SAH_PRODUCTS || []).find((x) => x.id === i.id);
        if (p) i.price = p.price;
      });
      return items;
    } catch (e) {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateUI();
  }

  function formatPrice(amount) {
    return "৳\u00A0" + Number(amount || 0).toLocaleString("en-US");
  }

  function add(product, size, color, qty) {
    const items = getItems();
    const quantity = Math.max(1, parseInt(qty, 10) || 1);
    const idx = items.findIndex(
      (i) => i.id === product.id && i.size === size && i.color === color
    );

    if (idx > -1) {
      items[idx].qty += quantity;
    } else {
      items.push({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images.front,
        size: size,
        color: color,
        qty: quantity
      });
    }
    saveItems(items);
    if (window.SAH_UI && window.SAH_UI.showToast) {
      window.SAH_UI.showToast("Added to cart");
    }
    $(document).trigger("sahirah:added", [product]);
    if (window.SAH_UI && window.SAH_UI.openCart) window.SAH_UI.openCart();
  }

  function remove(index) {
    const items = getItems();
    items.splice(index, 1);
    saveItems(items);
  }

  function updateQty(index, delta) {
    const items = getItems();
    if (!items[index]) return;
    items[index].qty += delta;
    if (items[index].qty <= 0) {
      items.splice(index, 1);
    }
    saveItems(items);
  }

  function clear() {
    saveItems([]);
  }

  function getTotals(deliveryArea) {
    const items = getItems();
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const deliveryCfg = (window.SAH_CONFIG && window.SAH_CONFIG.delivery) || {
      insideDhaka: 80,
      outsideDhaka: 130
    };
    const delivery =
      subtotal === 0
        ? 0
        : deliveryArea === "outside"
        ? deliveryCfg.outsideDhaka
        : deliveryCfg.insideDhaka;
    return {
      count: count,
      subtotal: subtotal,
      delivery: delivery,
      total: subtotal + delivery
    };
  }

  function updateUI() {
    const totals = getTotals("inside");
    $(".cart-badge").text(totals.count);

    const $drawerBody = $("#cart-drawer-body");
    const $drawerSubtotal = $("#cart-drawer-subtotal");
    if ($drawerBody.length) {
      const items = getItems();
      if (!items.length) {
        $drawerBody.html(
          '<div style="text-align:center;padding:40px 10px;"><p>Your shopping bag is empty.</p><a href="collections.html" class="btn btn-primary btn-sm" style="margin-top:16px;">Explore Collections</a></div>'
        );
      } else {
        let html = "";
        items.forEach((item, idx) => {
          html += `
            <div class="cart-item-mini">
              <img src="${item.image}" alt="${item.name}">
              <div class="cart-item-mini__info">
                <a href="product.html?slug=${item.slug}" class="cart-item-mini__title">${item.name}</a>
                <div class="cart-item-mini__meta">Size: ${item.size} | Color: ${item.color}</div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <div class="qty-stepper">
                    <button type="button" class="js-drawer-qty" data-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">-</button>
                    <span>${item.qty}</span>
                    <button type="button" class="js-drawer-qty" data-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
                  </div>
                  <strong>${formatPrice(item.price * item.qty)}</strong>
                </div>
              </div>
              <button type="button" class="js-drawer-remove" data-idx="${idx}" aria-label="Remove item" style="align-self:flex-start;color:#B3261E;padding:4px 8px;">&times;</button>
            </div>
          `;
        });
        $drawerBody.html(html);
      }
      $drawerSubtotal.text(formatPrice(totals.subtotal));
    }
    $(document).trigger("sahirah:cartUpdated");
  }

  return {
    getItems,
    add,
    remove,
    updateQty,
    clear,
    getTotals,
    formatPrice,
    updateUI
  };
})(jQuery);
