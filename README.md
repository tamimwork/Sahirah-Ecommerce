# SAHIRAH — Luxury Women's Imported Dress Ecommerce

**Tagline:** Live Your Dream Enough  
**Payment:** 50% advance via bKash, Nagad or bank (manual verification)  
**Tech Stack:** HTML5, CSS3, jQuery 3.x, Slick Slider (CDN), Plain PHP 8+

## Folder Structure
- `index.html` — Home page (Hero, 3 Collections, Best Sellers, Promo Banner, Stories, Subscribe)
- `collections.html` — All 6 collections + live jQuery product filters
- `new-arrival.html` — New arrivals grid
- `product.html?slug=...` — Product detail page with gallery, size/color, size guide, related items
- `cart.html` — Shopping bag with Inside/Outside Dhaka delivery selector
- `checkout.html` — Checkout with coupon and 50% advance payment
- `order-success.html` — Order confirmation page
- `about.html`, `contact.html`, `404.html`
- `css/style.css` — Single main stylesheet with CSS variables
- `js/data.js` — All collections, products, stories, and contact config
- `js/cart.js` — `localStorage` shopping cart
- `js/components.js` — Shared top bar, header, mobile drawer, search, cart drawer, footer
- `js/main.js` — Sliders, filters, page logic, AJAX forms
- `api/` — PHP 8 backend (`config.php`, `order.php`, `contact.php`, `subscribe.php`, `notify-subscribers.php`)
- `api/data/` — Protected JSON backups (`orders.json`, `subscribers.json`)

## How to Edit
1. **Colors & Fonts:** Edit the `:root` variables at the top of `css/style.css`.
2. **Products & Collections:** Edit `window.SAH_PRODUCTS` and `window.SAH_COLLECTIONS` in `js/data.js`.
3. **Contact Info & Delivery Charges:** Edit `window.SAH_CONFIG` in `js/data.js` and `api/config.php`.
4. **Owner Email:** Open `api/config.php` and set `OWNER_EMAIL`, `FROM_EMAIL`, and `NOTIFY_SECRET`.

## Local Testing
Run a local PHP server from the project folder:
```bash
php -S localhost:8000
```
Then open `http://localhost:8000` in your browser.

## Deploying to Hostinger
1. Upload all files and folders into `public_html/` (via File Manager or FTP).
2. Enable **Free SSL** in Hostinger hPanel.
3. Ensure **PHP 8.x** is selected in Hostinger hPanel.
4. Ensure `api/data/` has writable permissions (`755` for folder, `644` for JSON files).

> **Email Deliverability Note:** PHP's `mail()` can sometimes land in spam. For best results, create a domain email in Hostinger (e.g. `orders@yourdomain.com`), set it as `FROM_EMAIL` in `api/config.php`, or switch to SMTP using PHPMailer.
