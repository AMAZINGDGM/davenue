// ============================================================
// DAVENUE — Product Catalog
// Edit this file to manage your store products
// ============================================================
//
// ✅ HOW TO ADD A NEW PRODUCT:
//    1. Copy one of the product objects below
//    2. Change the id, name, slug (URL), and all fields
//    3. Set shopeeUrl to the specific Shopee product listing link
//    4. Set image to "/products/your-image-name.png" and place the file in /public/products/
//    5. Set isFeatured: true if you want it on the homepage
//    6. Set isPreloved: true for secondhand items, and fill defectsOrNotes honestly
//
// ✅ PRODUCT IMAGE FILES:
//    Place product images at: public/products/product-1.png, product-2.png, etc.
//    Recommended size: 800×600px minimum, PNG or JPG
//    Images will display at 4:3 ratio in product cards
//
// ✅ SHOPEE LINKS:
//    Main store: https://id.shp.ee/zPWKvcQz
//    Per-product: get the link from your Shopee seller dashboard → Share product
//
// ✅ PRICE FORMAT:
//    Use whole numbers in IDR — e.g. price: 249000 displays as Rp249.000
//    Use originalPrice for the crossed-out "before" price
// ============================================================

export type ProductCategory =
  | "Fragrance"
  | "Preloved Finds"
  | "Tech & Accessories"
  | "Style Essentials"
  | "Limited Deals";

export type ProductCondition =
  | "New"
  | "Preloved — Like New"
  | "Preloved — Good"
  | "Preloved — Fair";

export type StockStatus = "In Stock" | "Low Stock" | "Sold Out";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number; // in IDR, e.g. 99000
  originalPrice?: number; // optional, for showing discount
  image: string; // path: /images/products/filename.jpg or placeholder
  gallery: string[]; // array of image paths
  condition: ProductCondition;
  conditionDescription: string; // brief honest condition note
  shortDescription: string; // shown on product card
  fullDescription: string; // shown on product detail page
  productHighlights: string[]; // bullet points
  defectsOrNotes?: string[]; // IMPORTANT: be honest for preloved items
  sizeOrSpec?: Record<string, string>; // key-value pairs
  stockStatus: StockStatus;
  shopeeUrl: string; // EDIT: Replace with real product Shopee link
  tags: string[]; // for search/filter
  recommendationTags: string[]; // for Davenue Finder quiz matching
  isPreloved: boolean;
  isFeatured: boolean;
}

// ============================================================
// PRODUCT DATA — 12 Sample Products
// EDIT: Replace placeholder data with your real products
// ============================================================

