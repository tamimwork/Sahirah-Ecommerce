/**
 * SAHIRAH — Product, Collection & Story Data
 * --------------------------------------------------------------------------
 * HOW TO ADD A NEW PRODUCT:
 * Copy one of the product objects inside window.SAH_PRODUCTS, paste it at
 * the end of the array, give it a unique `id` and `slug`, and update the
 * name, price, collection, sizes, colors, fabric, and image paths.
 */

window.SAH_CONFIG = {
  brandName: "SAHIRAH",
  tagline: "Live Your Dream Enough",
  badge: "IMPORTED",
  delivery: {
    insideDhaka: 80,
    outsideDhaka: 130
  },
  contact: {
    phone: "+880 1700-000000",
    whatsapp: "8801700000000",
    email: "hello@sahirah.com",
    address: "House 12, Road 4, Banani, Dhaka 1213, Bangladesh"
  },
  social: {
    facebook: "https://facebook.com/sahirah",
    instagram: "https://instagram.com/sahirah"
  }
};

// 50% advance. DEMO values: replace numbers, bank details and QR images with your real ones.
window.SAH_PAYMENT = {
  advancePercent: 50,
  methods: [
    { id: "bkash", logo: "images/payment/bkash-logo.png", icon: "fa-mobile-screen", name: "bKash", qr: "images/payment/bkash-qr.png", info: [["bKash number (Send Money)", "01000000000 (demo)"]] },
    { id: "nagad", logo: "images/payment/nagad-logo.png", icon: "fa-wallet", name: "Nagad", qr: "images/payment/nagad-qr.png", info: [["Nagad number (Send Money)", "01000000000 (demo)"]] },
    { id: "bank", logo: "images/payment/bank-logo.png", icon: "fa-building-columns", name: "Bank Transfer", info: [["Bank", "Demo Bank"], ["Account name", "SAHIRAH"], ["Account number", "0000000000000 (demo)"], ["Branch", "Demo Branch"]] }
  ]
};

// Coupons (the server reads these too, so keep one coupon per line in this format)
window.SAH_COUPONS = [
  { code: "SAH10", type: "percent", value: 10, min: 0 },
  { code: "SAVE500", type: "flat", value: 500, min: 5000 }
];

// Coming Soon products (open for pre-order). Edit name, price, sizes, colors and images here.
window.SAH_COMING_SOON = [
  {
    id: 201,
    slug: "ivory-bridal-ensemble",
    name: "Ivory Bridal Ensemble",
    price: 12500,
    collection: "bridal-occasion",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "As Pictured", hex: "#C9A25B" }],
    fabric: "Silk",
    description: "Ivory Bridal Ensemble is coming soon. Pre-order now with a 50% advance. We will confirm the delivery date with you.",
    images: { front: "images/collections/bridal-occasion.jpg" },
    comingSoon: true,
    dateAdded: "2026-12-08"
  },
  {
    id: 202,
    slug: "winter-layered-dress",
    name: "Winter Layered Dress",
    price: 6800,
    collection: "winter-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "As Pictured", hex: "#C9A25B" }],
    fabric: "Velvet",
    description: "Winter Layered Dress is coming soon. Pre-order now with a 50% advance. We will confirm the delivery date with you.",
    images: { front: "images/collections/winter-wear.jpg" },
    comingSoon: true,
    dateAdded: "2026-12-08"
  },
  {
    id: 203,
    slug: "evening-party-edit",
    name: "Evening Party Edit",
    price: 7200,
    collection: "party-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "As Pictured", hex: "#C9A25B" }],
    fabric: "Georgette",
    description: "Evening Party Edit is coming soon. Pre-order now with a 50% advance. We will confirm the delivery date with you.",
    images: { front: "images/collections/party-wear.jpg" },
    comingSoon: true,
    dateAdded: "2026-12-08"
  },
  {
    id: 204,
    slug: "heritage-festive-set",
    name: "Heritage Festive Set",
    price: 8500,
    collection: "ethnic-traditional",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "As Pictured", hex: "#C9A25B" }],
    fabric: "Silk",
    description: "Heritage Festive Set is coming soon. Pre-order now with a 50% advance. We will confirm the delivery date with you.",
    images: { front: "images/collections/ethnic-traditional.jpg" },
    comingSoon: true,
    dateAdded: "2026-12-08"
  }
];