export const products: Product[] = [
  // ──────────────────────────────────────────────
  // FRAGRANCE (3 products)
  // ──────────────────────────────────────────────
  {
    id: "frag-001",
    name: "Maison Noir Intense EDP",
    slug: "maison-noir-intense-edp",
    category: "Fragrance",
    price: 249000,
    originalPrice: 350000,
    // EDIT: Place your product image at public/products/product-1.png
    image: "/products/product-1.png",
    gallery: [
      "/products/product-1.png",
      "/products/product-1b.png",
    ],
    condition: "New",
    conditionDescription: "Brand new, sealed in original packaging.",
    shortDescription:
      "A bold, smoky aromatic EDP with cedarwood, black pepper, and amber. Long-lasting projection, 8–10 hours.",
    fullDescription:
      "Maison Noir Intense is a statement fragrance for those who command attention. Opening with sharp black pepper and bergamot, the heart reveals dark cedarwood and incense, settling into a warm amber and musk base. Projection is strong for the first 4 hours, then becomes a comfortable skin scent. Perfect for evening occasions, office settings, or whenever you want to leave an impression.",
    productHighlights: [
      "Long-lasting: 8–10 hours on skin",
      "Projection: Moderate to strong",
      "Best for: Evening, date night, professional settings",
      "Volume: 50ml EDP",
      "Notes: Black Pepper, Bergamot / Cedarwood, Incense / Amber, Musk",
    ],
    sizeOrSpec: {
      Volume: "50ml",
      Concentration: "Eau de Parfum (EDP)",
      "Top Notes": "Black Pepper, Bergamot",
      "Heart Notes": "Cedarwood, Incense",
      "Base Notes": "Amber, Musk",
      Longevity: "8–10 hours",
      Projection: "Moderate–Strong",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["fragrance", "edp", "smoky", "amber", "dark", "masculine", "evening"],
    recommendationTags: ["fragrance", "premium", "style", "mid-range", "bold"],
    isPreloved: false,
    isFeatured: true,
  },
  {
    id: "frag-002",
    name: "Aqua Lumiere Fresh EDT",
    slug: "aqua-lumiere-fresh-edt",
    category: "Fragrance",
    price: 149000,
    originalPrice: 200000,
    // EDIT: Place your product image at public/products/product-2.png
    image: "/products/product-2.png",
    gallery: ["/products/product-2.png"],
    condition: "New",
    conditionDescription: "Brand new, unsealed for testing but never used.",
    shortDescription:
      "A clean, fresh citrus EDT with aquatic and light woody notes. Everyday signature scent.",
    fullDescription:
      "Aqua Lumiere is your daily companion — a crisp, refreshing blend that feels clean and effortless. The opening burst of citrus and sea breeze gives you an instant fresh feeling, while the light woody drydown keeps it grounded and masculine. Ideal for daily wear, gym sessions, or casual outings. Light and approachable without being forgettable.",
    productHighlights: [
      "Everyday-friendly, office to outdoors",
      "Volume: 100ml EDT",
      "Notes: Lemon, Sea Breeze / White Tea, Iris / Sandalwood, Vetiver",
      "Longevity: 4–6 hours",
      "Excellent value for daily wear",
    ],
    sizeOrSpec: {
      Volume: "100ml",
      Concentration: "Eau de Toilette (EDT)",
      "Top Notes": "Lemon, Sea Breeze",
      "Heart Notes": "White Tea, Iris",
      "Base Notes": "Sandalwood, Vetiver",
      Longevity: "4–6 hours",
      Projection: "Light–Moderate",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["fragrance", "edt", "fresh", "clean", "daily", "light", "aquatic"],
    recommendationTags: ["fragrance", "minimal", "function", "budget", "clean"],
    isPreloved: false,
    isFeatured: false,
  },
  {
    id: "frag-003",
    name: "Oud Royale Extrait",
    slug: "oud-royale-extrait",
    category: "Fragrance",
    price: 399000,
    originalPrice: undefined,
    // EDIT: Place your product image at public/products/product-3.png
    image: "/products/product-3.png",
    gallery: ["/products/product-3.png"],
    condition: "New",
    conditionDescription: "Brand new, sealed in original luxury packaging.",
    shortDescription:
      "A rich, royal oud extrait de parfum with rose and saffron. The ultimate luxury statement.",
    fullDescription:
      "Oud Royale Extrait is Davenue's most luxurious fragrance offering. Pure oud resin, precious saffron, and Bulgarian rose come together in a rich, complex composition that is both bold and refined. This is a fragrance for those who appreciate true craftsmanship and want to make a lasting statement. One spray is all you need — it will stay with you all day and into the night.",
    productHighlights: [
      "Extrait concentration — extreme longevity",
      "12–16+ hours on skin, projects all day",
      "Volume: 30ml Extrait de Parfum",
      "Notes: Saffron, Rose / Oud, Incense / Amber Resin, Sandalwood",
      "Premium gift-worthy packaging",
    ],
    sizeOrSpec: {
      Volume: "30ml",
      Concentration: "Extrait de Parfum",
      "Top Notes": "Saffron",
      "Heart Notes": "Rose, Oud",
      "Base Notes": "Amber Resin, Sandalwood",
      Longevity: "12–16+ hours",
      Projection: "Strong",
    },
    stockStatus: "Low Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["fragrance", "oud", "extrait", "luxury", "rose", "saffron", "premium", "gift"],
    recommendationTags: ["fragrance", "premium", "brand", "style", "bold", "gift"],
    isPreloved: false,
    isFeatured: true,
  },

  // ──────────────────────────────────────────────
  // PRELOVED FINDS (3 products)
  // ──────────────────────────────────────────────
  {
    id: "pre-001",
    name: "Sony WH-1000XM4 Headphones",
    slug: "sony-wh1000xm4-headphones",
    category: "Preloved Finds",
    price: 1299000,
    originalPrice: 3500000,
    // EDIT: Place your product image at public/products/product-4.png
    image: "/products/product-4.png",
    gallery: [
      "/products/product-4.png",
      "/products/product-4b.png",
    ],
    condition: "Preloved — Good",
    conditionDescription:
      "Used approximately 6 months. ANC and audio fully functional. Small cosmetic scratches on headband — visible on close inspection. Comes with original case and USB-C cable.",
    shortDescription:
      "Industry-leading ANC headphones, fully functional. Minor cosmetic scratches only. Great deal at nearly 63% off retail.",
    fullDescription:
      "The Sony WH-1000XM4 is still one of the best noise-cancelling headphones available. This unit was personally used for approximately 6 months and has been well-maintained. Active Noise Cancellation works perfectly, Bluetooth connectivity is stable, and audio quality remains outstanding. There are minor cosmetic scratches on the top of the headband from regular use — these do not affect performance in any way. Battery health is excellent (holds 90%+ charge). Comes with original carrying case and USB-C cable.",
    productHighlights: [
      "ANC: Fully functional — industry-leading noise cancellation",
      "Audio: All drivers working perfectly, crisp highs and deep bass",
      "Battery: Excellent health, holds full charge",
      "Connectivity: Bluetooth 5.0, stable connection",
      "Includes: Original case + USB-C charging cable",
    ],
    defectsOrNotes: [
      "Minor cosmetic scratches on the top of headband — does not affect function",
      "No original box (sold separately)",
      "Earpads show light wear, still comfortable",
    ],
    sizeOrSpec: {
      Model: "Sony WH-1000XM4",
      Color: "Black",
      Connection: "Bluetooth 5.0 / 3.5mm",
      "Battery Life": "30 hours (ANC on)",
      "Charging Port": "USB-C",
      "Includes in Box": "Headphones, carrying case, USB-C cable",
      Condition: "Preloved — Good",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["preloved", "headphones", "sony", "anc", "tech", "audio", "bluetooth"],
    recommendationTags: ["tech", "function", "affordable", "preloved", "unique"],
    isPreloved: true,
    isFeatured: true,
  },
  {
    id: "pre-002",
    name: "Apple AirPods (Right Side Only)",
    slug: "apple-airpods-right-side",
    category: "Preloved Finds",
    price: 199000,
    originalPrice: undefined,
    // EDIT: Place your product image at public/products/product-5.png
    image: "/products/product-5.png",
    gallery: ["/products/product-5.png"],
    condition: "Preloved — Fair",
    conditionDescription:
      "Right earbud only — left earbud does not work. Ideal as a spare or replacement for someone who lost their right AirPod.",
    shortDescription:
      "Right AirPod only — left earbud does not work. Honestly listed. Perfect spare for someone missing the right side.",
    fullDescription:
      "This listing is for the right AirPod only. The left earbud does not function (no audio output). We are listing this honestly so you know exactly what you are buying. The right earbud pairs normally with iPhone and works perfectly. The charging case is included and charges the right earbud correctly. This is ideal if you lost your right AirPod or need a functional spare. We believe in full transparency — you deserve to know exactly what you are getting.",
    productHighlights: [
      "Right earbud: Fully functional — pairs normally, clear audio",
      "Left earbud: Does NOT work — no audio output",
      "Charging case: Included, charges right earbud correctly",
      "Ideal as: Spare/replacement for lost right AirPod",
    ],
    defectsOrNotes: [
      "⚠️ LEFT EARBUD DOES NOT WORK — no audio output from left side",
      "Right earbud is fully functional",
      "Selling at honest price reflecting the condition",
      "No refund for the listed defect — it is stated clearly",
    ],
    sizeOrSpec: {
      Model: "Apple AirPods (2nd Gen)",
      "What's Included": "Right earbud + charging case",
      "What's NOT Included": "Left earbud (broken)",
      Connectivity: "Bluetooth",
      "Right Earbud Status": "Fully functional",
      "Left Earbud Status": "Does NOT work",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["preloved", "airpods", "apple", "earbud", "spare", "replacement"],
    recommendationTags: ["tech", "affordable", "preloved", "budget", "unique"],
    isPreloved: true,
    isFeatured: false,
  },
  {
    id: "pre-003",
    name: "Fossil Townsman Chronograph Watch",
    slug: "fossil-townsman-chronograph",
    category: "Preloved Finds",
    price: 899000,
    originalPrice: 2100000,
    // EDIT: Place your product image at public/products/product-6.png
    image: "/products/product-6.png",
    gallery: ["/products/product-6.png"],
    condition: "Preloved — Like New",
    conditionDescription:
      "Worn fewer than 10 times. No scratches on glass or case. Original strap in excellent condition. Box and papers included.",
    shortDescription:
      "Fossil Townsman chronograph, barely used. No scratches, full set with box. A luxury-looking timepiece at a fraction of retail.",
    fullDescription:
      "This Fossil Townsman Chronograph has been worn fewer than 10 times and shows virtually no signs of use. The sapphire-style crystal is scratch-free, the case shows no wear marks, and the original brown leather strap is still stiff and unworn. This is an excellent opportunity to own a premium-looking timepiece at a significant discount. Fossil's Townsman line is known for its dress-casual versatility — it works equally well with business attire and smart-casual outfits.",
    productHighlights: [
      "Condition: Worn less than 10 times — virtually like new",
      "Crystal: Scratch-free, clear",
      "Case: No scratches or dents",
      "Strap: Original leather, excellent condition",
      "Includes: Original box + papers",
    ],
    sizeOrSpec: {
      Brand: "Fossil",
      Model: "Townsman Chronograph",
      "Case Material": "Stainless Steel",
      "Case Size": "44mm",
      Strap: "Original Brown Leather",
      Crystal: "Mineral Crystal",
      Movement: "Quartz Chronograph",
      "Water Resistance": "50m",
      Includes: "Original box + papers",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["preloved", "watch", "fossil", "chronograph", "style", "leather", "timepiece"],
    recommendationTags: ["fashion", "style", "premium", "preloved", "brand", "mid-range"],
    isPreloved: true,
    isFeatured: true,
  },

  // ──────────────────────────────────────────────
  // TECH & ACCESSORIES (2 products)
  // ──────────────────────────────────────────────
  {
    id: "tech-001",
    name: "Magnetic Wireless Charger Stand",
    slug: "magnetic-wireless-charger-stand",
    category: "Tech & Accessories",
    price: 129000,
    originalPrice: 180000,
    // EDIT: Place your product image at public/products/product-7.png
    image: "/products/product-7.png",
    gallery: ["/products/product-7.png"],
    condition: "New",
    conditionDescription: "Brand new in retail packaging.",
    shortDescription:
      "15W magnetic wireless charging stand compatible with iPhone MagSafe and Android Qi. Sleek design for your desk.",
    fullDescription:
      "Upgrade your desk setup with this premium magnetic wireless charger. Compatible with MagSafe-enabled iPhones and all Qi-enabled Android devices, it delivers fast 15W wireless charging without the mess of cables. The adjustable viewing angle means you can charge while watching content or video calling. Built with a premium aluminum alloy base that keeps it firmly on your desk.",
    productHighlights: [
      "15W fast wireless charging",
      "MagSafe + Qi compatible",
      "Adjustable viewing angle",
      "Aluminum alloy base — no tipping",
      "LED charging indicator",
      "Cable included",
    ],
    sizeOrSpec: {
      "Max Charging Speed": "15W",
      Compatibility: "MagSafe (iPhone 12+), Qi (Android)",
      "Connector (Power)": "USB-C",
      Material: "Aluminum + ABS",
      Includes: "Charger + USB-C cable",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["tech", "charger", "wireless", "magsafe", "qi", "desk", "accessories"],
    recommendationTags: ["tech", "function", "minimal", "mid-range", "clean"],
    isPreloved: false,
    isFeatured: false,
  },
  {
    id: "tech-002",
    name: "Premium Braided USB-C Cable 3-Pack",
    slug: "premium-braided-usbc-cable-3pack",
    category: "Tech & Accessories",
    price: 89000,
    originalPrice: 120000,
    // EDIT: Place your product image at public/products/product-8.png
    image: "/products/product-8.png",
    gallery: ["/products/product-8.png"],
    condition: "New",
    conditionDescription: "Brand new, sealed.",
    shortDescription:
      "Military-grade nylon braided USB-C cables. 3m, 2m, 1m lengths. 100W PD fast charging. Built to last 25,000+ bends.",
    fullDescription:
      "Stop replacing cheap cables every few months. These military-grade nylon braided USB-C cables are built for longevity and performance. Supporting up to 100W Power Delivery and 10Gbps data transfer, they work with all USB-C devices including MacBooks, Android phones, tablets, and gaming handhelds. The aluminum alloy connectors are reinforced and the braided jacket is rated for 25,000+ bending cycles. Pack includes 1m, 2m, and 3m cables.",
    productHighlights: [
      "3-cable pack: 1m + 2m + 3m",
      "100W Power Delivery fast charging",
      "10Gbps data transfer",
      "25,000+ bend rating — built to last",
      "Military-grade nylon braid",
      "Aluminum alloy connectors",
    ],
    sizeOrSpec: {
      Lengths: "1m, 2m, 3m (3 cables)",
      "Max Power": "100W (PD)",
      "Max Data Speed": "10Gbps",
      "Durability Rating": "25,000+ bends",
      Material: "Nylon braided + aluminum connectors",
      Compatibility: "All USB-C devices",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["tech", "cable", "usb-c", "charging", "accessories", "braided"],
    recommendationTags: ["tech", "function", "budget", "minimal", "clean"],
    isPreloved: false,
    isFeatured: false,
  },

  // ──────────────────────────────────────────────
  // STYLE ESSENTIALS (2 products)
  // ──────────────────────────────────────────────
  {
    id: "style-001",
    name: "Matte Black Slim Wallet",
    slug: "matte-black-slim-wallet",
    category: "Style Essentials",
    price: 119000,
    originalPrice: 160000,
    // EDIT: Place your product image at public/products/product-9.png
    image: "/products/product-9.png",
    gallery: ["/products/product-9.png"],
    condition: "New",
    conditionDescription: "Brand new in premium gift box.",
    shortDescription:
      "Ultra-slim aluminum card holder with RFID blocking. Holds 6 cards + cash. Matte black finish.",
    fullDescription:
      "The Matte Black Slim Wallet is the modern man's upgrade from a bulky traditional wallet. Made from aerospace-grade aluminum with a matte black anodized finish, it is built to last and looks effortlessly premium. RFID blocking technology protects your cards from electronic theft. The elastic band secures your cash, receipts, or extra cards. Slim enough to fit in your front pocket comfortably. Comes in a premium gift box — perfect as a gift.",
    productHighlights: [
      "Holds 6 cards + cash band",
      "RFID blocking — protects card data",
      "Aerospace aluminum — virtually indestructible",
      "Ultra-slim — front pocket friendly",
      "Matte black anodized finish",
      "Comes in premium gift box",
    ],
    sizeOrSpec: {
      Material: "Aerospace Aluminum (Anodized)",
      "Card Capacity": "Up to 6 cards",
      "Cash Band": "Included (elastic)",
      "RFID Blocking": "Yes",
      Dimensions: "85mm × 54mm × 8mm",
      Color: "Matte Black",
      Packaging: "Premium gift box",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["style", "wallet", "minimalist", "rfid", "aluminum", "gift", "everyday"],
    recommendationTags: ["fashion", "minimal", "style", "mid-range", "gift", "clean"],
    isPreloved: false,
    isFeatured: false,
  },
  {
    id: "style-002",
    name: "Luxury Grooming Kit — 5 Pieces",
    slug: "luxury-grooming-kit-5piece",
    category: "Style Essentials",
    price: 189000,
    originalPrice: 250000,
    // EDIT: Place your product image at public/products/product-10.png
    image: "/products/product-10.png",
    gallery: ["/products/product-10.png"],
    condition: "New",
    conditionDescription: "Brand new, fully sealed in luxury travel case.",
    shortDescription:
      "5-piece premium grooming kit: nail clipper, scissors, tweezers, file, and pusher. Stainless steel in luxury travel case.",
    fullDescription:
      "Look sharp, feel sharp. This 5-piece luxury grooming kit contains everything a man needs to maintain his appearance with precision and style. All tools are crafted from premium stainless steel for durability and hygiene. The set includes a sharp nail clipper, grooming scissors, eyebrow/beard tweezers, a nail file, and a cuticle pusher — all stored in a sleek matte black faux leather travel case. Compact enough to take anywhere.",
    productHighlights: [
      "5 premium tools: clipper, scissors, tweezers, file, pusher",
      "Premium stainless steel — rust resistant",
      "Matte black luxury travel case included",
      "Compact — fits in any bag",
      "Perfect as a gift or personal upgrade",
    ],
    sizeOrSpec: {
      Contents: "Nail clipper, scissors, tweezers, nail file, cuticle pusher",
      Material: "Premium stainless steel",
      Case: "Matte black faux leather",
      Dimensions: "12cm × 7cm × 3cm (case)",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["style", "grooming", "kit", "stainless", "travel", "gift", "men"],
    recommendationTags: ["fashion", "minimal", "function", "mid-range", "gift", "clean"],
    isPreloved: false,
    isFeatured: false,
  },

  // ──────────────────────────────────────────────
  // LIMITED DEALS (2 products)
  // ──────────────────────────────────────────────
  {
    id: "deal-001",
    name: "Portable Mini Projector — 200 ANSI",
    slug: "portable-mini-projector-200ansi",
    category: "Limited Deals",
    price: 699000,
    originalPrice: 1200000,
    // EDIT: Place your product image at public/products/product-11.png
    image: "/products/product-11.png",
    gallery: ["/products/product-11.png"],
    condition: "New",
    conditionDescription: "Brand new, sealed in original retail box.",
    shortDescription:
      "Portable 200 ANSI LED projector. HDMI + USB + Bluetooth. 120-inch screen support. Perfect for movie nights.",
    fullDescription:
      "Turn any wall into a cinematic experience. This compact 200 ANSI lumens LED projector delivers a bright, vibrant image up to 120 inches. Connect via HDMI for your laptop or gaming console, USB for media playback, or stream wirelessly via Bluetooth audio. Built-in speaker included. Auto keystone correction makes setup easy. Compact enough to take on trips. Limited stock at this price — grab it before it's gone.",
    productHighlights: [
      "200 ANSI lumens — bright enough for dark rooms",
      "Up to 120-inch projection",
      "HDMI + USB + Bluetooth connectivity",
      "Built-in speaker",
      "Auto keystone correction",
      "LED lamp: 30,000+ hours life",
      "Compact and portable",
    ],
    defectsOrNotes: undefined,
    sizeOrSpec: {
      Brightness: "200 ANSI lumens",
      "Max Screen Size": "120 inches",
      Resolution: "1080p input supported (native 480p)",
      Connectivity: "HDMI, USB, Bluetooth",
      "Lamp Life": "30,000+ hours",
      "Built-in Speaker": "Yes",
      Power: "DC adapter (included)",
    },
    stockStatus: "Low Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["tech", "projector", "portable", "movie", "entertainment", "limited", "deal"],
    recommendationTags: ["tech", "function", "affordable", "unique", "premium"],
    isPreloved: false,
    isFeatured: true,
  },
  {
    id: "deal-002",
    name: "Smart RGB Desk Lamp with Wireless Charger",
    slug: "smart-rgb-desk-lamp-wireless-charger",
    category: "Limited Deals",
    price: 229000,
    originalPrice: 380000,
    // EDIT: Place your product image at public/products/product-12.png
    image: "/products/product-12.png",
    gallery: ["/products/product-12.png"],
    condition: "New",
    conditionDescription: "Brand new, sealed.",
    shortDescription:
      "Premium RGB desk lamp with built-in 10W wireless charger. Touch dimmer, 7 colors, USB port, flexible neck.",
    fullDescription:
      "The Smart RGB Desk Lamp is the ultimate desk upgrade — elegant, functional, and efficient. The flexible gooseneck arm positions the light exactly where you need it. Touch the base to cycle through 7 colors (warm white, cool white, daylight, red, green, blue, purple) and adjust brightness. The built-in 10W wireless charging pad keeps your phone topped up. Plus a USB-A port for charging a second device simultaneously. Perfect for work from home setups, gaming desks, or any modern workspace.",
    productHighlights: [
      "7 RGB color modes + white light",
      "Touch-sensitive dimmer control",
      "Built-in 10W wireless charging pad",
      "USB-A port for second device",
      "Flexible 360° gooseneck arm",
      "Eye-care flicker-free light",
    ],
    sizeOrSpec: {
      Colors: "7 modes (RGB + White variants)",
      "Wireless Charging": "10W Qi",
      "USB Port": "USB-A (5W output)",
      "Arm Type": "Flexible gooseneck (360°)",
      "Light Type": "LED, flicker-free",
      Power: "USB-C adapter included",
    },
    stockStatus: "In Stock",
    // EDIT: Replace with real Shopee product link
    shopeeUrl: "https://id.shp.ee/zPWKvcQz",
    tags: ["tech", "lamp", "rgb", "desk", "wireless", "charger", "accessories", "deal"],
    recommendationTags: ["tech", "function", "mid-range", "minimal", "unique"],
    isPreloved: false,
    isFeatured: false,
  },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export const ALL_CATEGORIES: ProductCategory[] = [
  "Fragrance",
  "Preloved Finds",
  "Tech & Accessories",
  "Style Essentials",
  "Limited Deals",
];