window.SAH_DISTRICTS = ("Bagerhat,Bandarban,Barguna,Barishal,Bhola,Bogura,Brahmanbaria,Chandpur,Chapainawabganj,Chattogram,Chuadanga,Cox's Bazar,Cumilla,Dhaka,Dinajpur,Faridpur,Feni,Gaibandha,Gazipur,Gopalganj,Habiganj,Jamalpur,Jashore,Jhalokathi,Jhenaidah,Joypurhat,Khagrachhari,Khulna,Kishoreganj,Kurigram,Kushtia,Lakshmipur,Lalmonirhat,Madaripur,Magura,Manikganj,Meherpur,Moulvibazar,Munshiganj,Mymensingh,Naogaon,Narail,Narayanganj,Narsingdi,Natore,Netrokona,Nilphamari,Noakhali,Pabna,Panchagarh,Patuakhali,Pirojpur,Rajbari,Rajshahi,Rangamati,Rangpur,Satkhira,Shariatpur,Sherpur,Sirajganj,Sunamganj,Sylhet,Tangail,Thakurgaon").split(",");

window.SAH_COLLECTIONS = [
  {
    id: 1,
    slug: "party-wear",
    name: "Party Wear",
    image: "images/collections/party-wear.jpg",
    focus: "50% 20%",
    description: "Statement silhouettes and shimmering imported fabrics for unforgettable evenings."
  },
  {
    id: 2,
    slug: "casual-wear",
    name: "Casual Wear",
    image: "images/collections/casual-wear.jpg",
    focus: "50% 20%",
    description: "Effortless everyday elegance crafted in breathable cottons and linens."
  },
  {
    id: 3,
    slug: "ethnic-traditional",
    name: "Ethnic & Traditional",
    image: "images/collections/ethnic-traditional.jpg",
    focus: "50% 18%",
    description: "Timeless heritage embroidery and rich festive ensembles."
  },
  {
    id: 4,
    slug: "winter-wear",
    name: "Winter Wear",
    image: "images/collections/winter-wear.jpg",
    focus: "50% 18%",
    description: "Plush velvet and tailored wool-blend dresses for crisp winter days."
  },
  {
    id: 5,
    slug: "western-dress",
    name: "Western Dress",
    image: "images/collections/western-dress.jpg",
    focus: "50% 18%",
    description: "Contemporary European-inspired cuts with a refined feminine drape."
  },
  {
    id: 6,
    slug: "bridal-occasion",
    name: "Bridal & Occasion",
    image: "images/collections/bridal-occasion.jpg",
    focus: "50% 18%",
    description: "Regal craftsmanship and intricate zari work for grand celebrations."
  }
];

window.SAH_PRODUCTS = [
  {
    id: 101,
    slug: "black-satin-evening-gown",
    name: "Black Satin Evening Gown",
    price: 7800,
    oldPrice: 9500,
    collection: "party-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Midnight Navy", hex: "#1C2841" }
    ],
    fabric: "Satin",
    description: "An imported liquid-satin evening gown featuring a sculpted bodice, three-quarter sleeves, and a fluid A-line skirt that catches the light with every step.",
    images: {
      front: "images/products/black-satin-gown-front.jpg",
      back: "images/products/black-satin-gown-back.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: true,
    newArrival: true,
    inStock: true,
    dateAdded: "2026-11-20"
  },
  {
    id: 102,
    slug: "floral-chiffon-maxi-dress",
    name: "Floral Chiffon Maxi Dress",
    price: 5400,
    oldPrice: 6800,
    collection: "western-dress",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blush Floral", hex: "#E8C5C0" },
      { name: "Ivory Cream", hex: "#F5EFE6" }
    ],
    fabric: "Chiffon",
    description: "Airy imported chiffon maxi dress with romantic puff sleeves, a sweetheart neckline, and tiered ruffles for sunlit garden gatherings.",
    images: {
      front: "images/products/floral-chiffon-maxi-front.jpg",
      back: "images/stories/story-5-blush-twirl.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: true,
    newArrival: true,
    inStock: true,
    dateAdded: "2026-11-22"
  },
  {
    id: 103,
    slug: "red-georgette-party-dress",
    name: "Red Georgette Party Dress",
    price: 6200,
    oldPrice: 7500,
    collection: "party-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crimson Red", hex: "#8B1A24" },
      { name: "Deep Maroon", hex: "#5A0A1A" }
    ],
    fabric: "Georgette",
    description: "Flowing crimson georgette dress with a tailored waist and graceful three-quarter sleeves, designed for evening receptions and festive dinners.",
    images: {
      front: "images/products/red-georgette-party-front.jpg",
      back: "images/stories/story-1-red-twirl.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: true,
    newArrival: false,
    inStock: true,
    dateAdded: "2026-11-10"
  },
  {
    id: 104,
    slug: "pastel-blue-cotton-kurti",
    name: "Pastel Blue Cotton Kurti",
    price: 2800,
    collection: "casual-wear",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pastel Blue", hex: "#A8C3DC" },
      { name: "Pearl White", hex: "#F8F6F2" }
    ],
    fabric: "Cotton",
    description: "Breathable imported cotton kurti adorned with delicate white botanical motifs, offering effortless comfort for daily wear.",
    images: {
      front: "images/products/pastel-blue-kurti-front.jpg",
      back: "images/collections/casual-wear.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: false,
    newArrival: true,
    inStock: true,
    dateAdded: "2026-11-25"
  },
  {
    id: 105,
    slug: "emerald-green-embroidered-salwar-kameez",
    name: "Emerald Green Embroidered Salwar Kameez",
    price: 8900,
    oldPrice: 10500,
    collection: "ethnic-traditional",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Emerald Green", hex: "#0E4D3A" },
      { name: "Antique Gold", hex: "#C9A25B" }
    ],
    fabric: "Silk",
    description: "Luxurious emerald silk salwar kameez featuring intricate gold paisley embroidery along the neckline, panels, and sleeves.",
    images: {
      front: "images/products/emerald-salwar-kameez-front.jpg",
      back: "images/collections/ethnic-traditional.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: true,
    newArrival: true,
    inStock: true,
    dateAdded: "2026-11-28"
  },
  {
    id: 106,
    slug: "mustard-yellow-linen-midi-dress",
    name: "Mustard Yellow Linen Midi Dress",
    price: 4200,
    collection: "casual-wear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Mustard Gold", hex: "#C8962E" }
    ],
    fabric: "Linen",
    description: "Crisp imported linen midi dress in warm mustard gold with a boat neckline and structured A-line silhouette.",
    images: {
      front: "images/products/mustard-linen-midi-front.jpg",
      back: "images/stories/story-4-mustard-twirl.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: false,
    newArrival: false,
    inStock: true,
    dateAdded: "2026-11-05"
  },
  {
    id: 107,
    slug: "white-lace-summer-dress",
    name: "White Lace Summer Dress",
    price: 5900,
    collection: "western-dress",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory White", hex: "#F7F3EA" }
    ],
    fabric: "Lace",
    description: "Romantic imported guipure lace midi dress with scalloped hem, lined for comfort and timeless daytime sophistication.",
    images: {
      front: "images/products/white-lace-summer-front.jpg",
      back: "images/products/white-lace-summer-front.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: true,
    newArrival: false,
    inStock: true,
    dateAdded: "2026-11-12"
  },
  {
    id: 108,
    slug: "maroon-velvet-winter-dress",
    name: "Maroon Velvet Winter Dress",
    price: 7400,
    oldPrice: 8800,
    collection: "winter-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Royal Maroon", hex: "#5A0A1A" },
      { name: "Midnight Navy", hex: "#1C2841" }
    ],
    fabric: "Velvet",
    description: "Plush imported silk-velvet winter dress in SAHIRAH's signature maroon, tailored with full sleeves and a graceful flared skirt.",
    images: {
      front: "images/products/maroon-velvet-winter-front.jpg",
      back: "images/products/navy-satin-midi-front.jpg",
      fabric: "images/products/fabric-embroidery-detail.jpg"
    },
    bestSeller: true,
    newArrival: true,
    inStock: true,
    dateAdded: "2026-11-29"
  }
];

window.SAH_STORIES = [
  {
    id: 1,
    title: "Crimson Evening Twirl",
    avatar: "images/logo/logo-maroon.webp",
    image: "images/stories/story-1-red-twirl.jpg",
    video: "",
    productSlug: "red-georgette-party-dress"
  },
  {
    id: 2,
    title: "Emerald Silk Elegance",
    avatar: "images/logo/logo-maroon.webp",
    image: "images/stories/story-2-emerald-twirl.jpg",
    video: "",
    productSlug: "emerald-green-embroidered-salwar-kameez"
  },
  {
    id: 3,
    title: "Midnight Satin Glow",
    avatar: "images/logo/logo-maroon.webp",
    image: "images/stories/story-3-navy-twirl.jpg",
    video: "",
    productSlug: "black-satin-evening-gown"
  },
  {
    id: 4,
    title: "Golden Linen Breeze",
    avatar: "images/logo/logo-maroon.webp",
    image: "images/stories/story-4-mustard-twirl.jpg",
    video: "",
    productSlug: "mustard-yellow-linen-midi-dress"
  },
  {
    id: 5,
    title: "Blush Chiffon Dream",
    avatar: "images/logo/logo-maroon.webp",
    image: "images/stories/story-5-pink-twirl.jpg",
    video: "",
    productSlug: "floral-chiffon-maxi-dress"
  }
];


window.SAH_PRODUCTS.push(...window.SAH_COMING_SOON);

// Default extended fields for all products
(window.SAH_PRODUCTS || []).forEach((p, idx) => {
  p.sku = p.sku || ("SAH-" + (1001 + idx));
  p.stockCount = p.stockCount || (idx % 3 === 0 ? 3 : 8);
  p.fit = p.fit || "Tailored A-Line Fit";
  p.length = p.length || "Full / Midi Length";
  p.care = p.care || "Dry clean or gentle cold hand wash. Steam iron on low.";
  p.modelInfo = p.modelInfo || "Model is 5'7\" wearing size M.";
});

// Easy-to-edit FAQ list (used on product.html + FAQPage JSON-LD)
window.SAH_FAQ = [
  { q: "How do I place an order?", a: "Select your size and color, click ORDER NOW, fill in your delivery address and phone number, and confirm. Pay a 50% advance by bKash, Nagad or bank transfer and enter the Transaction ID." },
  { q: "How much advance do I pay?", a: "50% of the product price in advance. The remaining amount and delivery charge are paid when you receive the parcel." },
  { q: "What is the delivery time and charge?", a: "Inside Dhaka: 1-2 business days (৳ 80). Outside Dhaka: 3-5 business days (৳ 130)." },
  { q: "Can I exchange or return if the size doesn't fit?", a: "Yes, we offer an easy 7-day size exchange if the dress is unworn with tags attached. Just message us on WhatsApp." },
  { q: "How do I choose my size?", a: "Click the 'Size Guide' link above the size buttons to check exact bust, waist, and hip measurements, or WhatsApp us for help." },
  { q: "Are the colors the same as the photos?", a: "Yes, we photograph our imported dresses in natural light. Slight screen brightness differences may occur." },
  { q: "How should I wash and care for the dress?", a: "We recommend dry cleaning or a gentle cold hand wash with mild detergent, and steaming on low heat." },
  { q: "How can I contact SAHIRAH?", a: "You can reach us anytime via the WhatsApp button, our Contact page, or by emailing hello@sahirah.com." }
];
