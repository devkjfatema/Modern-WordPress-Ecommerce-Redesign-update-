(() => {
  // js/icons.js
  var ICON_PATHS = {
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    hammer: '<path d="m15 12-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>',
    ruler: '<path d="M21.3 15.9 8.7 3.3c-.4-.4-1-.4-1.4 0l-4 4c-.4.4-.4 1 0 1.4l12.6 12.6c.4.4 1 .4 1.4 0l4-4c.4-.4.4-1 0-1.4Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    slidersHorizontal: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    checkCircle: '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.633 1.6l-.467.355a1 1 0 0 0-.302 1.214 14.1 14.1 0 0 0 6.234 6.4Z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'
  };
  function icon(name, size = 18, extraClass = "") {
    const path = ICON_PATHS[name] || "";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${extraClass}">${path}</svg>`;
  }

  // js/cart.js
  var lines = [];
  var listeners = /* @__PURE__ */ new Set();
  function notify() {
    listeners.forEach((fn) => fn());
  }
  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  function getLines() {
    return lines;
  }
  function add(product, finish, size, qty = 1) {
    const key = `${product.id}-${finish}-${size.label}`;
    const existing = lines.find((l) => l.key === key);
    if (existing) {
      lines = lines.map((l) => l.key === key ? { ...l, qty: l.qty + qty } : l);
    } else {
      lines = [...lines, {
        key,
        product,
        finish,
        size,
        qty,
        unitPrice: size.salePrice,
        originalUnitPrice: size.originalPrice
      }];
    }
    notify();
  }
  function updateQty(key, qty) {
    lines = lines.map((l) => l.key === key ? { ...l, qty: Math.max(1, qty) } : l);
    notify();
  }
  function remove(key) {
    lines = lines.filter((l) => l.key !== key);
    notify();
  }
  function clear() {
    lines = [];
    notify();
  }
  function getCount() {
    return lines.reduce((s, l) => s + l.qty, 0);
  }
  function getSubtotal() {
    return lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
  }
  function getOriginalSubtotal() {
    return lines.reduce((s, l) => s + l.qty * l.originalUnitPrice, 0);
  }
  function getTotalSavings() {
    return getOriginalSubtotal() - getSubtotal();
  }

  // js/layout.js
  var LOGO = "./assets/logo_500-removebg-preview.png";
  var NAV = [
    { label: "Collections", to: "/category" },
    { label: "White Shaker", to: "/category?c=white-shaker" },
    { label: "Navy Shaker", to: "/category?c=navy-shaker" },
    { label: "Free Quote", to: "/quote" }
  ];
  function currentPath() {
    const hash = location.hash.slice(1) || "/";
    return hash.split("?")[0] || "/";
  }
  function navLinkHtml(n, isMobile) {
    const activePath = currentPath();
    const linkPath = n.to.split("?")[0];
    const isActive = activePath === linkPath && (linkPath !== "/category" || location.hash.includes(n.to.split("?")[1] || "\0"));
    const active = activePath === linkPath;
    if (isMobile) {
      return `<a href="#${n.to}" class="py-3 text-sm uppercase tracking-widest text-white/80 border-b border-white/5">${n.label}</a>`;
    }
    return `<a href="#${n.to}" class="text-xs uppercase tracking-widest transition-colors ${active ? "text-brass" : "text-white/70 hover:text-white"}">${n.label}</a>`;
  }
  function renderHeader() {
    const count = getCount();
    return `
  <header id="site-header" class="sticky top-0 z-50 transition-all duration-500 bg-transparent py-5">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
      <div class="flex items-center gap-8">
        <a href="#/" class="flex items-center" aria-label="Temima Cabinets home">
          <img src="${LOGO}" alt="Temima Cabinets" class="h-11 w-auto brightness-0 invert" />
        </a>
        <nav class="hidden items-center gap-7 lg:flex" id="nav-desktop">
          ${NAV.map((n) => navLinkHtml(n, false)).join("")}
        </nav>
      </div>
      <div class="flex items-center gap-5">
        <button aria-label="Search" class="hidden text-white/70 hover:text-brass transition-colors sm:block">
          ${icon("search", 18)}
        </button>
        <a href="#/cart" class="relative text-white/80 hover:text-brass transition-colors" aria-label="Cart, ${count} items">
          ${icon("shoppingBag", 20)}
          <span id="cart-count-badge" class="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[10px] font-semibold text-ink ${count > 0 ? "" : "hidden"}">${count}</span>
        </a>
        <button id="mobile-menu-toggle" class="lg:hidden text-white" aria-label="Toggle menu" aria-expanded="false">
          ${icon("menu", 22, "menu-icon")}
          ${icon("x", 22, "x-icon hidden")}
        </button>
      </div>
    </div>
    <nav id="nav-mobile" class="mobile-nav lg:hidden">
      <div class="mx-auto max-w-7xl px-5 pt-4 pb-2 flex flex-col gap-1">
        ${NAV.map((n) => navLinkHtml(n, true)).join("")}
      </div>
    </nav>
  </header>`;
  }
  function renderFooter() {
    const footerCol = (title, links) => `
    <div>
      <h4 class="text-xs uppercase tracking-luxe text-brass">${title}</h4>
      <ul class="mt-5 space-y-3">
        ${links.map(([label, to]) => `<li><a href="#${to}" class="text-sm text-muted hover:text-white transition-colors">${label}</a></li>`).join("")}
      </ul>
    </div>`;
    return `
  <footer class="border-t border-white/5 bg-navy">
    <div class="mx-auto max-w-7xl px-5 md:px-8 py-16">
      <div class="grid gap-12 md:grid-cols-4">
        <div class="md:col-span-1">
          <img src="${LOGO}" alt="Temima Cabinets" class="h-12 w-auto brightness-0 invert" />
          <p class="mt-5 text-sm leading-relaxed text-muted">
            Bespoke cabinetry, hand-built for the homes that deserve it. Designed with you, crafted for a lifetime.
          </p>
        </div>
        ${footerCol("Explore", [
      ["All Collections", "/category"],
      ["White Shaker", "/category?c=white-shaker"],
      ["Navy Shaker", "/category?c=navy-shaker"],
      ["Modern Shaker", "/category?c=modern-shaker"]
    ])}
        ${footerCol("Company", [
      ["Our Craft", "/"],
      ["Get a Free Quote", "/quote"],
      ["Showrooms", "/"],
      ["Contact", "/quote"]
    ])}
        <div>
          <h4 class="text-xs uppercase tracking-luxe text-brass">Newsletter</h4>
          <p class="mt-5 text-sm text-muted">Design inspiration & new collections, monthly.</p>
          <form id="newsletter-form" class="mt-4 flex border-b border-white/15 focus-within:border-brass transition-colors">
            <input type="email" required placeholder="Email address" aria-label="Email address"
              class="flex-1 bg-transparent py-2 text-sm text-white placeholder:text-muted/70 focus:outline-none" />
            <button aria-label="Subscribe" class="text-brass hover:text-brass-soft">${icon("arrowRight", 18)}</button>
          </form>
          <div class="mt-6 flex gap-4">
            <a href="#" aria-label="Instagram" class="text-muted hover:text-brass transition-colors">${icon("instagram", 18)}</a>
            <a href="#" aria-label="Facebook" class="text-muted hover:text-brass transition-colors">${icon("facebook", 18)}</a>
          </div>
        </div>
      </div>
      <div class="mt-14 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Temima Cabinets. All rights reserved.</p>
        <div class="flex gap-6">
          <a href="#" class="hover:text-white">Privacy</a>
          <a href="#" class="hover:text-white">Terms</a>
          <a href="#" class="hover:text-white">Trade Program</a>
        </div>
      </div>
    </div>
  </footer>`;
  }
  var unsubscribeCart = null;
  function mountHeader() {
    if (unsubscribeCart) {
      unsubscribeCart();
      unsubscribeCart = null;
    }
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("nav-mobile");
    const menuIcon = toggle.querySelector(".menu-icon");
    const xIcon = toggle.querySelector(".x-icon");
    const onScroll = () => {
      const scrolled = window.scrollY > 20;
      header.classList.toggle("bg-ink/95", scrolled);
      header.classList.toggle("backdrop-blur", scrolled);
      header.classList.toggle("border-b", scrolled);
      header.classList.toggle("border-white/5", scrolled);
      header.classList.toggle("py-3", scrolled);
      header.classList.toggle("bg-transparent", !scrolled);
      header.classList.toggle("py-5", !scrolled);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      menuIcon.classList.toggle("hidden", open);
      xIcon.classList.toggle("hidden", !open);
    });
    const closeMobileNav = () => {
      mobileNav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      menuIcon.classList.remove("hidden");
      xIcon.classList.add("hidden");
    };
    window.addEventListener("hashchange", closeMobileNav);
    unsubscribeCart = subscribe(() => {
      const count = getCount();
      const badge = document.getElementById("cart-count-badge");
      if (badge) {
        badge.textContent = String(count);
        badge.classList.toggle("hidden", count === 0);
      }
    });
  }
  function mountFooter() {
    const form = document.getElementById("newsletter-form");
    if (form) form.addEventListener("submit", (e) => e.preventDefault());
  }

  // js/catalog.js
  var HERO = "./assets/a699404b-fd47-486a-95b6-103525eb5049.jpg";
  var SHAKER = "./assets/6208e4da-f80d-4c13-becf-ea45a55104c5.jpg";
  var MODERN = "./assets/fd96175b-fd7a-49d9-8d02-5fa8c0ac54b7.jpg";
  var CRAFT = "./assets/c6729bff-ecd5-47d8-91cd-c10e766f6f33.jpg";
  var PRODUCT = "./assets/bcc2078b-436e-409b-9d54-47dcac50a13e.jpg";
  var IMAGES = { HERO, SHAKER, MODERN, CRAFT, PRODUCT };
  var collections = [
    { slug: "white-shaker", name: "White Shaker", tagline: "Timeless painted solid-wood cabinetry", image: SHAKER },
    { slug: "navy-shaker", name: "Navy Shaker", tagline: "Deep, refined traditional craftsmanship", image: HERO },
    { slug: "modern-shaker", name: "Modern Shaker", tagline: "Clean lines with enduring character", image: MODERN }
  ];
  var WHITE_FINISHES = [
    { name: "White Shaker", hex: "#e8e2d6" },
    { name: "Pearl White", hex: "#f3f0e9" },
    { name: "Warm Gray", hex: "#9b9b94" }
  ];
  var NAVY_FINISHES = [
    { name: "Navy Shaker", hex: "#1e2a44" },
    { name: "Graphite", hex: "#2f333a" },
    { name: "White Shaker", hex: "#e8e2d6" }
  ];
  var products = [
    {
      id: "p1",
      slug: "white-shaker-06-09-spice-rack",
      name: 'White Shaker 06"\u201309" Spice Rack',
      collection: "white-shaker",
      style: "Spice Rack",
      subcategory: "Cabinet Accessories",
      material: "Solid Wood Construction",
      priceFrom: 119,
      image: PRODUCT,
      images: [PRODUCT, HERO, SHAKER],
      blurb: "A made-to-fit pull-out spice rack in a crisp White Shaker finish, designed to make every inch of your cabinet work beautifully.",
      finishes: WHITE_FINISHES,
      sizes: [
        { label: '06" wide', salePrice: 119, originalPrice: 149, stock: 100 },
        { label: '09" wide', salePrice: 139, originalPrice: 169, stock: 100 }
      ],
      featured: true,
      specs: [
        { label: "Construction", value: "Solid maple wood" },
        { label: "Width options", value: '06" or 09"' },
        { label: "Finish", value: "Factory-applied White Shaker" },
        { label: "Installation", value: "Standard cabinet mounting" }
      ]
    },
    {
      id: "p2",
      slug: "white-shaker-12-15-base-cabinet",
      name: 'White Shaker 12"\u201315" Base Cabinet',
      collection: "white-shaker",
      style: "Base Cabinet",
      subcategory: "Base Cabinets",
      material: "Solid Wood Construction",
      priceFrom: 299,
      image: SHAKER,
      images: [SHAKER, HERO, PRODUCT],
      blurb: "A hardworking White Shaker base cabinet with a solid wood face frame, full-extension drawers, and adaptable storage.",
      finishes: WHITE_FINISHES,
      sizes: [
        { label: '12" wide', salePrice: 299, originalPrice: 369, stock: 100 },
        { label: '15" wide', salePrice: 339, originalPrice: 419, stock: 100 }
      ],
      featured: true,
      specs: [
        { label: "Construction", value: "Solid wood face frame" },
        { label: "Width options", value: '12" or 15"' },
        { label: "Hardware", value: "Soft-close concealed hinges" },
        { label: "Certification", value: "CARB2 compliant" }
      ]
    },
    {
      id: "p3",
      slug: "white-shaker-18-21-pantry-cabinet",
      name: 'White Shaker 18"\u201321" Pantry Cabinet',
      collection: "white-shaker",
      style: "Pantry Cabinet",
      subcategory: "Tall Cabinets",
      material: "Solid Wood Construction",
      priceFrom: 489,
      image: MODERN,
      images: [MODERN, HERO, PRODUCT],
      blurb: "A generous full-height pantry cabinet in White Shaker, built to bring refined storage and order to the busiest kitchens.",
      finishes: WHITE_FINISHES,
      sizes: [
        { label: '18" wide', salePrice: 489, originalPrice: 599, stock: 100 },
        { label: '21" wide', salePrice: 539, originalPrice: 659, stock: 100 }
      ],
      featured: true,
      specs: [
        { label: "Construction", value: "All-plywood cabinet box" },
        { label: "Width options", value: '18" or 21"' },
        { label: "Shelving", value: 'Adjustable 3/4" shelves' },
        { label: "Certification", value: "CARB2 compliant" }
      ]
    },
    {
      id: "p4",
      slug: "white-shaker-24-30-wall-cabinet",
      name: 'White Shaker 24"\u201330" Wall Cabinet',
      collection: "white-shaker",
      style: "Wall Cabinet",
      subcategory: "Wall Cabinets",
      material: "Solid Wood Construction",
      priceFrom: 259,
      image: HERO,
      images: [HERO, SHAKER, PRODUCT],
      blurb: "A classic upper cabinet with a quiet, precision-fitted door and flexible interior shelving in the White Shaker collection.",
      finishes: WHITE_FINISHES,
      sizes: [
        { label: '24" wide', salePrice: 259, originalPrice: 319, stock: 100 },
        { label: '30" wide', salePrice: 319, originalPrice: 389, stock: 100 }
      ],
      specs: [
        { label: "Construction", value: "All-plywood cabinet box" },
        { label: "Width options", value: '24" or 30"' },
        { label: "Door style", value: "Five-piece Shaker door" },
        { label: "Hardware", value: "Soft-close concealed hinges" }
      ]
    },
    {
      id: "p5",
      slug: "navy-shaker-30-36-sink-base",
      name: 'Navy Shaker 30"\u201336" Sink Base',
      collection: "navy-shaker",
      style: "Sink Base",
      subcategory: "Base Cabinets",
      material: "Solid Wood Construction",
      priceFrom: 399,
      image: PRODUCT,
      images: [PRODUCT, MODERN, HERO],
      blurb: "A rich Navy Shaker sink base with a ready-to-fit open top and the quiet confidence of solid wood construction.",
      finishes: NAVY_FINISHES,
      sizes: [
        { label: '30" wide', salePrice: 399, originalPrice: 489, stock: 100 },
        { label: '36" wide', salePrice: 459, originalPrice: 559, stock: 100 }
      ],
      specs: [
        { label: "Construction", value: "Solid wood face frame" },
        { label: "Width options", value: '30" or 36"' },
        { label: "Opening", value: "Standard sink cutout ready" },
        { label: "Certification", value: "CARB2 compliant" }
      ]
    },
    {
      id: "p6",
      slug: "modern-shaker-36-42-lazy-susan",
      name: 'Modern Shaker 36"\u201342" Lazy Susan',
      collection: "modern-shaker",
      style: "Corner Cabinet",
      subcategory: "Base Cabinets",
      material: "Solid Wood Construction",
      priceFrom: 429,
      image: SHAKER,
      images: [SHAKER, PRODUCT, HERO],
      blurb: "A corner cabinet engineered to make the most of your kitchen footprint, finished in the clean, architectural Modern Shaker collection.",
      finishes: NAVY_FINISHES,
      sizes: [
        { label: '36" wide', salePrice: 429, originalPrice: 519, stock: 100 },
        { label: '42" wide', salePrice: 499, originalPrice: 609, stock: 100 }
      ],
      specs: [
        { label: "Construction", value: "All-plywood cabinet box" },
        { label: "Width options", value: '36" or 42"' },
        { label: "Interior", value: "Two rotating shelves" },
        { label: "Hardware", value: "Soft-close door hinges" }
      ]
    }
  ];
  function getProduct(slug) {
    return products.find((p) => p.slug === slug);
  }
  function formatPrice(n) {
    return "$" + n.toLocaleString("en-US");
  }
  function savings(originalPrice, salePrice) {
    return originalPrice - salePrice;
  }

  // js/components.js
  var BASE_BTN = "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";
  var SIZES = {
    sm: "text-xs px-4 py-2.5",
    md: "text-sm px-6 py-3.5",
    lg: "text-sm px-8 py-4"
  };
  var VARIANTS = {
    brass: "bg-brass text-ink hover:bg-brass-soft",
    outline: "border border-brass/50 text-brass hover:bg-brass hover:text-ink",
    ghost: "text-muted hover:text-white",
    dark: "bg-navy-light text-white border border-white/10 hover:border-brass/50"
  };
  function Button({
    variant = "brass",
    size = "md",
    to,
    className = "",
    children = "",
    attrs = "",
    type,
    disabled
  } = {}) {
    const cls = `${BASE_BTN} ${SIZES[size]} ${VARIANTS[variant]} uppercase ${className}`;
    if (to) {
      return `<a href="#${to}" class="${cls}" ${attrs}>${children}</a>`;
    }
    return `<button class="${cls}" ${type ? `type="${type}"` : ""} ${disabled ? "disabled" : ""} ${attrs}>${children}</button>`;
  }
  function SectionLabel(text) {
    return `<span class="inline-flex items-center gap-3 text-brass text-xs uppercase tracking-luxe">
    <span class="h-px w-8 bg-brass/60"></span>${text}
  </span>`;
  }
  function ProductCard(product, index = 0) {
    const delay = index % 3 * 0.08;
    const size = product.sizes[0];
    return `
  <div class="reveal" style="transition-delay:${delay}s">
    <a href="#/product/${product.slug}" class="group block">
      <div class="relative aspect-[4/5] overflow-hidden bg-navy-light">
        <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        <span class="absolute left-4 top-4 bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-widest text-brass backdrop-blur">
          ${product.style}
        </span>
        <span class="absolute right-4 top-4 bg-brass px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-ink">
          Save ${formatPrice(savings(size.originalPrice, size.salePrice))}
        </span>
        <span class="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-center text-xs uppercase tracking-widest text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View Details
        </span>
      </div>
      <div class="mt-4">
        <p class="text-[11px] uppercase tracking-widest text-muted">${product.subcategory}</p>
        <h3 class="mt-1 font-serif text-xl text-white transition-colors group-hover:text-brass">${product.name}</h3>
        <div class="mt-2 flex items-center gap-2 text-sm">
          <span class="text-muted line-through">${formatPrice(size.originalPrice)}</span>
          <span class="font-medium text-brass">${formatPrice(size.salePrice)}</span>
        </div>
      </div>
    </a>
  </div>`;
  }
  function observeReveals(root = document) {
    const els = root.querySelectorAll(".reveal:not(.in-view)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // js/pages/home.js
  function hero() {
    return `
  <section class="relative flex min-h-[92vh] items-center overflow-hidden">
    <img src="${IMAGES.HERO}" alt="Luxury bespoke kitchen at dusk" class="absolute inset-0 h-full w-full object-cover" />
    <div class="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/20"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent"></div>
    <div class="relative mx-auto w-full max-w-7xl px-5 md:px-8">
      <div class="max-w-2xl fade-up-in">
        ${SectionLabel("Bespoke Cabinetry Makers")}
        <h1 class="mt-6 font-serif text-5xl leading-[1.05] text-white md:text-7xl">
          Kitchens worthy of a lifetime, <span class="italic text-brass">crafted by hand.</span>
        </h1>
        <p class="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
          From heritage shaker to seamless contemporary lines, Temima builds cabinetry made to your millimetre \u2014 and made to last generations.
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          ${Button({ to: "/quote", size: "lg", children: `Get a Free Quote ${icon("arrowRight", 16)}` })}
          ${Button({ to: "/category", variant: "outline", size: "lg", children: "Explore Collections" })}
        </div>
      </div>
    </div>
    <div class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 md:flex">
      <span class="text-[10px] uppercase tracking-luxe">Scroll</span>
      <span class="h-10 w-px bg-white/30"></span>
    </div>
  </section>`;
  }
  function marquee() {
    const items = ["Hand-Built To Order", "Solid Timber Construction", "Lifetime Guarantee", "Free Design Consultation", "Trade Program"];
    const track = () => `
    <div class="flex shrink-0 marquee-track">
      ${items.map((t) => `<span class="mx-8 flex items-center gap-8 text-xs uppercase tracking-luxe text-muted">${t} <span class="text-brass">\u2726</span></span>`).join("")}
    </div>`;
    return `
  <div class="border-y border-white/5 bg-navy py-5 overflow-hidden">
    <div class="flex whitespace-nowrap">
      ${track()}
      ${track()}
    </div>
  </div>`;
  }
  function featured() {
    const list = products.filter((p) => p.featured);
    return `
  <section class="mx-auto max-w-7xl px-5 md:px-8 py-24">
    <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        ${SectionLabel("Signature Pieces")}
        <h2 class="mt-4 font-serif text-4xl text-white md:text-5xl">Made to be admired</h2>
      </div>
      <a href="#/category" class="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-brass">
        View All ${icon("arrowRight", 16, "transition-transform group-hover:translate-x-1")}
      </a>
    </div>
    <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      ${list.map((p, i) => ProductCard(p, i)).join("")}
    </div>
  </section>`;
  }
  function collectionsSection() {
    return `
  <section class="bg-navy py-24">
    <div class="mx-auto max-w-7xl px-5 md:px-8">
      <div class="text-center">
        ${SectionLabel("Our Collections")}
        <h2 class="mt-4 font-serif text-4xl text-white md:text-5xl">Three ways to build beautifully</h2>
      </div>
      <div class="mt-14 grid gap-6 md:grid-cols-3">
        ${collections.map((c, i) => `
        <div class="reveal" style="transition-delay:${i * 0.1}s">
          <a href="#/category?c=${c.slug}" class="group relative block aspect-[3/4] overflow-hidden">
            <img src="${c.image}" alt="${c.name}" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"></div>
            <div class="absolute inset-x-0 bottom-0 p-6">
              <h3 class="font-serif text-2xl text-white">${c.name}</h3>
              <p class="mt-1 text-sm text-white/70">${c.tagline}</p>
              <span class="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brass opacity-0 transition-all duration-500 group-hover:opacity-100">
                Discover ${icon("arrowRight", 14)}
              </span>
            </div>
          </a>
        </div>`).join("")}
      </div>
    </div>
  </section>`;
  }
  function craft() {
    const points = [
      { i: "ruler", title: "Designed to your millimetre", desc: "Every run is drawn bespoke around your space, your appliances, your life." },
      { i: "hammer", title: "Hand-built in solid timber", desc: "Dovetailed drawers, mortise-and-tenon frames, finished by hand." },
      { i: "shieldCheck", title: "Guaranteed for a lifetime", desc: "We stand behind our joinery with an industry-leading lifetime guarantee." }
    ];
    return `
  <section class="mx-auto max-w-7xl px-5 md:px-8 py-24">
    <div class="grid items-center gap-14 lg:grid-cols-2">
      <div class="reveal relative aspect-[4/3] overflow-hidden">
        <img src="${IMAGES.CRAFT}" alt="Artisan cabinetmaker at work" class="h-full w-full object-cover" />
        <div class="absolute bottom-6 left-6 bg-ink/85 px-6 py-4 backdrop-blur">
          <p class="font-serif text-3xl text-brass">40+</p>
          <p class="text-xs uppercase tracking-widest text-white/70">Years of craft</p>
        </div>
      </div>
      <div>
        ${SectionLabel("The Temima Difference")}
        <h2 class="mt-4 font-serif text-4xl text-white md:text-5xl">Craftsmanship you can feel</h2>
        <p class="mt-5 text-muted leading-relaxed">
          We are cabinetmakers first. Each Temima kitchen begins as raw timber in our workshop and leaves as a piece built to outlive trends.
        </p>
        <div class="mt-10 space-y-8">
          ${points.map((p) => `
          <div class="flex gap-5">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center border border-brass/30 text-brass">
              ${icon(p.i, 20)}
            </div>
            <div>
              <h3 class="font-serif text-xl text-white">${p.title}</h3>
              <p class="mt-1 text-sm text-muted">${p.desc}</p>
            </div>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
  }
  function testimonials() {
    const quotes = [
      { name: "Eleanor R.", place: "Highgate, London", text: "The finish is flawless. Guests always assume it cost twice what it did. Genuinely the best trade we worked with." },
      { name: "Marcus D.", place: "Edinburgh", text: "From the first drawing to install day, everything was precise and calm. The cabinetry is a work of art." },
      { name: "Priya S.", place: "Manchester", text: "A proper heirloom kitchen. The dovetailing alone tells you these people care. Worth every penny." }
    ];
    return `
  <section class="bg-navy py-24">
    <div class="mx-auto max-w-7xl px-5 md:px-8">
      <div class="text-center">
        ${SectionLabel("Client Stories")}
        <h2 class="mt-4 font-serif text-4xl text-white md:text-5xl">Loved by the homes we build for</h2>
      </div>
      <div class="mt-14 grid gap-6 md:grid-cols-3">
        ${quotes.map((q, i) => `
        <blockquote class="reveal flex h-full flex-col border border-white/8 bg-ink/40 p-8" style="transition-delay:${i * 0.1}s">
          <div class="flex gap-1 text-brass">
            ${Array.from({ length: 5 }).map(() => `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`).join("")}
          </div>
          <p class="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-white/85">\u201C${q.text}\u201D</p>
          <footer class="mt-6">
            <p class="text-sm text-white">${q.name}</p>
            <p class="text-xs text-muted">${q.place}</p>
          </footer>
        </blockquote>`).join("")}
      </div>
    </div>
  </section>`;
  }
  function quoteCta() {
    return `
  <section class="relative overflow-hidden">
    <img src="${IMAGES.HERO}" alt="" class="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
    <div class="absolute inset-0 bg-ink/85"></div>
    <div class="relative mx-auto max-w-3xl px-5 py-24 text-center">
      ${SectionLabel("Start Your Project")}
      <h2 class="mt-5 font-serif text-4xl text-white md:text-6xl">Let\u2019s design your dream kitchen</h2>
      <p class="mx-auto mt-5 max-w-lg text-muted">
        Tell us about your space and we\u2019ll prepare a tailored quote \u2014 no obligation, no pressure, just expert guidance.
      </p>
      <div class="mt-9">
        ${Button({ to: "/quote", size: "lg", children: `Get a Free Quote ${icon("arrowRight", 16)}` })}
      </div>
    </div>
  </section>`;
  }
  function renderHome() {
    return `<div class="w-full">
    ${hero()}
    ${marquee()}
    ${featured()}
    ${collectionsSection()}
    ${craft()}
    ${testimonials()}
    ${quoteCta()}
  </div>`;
  }
  function mountHome(root) {
    observeReveals(root);
  }

  // js/pages/category.js
  var STYLES = ["Spice Rack", "Base Cabinet", "Wall Cabinet", "Pantry Cabinet", "Sink Base", "Corner Cabinet"];
  var SORT_OPTIONS = [
    { value: "featured", label: "Featured" },
    { value: "low", label: "Price: Low to High" },
    { value: "high", label: "Price: High to Low" },
    { value: "name", label: "Name A\u2013Z" }
  ];
  var state = { styleFilter: [], sort: "featured", showFilters: false, lastCollection: null };
  function getFiltered(activeCollection) {
    let list = products.filter((p) => activeCollection === "all" ? true : p.collection === activeCollection);
    if (state.styleFilter.length) list = list.filter((p) => state.styleFilter.includes(p.style));
    switch (state.sort) {
      case "low":
        list = [...list].sort((a, b) => a.priceFrom - b.priceFrom);
        break;
      case "high":
        list = [...list].sort((a, b) => b.priceFrom - a.priceFrom);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
    return list;
  }
  function getActiveCollection() {
    const query = location.hash.split("?")[1] || "";
    const params = new URLSearchParams(query);
    return params.get("c") || "all";
  }
  function renderCategory() {
    const activeCollection = getActiveCollection();
    if (state.lastCollection !== activeCollection) {
      state.styleFilter = [];
      state.lastCollection = activeCollection;
    }
    const collection = collections.find((c) => c.slug === activeCollection);
    const filtered = getFiltered(activeCollection);
    const tabs = [{ slug: "all", name: "All" }, ...collections];
    return `
  <div class="w-full">
    <section class="relative flex h-[42vh] min-h-[320px] items-end overflow-hidden">
      <img src="${collection?.image || IMAGES.HERO}" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30"></div>
      <div class="relative mx-auto w-full max-w-7xl px-5 md:px-8 pb-12">
        ${SectionLabel(activeCollection === "all" ? "Full Range" : "Collection")}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-6xl">${collection?.name || "All Collections"}</h1>
        <p class="mt-2 max-w-lg text-muted">${collection?.tagline || "Every Temima piece, ready to design around your space."}</p>
      </div>
    </section>

    <div class="border-b border-white/5 bg-navy">
      <div class="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 md:px-8 py-4" id="collection-tabs">
        ${tabs.map((c) => `
        <button data-collection="${c.slug}" class="whitespace-nowrap px-4 py-2 text-xs uppercase tracking-widest transition-colors ${activeCollection === c.slug ? "bg-brass text-ink" : "text-muted hover:text-white"}">
          ${c.name}
        </button>`).join("")}
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-5 md:px-8 py-12">
      <div class="flex flex-col gap-10 lg:flex-row">
        <aside id="style-filter-aside" class="lg:w-60 lg:shrink-0 ${state.showFilters ? "block" : "hidden lg:block"}">
          <h2 class="text-xs uppercase tracking-luxe text-brass">Filter by Style</h2>
          <div class="mt-5 space-y-3" id="style-filter-list">
            ${STYLES.map((s) => {
      const active = state.styleFilter.includes(s);
      return `
              <button data-style="${s}" class="flex w-full items-center gap-3 text-left">
                <span class="flex h-4 w-4 items-center justify-center border transition-colors ${active ? "border-brass bg-brass" : "border-white/25"}">
                  ${active ? icon("check", 12, "text-ink") : ""}
                </span>
                <span class="text-sm transition-colors ${active ? "text-white" : "text-muted"}">${s}</span>
              </button>`;
    }).join("")}
          </div>
          ${state.styleFilter.length > 0 ? `<button id="clear-filters-aside" class="mt-6 text-xs uppercase tracking-widest text-brass hover:text-brass-soft">Clear filters</button>` : ""}
        </aside>

        <div class="flex-1">
          <div class="mb-8 flex items-center justify-between">
            <p class="text-sm text-muted">${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"}</p>
            <div class="flex items-center gap-4">
              <button id="toggle-filters-mobile" class="flex items-center gap-2 text-xs uppercase tracking-widest text-muted lg:hidden">
                ${icon("slidersHorizontal", 14)} Filters
              </button>
              <label class="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
                Sort
                <select id="sort-select" class="border border-white/10 bg-navy px-3 py-2 text-xs text-white focus:border-brass focus:outline-none">
                  ${SORT_OPTIONS.map((o) => `<option value="${o.value}" class="bg-navy" ${state.sort === o.value ? "selected" : ""}>${o.label}</option>`).join("")}
                </select>
              </label>
            </div>
          </div>

          <div id="product-grid-wrap">
            ${filtered.length ? `<div class="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">${filtered.map((p, i) => ProductCard(p, i)).join("")}</div>` : `<div class="fade-in border border-dashed border-white/10 py-24 text-center">
                  <p class="font-serif text-2xl text-white">No pieces match those filters</p>
                  <button id="clear-filters-empty" class="mt-4 text-sm uppercase tracking-widest text-brass">Clear filters</button>
                </div>`}
          </div>
        </div>
      </div>
    </div>
  </div>`;
  }
  function mountCategory(root, rerender) {
    observeReveals(root);
    root.querySelectorAll("#collection-tabs button[data-collection]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slug = btn.dataset.collection;
        const params = new URLSearchParams(location.hash.split("?")[1] || "");
        if (slug === "all") params.delete("c");
        else params.set("c", slug);
        const qs = params.toString();
        location.hash = `/category${qs ? `?${qs}` : ""}`;
      });
    });
    root.querySelectorAll("[data-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = btn.dataset.style;
        state.styleFilter = state.styleFilter.includes(s) ? state.styleFilter.filter((x) => x !== s) : [...state.styleFilter, s];
        rerender();
      });
    });
    const clearAside = root.querySelector("#clear-filters-aside");
    if (clearAside) clearAside.addEventListener("click", () => {
      state.styleFilter = [];
      rerender();
    });
    const clearEmpty = root.querySelector("#clear-filters-empty");
    if (clearEmpty) clearEmpty.addEventListener("click", () => {
      state.styleFilter = [];
      rerender();
    });
    const toggleFiltersBtn = root.querySelector("#toggle-filters-mobile");
    if (toggleFiltersBtn) {
      toggleFiltersBtn.addEventListener("click", () => {
        state.showFilters = !state.showFilters;
        rerender();
      });
    }
    const sortSelect = root.querySelector("#sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        rerender();
      });
    }
  }

  // js/pages/product.js
  var FEATURES = ["Solid wood construction", "Soft-close hinges", "CARB2 compliant", "Easy assembly"];
  var state2 = { activeImg: 0, finish: null, size: null, qty: 1, added: false, activeTab: "details", lastSlug: null };
  function getSlug() {
    const path = location.hash.slice(1).split("?")[0];
    const parts = path.split("/").filter(Boolean);
    return parts[1] || "";
  }
  function collectionName(slug) {
    const c = collections.find((c2) => c2.slug === slug);
    return c ? c.name : slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  }
  function renderProduct() {
    const slug = getSlug();
    if (state2.lastSlug !== slug) {
      state2 = { activeImg: 0, finish: null, size: null, qty: 1, added: false, activeTab: "details", lastSlug: slug };
    }
    const product = getProduct(slug);
    if (!product) {
      return `<div class="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 class="font-serif text-4xl text-white">Product not found</h1>
      ${Button({ to: "/category", variant: "outline", className: "mt-8", children: "Back to Collections" })}
    </div>`;
    }
    if (state2.finish === null) state2.finish = product.finishes[0].name;
    if (state2.size === null) state2.size = product.sizes[0].label;
    const size = product.sizes.find((s) => s.label === state2.size) || product.sizes[0];
    const related = products.filter((p) => p.id !== product.id && p.collection === product.collection).slice(0, 3);
    const fallbackRelated = related.length ? related : products.filter((p) => p.id !== product.id).slice(0, 3);
    return `
  <div class="w-full">
    <div class="mx-auto max-w-7xl px-5 pt-7 md:px-8">
      <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-muted">
        <a href="#/" class="hover:text-brass">Home</a>
        <span aria-hidden="true">/</span>
        <a href="#/category?c=${product.collection}" class="hover:text-brass">${collectionName(product.collection)}</a>
        <span aria-hidden="true">/</span>
        <span class="hover:text-brass">${product.subcategory}</span>
        <span aria-hidden="true">/</span>
        <span class="text-white/80">${product.name}</span>
      </nav>
      <button id="back-btn" class="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted transition-colors hover:text-brass">
        ${icon("arrowLeft", 14)} Back
      </button>
    </div>

    <div class="mx-auto grid max-w-7xl gap-12 px-5 py-8 md:px-8 lg:grid-cols-2">
      <div>
        <div class="relative aspect-square overflow-hidden bg-navy-light">
          <img id="gallery-main-img" src="${product.images[state2.activeImg]}" alt="${product.name} view ${state2.activeImg + 1}" class="fade-in h-full w-full object-cover" />
          <span class="absolute left-5 top-5 bg-brass px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink">
            Save ${formatPrice(savings(size.originalPrice, size.salePrice))}
          </span>
        </div>
        <div class="mt-4 flex gap-3" id="gallery-thumbs">
          ${product.images.map((img, i) => `
          <button data-idx="${i}" class="h-20 w-20 overflow-hidden border transition-colors ${state2.activeImg === i ? "border-brass" : "border-white/10 hover:border-white/30"}" aria-label="View image ${i + 1}">
            <img src="${img}" alt="" class="h-full w-full object-cover" />
          </button>`).join("")}
        </div>
      </div>

      <div class="lg:pt-2">
        ${SectionLabel(product.style)}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-5xl">${product.name}</h1>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <span class="text-xl text-muted line-through">${formatPrice(size.originalPrice)}</span>
          <span class="text-3xl text-brass">${formatPrice(size.salePrice)}</span>
          <span class="bg-brass/15 px-2.5 py-1 text-xs font-medium uppercase tracking-widest text-brass">Save ${formatPrice(savings(size.originalPrice, size.salePrice))}</span>
        </div>
        <p class="mt-2 text-sm text-brass-soft">${size.stock} in stock</p>
        <p class="mt-6 leading-relaxed text-muted">${product.blurb}</p>

        <div class="mt-7 border-y border-white/8 py-6">
          <h2 class="text-xs uppercase tracking-luxe text-brass">Key Features</h2>
          <ul class="mt-4 grid gap-3 sm:grid-cols-2">
            ${FEATURES.map((f) => `<li class="flex items-center gap-2 text-sm text-white/85">${icon("check", 15, "text-brass")} ${f}</li>`).join("")}
          </ul>
        </div>

        <div class="mt-7">
          <label class="text-xs uppercase tracking-luxe text-white" for="product-size">Size</label>
          <div class="relative mt-3">
            <select id="product-size" class="w-full appearance-none border border-white/15 bg-navy px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-brass">
              ${product.sizes.map((s) => `<option value='${s.label}' class="bg-navy" ${state2.size === s.label ? "selected" : ""}>${s.label} \u2014 ${formatPrice(s.salePrice)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="mt-7">
          <p class="text-xs uppercase tracking-luxe text-white">Finish \u2014 <span class="text-brass" id="finish-label">${state2.finish}</span></p>
          <div class="mt-4 flex gap-4" id="finish-swatches">
            ${product.finishes.map((f) => `
            <button data-finish="${f.name}" class="relative h-11 w-11 rounded-full border transition-transform hover:scale-105 ${state2.finish === f.name ? "border-brass" : "border-white/15"}" style="background-color:${f.hex}" aria-label="${f.name}" aria-pressed="${state2.finish === f.name}">
              ${state2.finish === f.name ? `<span class="absolute -inset-1.5 rounded-full border border-brass/50"></span>` : ""}
            </button>`).join("")}
          </div>
        </div>

        <div class="mt-9 flex flex-wrap items-center gap-4">
          <div class="flex items-center border border-white/15">
            <button id="qty-dec" class="px-4 py-4 text-white hover:text-brass" aria-label="Decrease quantity">${icon("minus", 16)}</button>
            <span class="w-10 text-center text-white" id="qty-value">${state2.qty}</span>
            <button id="qty-inc" class="px-4 py-4 text-white hover:text-brass" aria-label="Increase quantity">${icon("plus", 16)}</button>
          </div>
          ${Button({
      size: "lg",
      className: "flex-1 min-w-[200px]",
      attrs: 'id="add-to-cart-btn"',
      children: state2.added ? `${icon("check", 16)} Added to Cart` : `${icon("shoppingBag", 16)} Add to Cart`
    })}
        </div>
        ${Button({ to: "/quote", variant: "outline", size: "md", className: "mt-4 w-full", children: "Request a Bespoke Quote" })}

        <div class="mt-7 flex items-center gap-3 border-t border-white/8 pt-7 text-sm text-muted">
          ${icon("truck", 18, "text-brass")} Ships from our warehouse in 2\u20135 business days.
        </div>
      </div>
    </div>

    <section class="mx-auto max-w-7xl px-5 pb-6 md:px-8">
      ${renderTabs(product)}
    </section>

    <section class="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div class="flex items-end justify-between">
        <h2 class="font-serif text-3xl text-white md:text-4xl">You may also like</h2>
        <a href="#/category" class="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-brass">
          View All ${icon("arrowRight", 16, "transition-transform group-hover:translate-x-1")}
        </a>
      </div>
      <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        ${fallbackRelated.map((p, i) => ProductCard(p, i)).join("")}
      </div>
    </section>
  </div>`;
  }
  function renderTabs(product) {
    const tabs = [
      { id: "details", label: "Details & Specs" },
      { id: "reviews", label: "Reviews" },
      { id: "shipping", label: "Shipping & Returns" }
    ];
    return `
  <div class="border-y border-white/8">
    <div class="flex overflow-x-auto" role="tablist" aria-label="Product information" id="product-tabs">
      ${tabs.map((t) => `
      <button data-tab="${t.id}" role="tab" aria-selected="${state2.activeTab === t.id}" class="shrink-0 border-b-2 px-5 py-5 text-xs uppercase tracking-widest transition-colors ${state2.activeTab === t.id ? "border-brass text-brass" : "border-transparent text-muted hover:text-white"}">
        ${t.label}
      </button>`).join("")}
    </div>
    <div class="py-7" role="tabpanel">
      ${state2.activeTab === "details" ? `
      <dl class="grid gap-x-10 divide-y divide-white/8 sm:grid-cols-2 sm:divide-y-0">
        ${product.specs.map((s) => `
        <div class="flex justify-between border-t border-white/8 py-3 text-sm">
          <dt class="text-muted">${s.label}</dt>
          <dd class="text-right text-white">${s.value}</dd>
        </div>`).join("")}
      </dl>` : ""}
      ${state2.activeTab === "reviews" ? `
      <div class="max-w-2xl">
        <p class="font-serif text-2xl text-white">Made for kitchens that work hard.</p>
        <p class="mt-3 text-sm leading-relaxed text-muted">Be the first to review this cabinet. Verified buyer reviews will appear here on the live store.</p>
      </div>` : ""}
      ${state2.activeTab === "shipping" ? `
      <div class="max-w-2xl text-sm leading-relaxed text-muted">
        <p>In-stock cabinets ship from our warehouse in 2\u20135 business days. Your delivery options and estimated arrival are confirmed at checkout.</p>
        <p class="mt-3">Uninstalled, unused products may be returned within 30 days in their original packaging. Please review the complete returns policy before ordering.</p>
      </div>` : ""}
    </div>
  </div>`;
  }
  function mountProduct(root, rerender) {
    observeReveals(root);
    const product = getProduct(getSlug());
    if (!product) return;
    const backBtn = root.querySelector("#back-btn");
    if (backBtn) backBtn.addEventListener("click", () => history.back());
    root.querySelectorAll("#gallery-thumbs [data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state2.activeImg = Number(btn.dataset.idx);
        rerender();
      });
    });
    root.querySelectorAll("#finish-swatches [data-finish]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state2.finish = btn.dataset.finish;
        rerender();
      });
    });
    const sizeSelect = root.querySelector("#product-size");
    if (sizeSelect) {
      sizeSelect.addEventListener("change", (e) => {
        state2.size = e.target.value;
        rerender();
      });
    }
    root.querySelectorAll("#product-tabs [data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state2.activeTab = btn.dataset.tab;
        rerender();
      });
    });
    const qtyDec = root.querySelector("#qty-dec");
    const qtyInc = root.querySelector("#qty-inc");
    if (qtyDec) qtyDec.addEventListener("click", () => {
      state2.qty = Math.max(1, state2.qty - 1);
      rerender();
    });
    if (qtyInc) qtyInc.addEventListener("click", () => {
      state2.qty = state2.qty + 1;
      rerender();
    });
    const addBtn = root.querySelector("#add-to-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const size = product.sizes.find((s) => s.label === state2.size) || product.sizes[0];
        add(product, state2.finish, size, state2.qty);
        state2.added = true;
        rerender();
        setTimeout(() => {
          state2.added = false;
          rerender();
        }, 2200);
      });
    }
  }

  // js/pages/quote.js
  var EMPTY = {
    name: "",
    email: "",
    phone: "",
    postcode: "",
    projectType: "Full kitchen",
    collection: "shaker",
    budget: "",
    timeline: "Within 3 months",
    message: ""
  };
  var PROJECT_TYPES = ["Full kitchen", "Kitchen island", "Utility / boot room", "Bathroom vanity", "Built-in storage", "Other"];
  var BUDGETS = ["Under $5,000", "$5,000 \u2013 $15,000", "$15,000 \u2013 $30,000", "$30,000+"];
  var TIMELINES = ["As soon as possible", "Within 3 months", "3\u20136 months", "Just exploring"];
  var state3 = { values: { ...EMPTY }, errors: {}, submitting: false, done: false };
  function resetState() {
    state3 = { values: { ...EMPTY }, errors: {}, submitting: false, done: false };
  }
  function inputCls(error) {
    return `w-full border bg-ink px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors ${error ? "border-red-500/70" : "border-white/12 focus:border-brass"}`;
  }
  function validate() {
    const e = {};
    const v = state3.values;
    if (!v.name.trim()) e.name = "Please enter your name";
    if (!v.email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address";
    if (!v.phone.trim()) e.phone = "Please enter a phone number";
    if (!v.message.trim()) e.message = "Tell us a little about your project";
    state3.errors = e;
    return Object.keys(e).length === 0;
  }
  function fieldset(title, inner) {
    return `<fieldset class="border border-white/8 bg-navy/40 p-6 md:p-8">
    <legend class="px-2 text-xs uppercase tracking-luxe text-brass">${title}</legend>
    <div class="mt-2 space-y-6">${inner}</div>
  </fieldset>`;
  }
  function field(label, name, inner, error, required) {
    return `<label class="block">
    <span class="mb-2 block text-xs uppercase tracking-widest text-white/80">${label}${required ? '<span class="text-brass"> *</span>' : ""}</span>
    ${inner}
    ${error ? `<span class="mt-1.5 block text-xs text-red-400">${error}</span>` : ""}
  </label>`;
  }
  function doneView() {
    const firstName = state3.values.name.split(" ")[0];
    return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
    <div class="pop-in">${icon("checkCircle", 64, "mx-auto text-brass")}</div>
    <h1 class="mt-8 font-serif text-4xl text-white md:text-5xl">Thank you, ${firstName}</h1>
    <p class="mt-4 text-muted">
      Your enquiry is on its way to our design team. We'll be in touch within one business day to arrange your free consultation.
    </p>
    <div class="mt-10 flex justify-center gap-4">
      ${Button({ to: "/category", variant: "outline", children: "Browse Collections" })}
      ${Button({ to: "/", children: "Back to Home" })}
    </div>
  </div>`;
  }
  function renderQuote() {
    if (state3.done) return doneView();
    const v = state3.values;
    const e = state3.errors;
    return `
  <div class="w-full">
    <section class="relative flex h-[38vh] min-h-[280px] items-end overflow-hidden">
      <img src="${IMAGES.CRAFT}" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/40"></div>
      <div class="relative mx-auto w-full max-w-7xl px-5 md:px-8 pb-12">
        ${SectionLabel("No Obligation")}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-6xl">Get a Free Quote</h1>
        <p class="mt-2 max-w-lg text-muted">Share a few details and we'll craft a tailored estimate for your project.</p>
      </div>
    </section>

    <div class="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 py-16 lg:grid-cols-3">
      <form id="quote-form" novalidate class="lg:col-span-2 space-y-8">
        ${fieldset("Your details", `
          <div class="grid gap-6 sm:grid-cols-2">
            ${field("Full name", "name", `<input data-field="name" value="${v.name}" class="${inputCls(e.name)}" placeholder="Jane Cohen" />`, e.name, true)}
            ${field("Email", "email", `<input type="email" data-field="email" value="${v.email}" class="${inputCls(e.email)}" placeholder="jane@email.com" />`, e.email, true)}
            ${field("Phone", "phone", `<input data-field="phone" value="${v.phone}" class="${inputCls(e.phone)}" placeholder="(555) 123-4567" />`, e.phone, true)}
            ${field("Postcode / ZIP", "postcode", `<input data-field="postcode" value="${v.postcode}" class="${inputCls()}" placeholder="Optional" />`)}
          </div>
        `)}

        ${fieldset("Your project", `
          <div class="grid gap-6 sm:grid-cols-2">
            ${field("Project type", "projectType", `<select data-field="projectType" class="${inputCls()}">${PROJECT_TYPES.map((t) => `<option class="bg-navy" ${v.projectType === t ? "selected" : ""}>${t}</option>`).join("")}</select>`)}
            ${field("Collection of interest", "collection", `<select data-field="collection" class="${inputCls()}">${collections.map((c) => `<option value="${c.slug}" class="bg-navy" ${v.collection === c.slug ? "selected" : ""}>${c.name}</option>`).join("")}<option value="unsure" class="bg-navy" ${v.collection === "unsure" ? "selected" : ""}>Not sure yet</option></select>`)}
            ${field("Approximate budget", "budget", `<select data-field="budget" class="${inputCls()}"><option value="" class="bg-navy" ${v.budget === "" ? "selected" : ""}>Select a range</option>${BUDGETS.map((b) => `<option class="bg-navy" ${v.budget === b ? "selected" : ""}>${b}</option>`).join("")}</select>`)}
            ${field("Timeline", "timeline", `<select data-field="timeline" class="${inputCls()}">${TIMELINES.map((t) => `<option class="bg-navy" ${v.timeline === t ? "selected" : ""}>${t}</option>`).join("")}</select>`)}
          </div>
          ${field("Tell us about your project", "message", `<textarea data-field="message" rows="5" class="${inputCls(e.message)}" placeholder="Dimensions, style inspiration, appliances, anything you'd like us to know\u2026">${v.message}</textarea>`, e.message, true)}
        `)}

        ${Button({ type: "submit", size: "lg", disabled: state3.submitting, className: "w-full sm:w-auto", children: state3.submitting ? "Sending\u2026" : "Send My Enquiry" })}
        <p class="text-xs text-muted">By submitting you agree to be contacted about your enquiry. We never share your details.</p>
      </form>

      <aside class="space-y-8">
        <div class="border border-white/8 bg-navy p-8">
          <h3 class="font-serif text-2xl text-white">What happens next</h3>
          <ol class="mt-6 space-y-6">
            ${[
      ["We review your enquiry", "A designer reads every detail personally."],
      ["Free consultation", "We discuss your space, ideas and budget."],
      ["Tailored quote", "A clear, itemised estimate \u2014 no surprises."]
    ].map(([t, d], i) => `
            <li class="flex gap-4">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brass/40 text-sm text-brass">${i + 1}</span>
              <div>
                <p class="text-sm text-white">${t}</p>
                <p class="text-sm text-muted">${d}</p>
              </div>
            </li>`).join("")}
          </ol>
        </div>

        <div class="border border-white/8 bg-navy p-8 space-y-4">
          <h3 class="font-serif text-2xl text-white">Prefer to talk?</h3>
          <a href="tel:+15551234567" class="flex items-center gap-3 text-sm text-muted hover:text-brass">${icon("phone", 16, "text-brass")} (555) 123-4567</a>
          <a href="mailto:design@temimacabinets.com" class="flex items-center gap-3 text-sm text-muted hover:text-brass">${icon("mail", 16, "text-brass")} design@temimacabinets.com</a>
          <p class="flex items-center gap-3 text-sm text-muted">${icon("clock", 16, "text-brass")} Mon\u2013Fri, 9am\u20136pm</p>
        </div>
      </aside>
    </div>
  </div>`;
  }
  function mountQuote(root, rerender) {
    const form = root.querySelector("#quote-form");
    if (!form) return;
    form.querySelectorAll("[data-field]").forEach((el) => {
      const key = el.dataset.field;
      const eventName = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventName, (e) => {
        state3.values[key] = e.target.value;
        if (state3.errors[key]) {
          state3.errors[key] = void 0;
          rerender(true);
        } else if (el.tagName === "SELECT") {
          rerender();
        }
      });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) {
        rerender();
        return;
      }
      state3.submitting = true;
      rerender();
      setTimeout(() => {
        state3.submitting = false;
        state3.done = true;
        rerender();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1400);
    });
  }
  function resetQuoteState() {
    resetState();
  }

  // js/pages/cart.js
  var state4 = { coupon: "", couponMessage: "" };
  function row(label, value, opts = {}) {
    const { bold, muted, brass } = opts;
    const ddClass = bold ? "text-lg text-brass" : brass ? "text-brass" : muted ? "text-muted" : "text-white";
    return `<div class="flex items-center justify-between gap-4">
    <dt class="${muted ? "text-muted" : "text-white/80"}">${label}</dt>
    <dd class="${ddClass}">${value}</dd>
  </div>`;
  }
  function renderCart() {
    const lines2 = getLines();
    if (!lines2.length) {
      return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
      ${icon("shoppingBag", 56, "mx-auto text-white/20")}
      <h1 class="mt-8 font-serif text-4xl text-white">Your cart is empty</h1>
      <p class="mt-3 text-muted">Discover cabinetry made to be admired \u2014 and made to last.</p>
      ${Button({ to: "/category", size: "lg", className: "mt-9", children: "Explore Collections" })}
    </div>`;
    }
    const subtotal = getSubtotal();
    const count = getCount();
    const totalSavings = getTotalSavings();
    const estimatedTax = Math.round(subtotal * 0.08);
    const total = subtotal + estimatedTax;
    return `
  <div class="mx-auto max-w-7xl px-5 py-14 md:px-8">
    ${SectionLabel(`${count} ${count === 1 ? "Item" : "Items"}`)}
    <h1 class="mt-4 font-serif text-4xl text-white md:text-5xl">Your Cart</h1>

    <div class="mt-10 grid gap-12 lg:grid-cols-3">
      <div class="overflow-x-auto lg:col-span-2">
        <table class="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr class="border-y border-white/8 text-[10px] uppercase tracking-luxe text-muted">
              <th class="py-4 font-medium">Product</th>
              <th class="px-4 py-4 text-center font-medium">Quantity</th>
              <th class="px-4 py-4 text-right font-medium">Price</th>
              <th class="w-10 py-4"><span class="sr-only">Remove</span></th>
            </tr>
          </thead>
          <tbody id="cart-lines">
            ${lines2.map((line) => `
            <tr class="cart-line border-b border-white/8" data-key="${line.key}">
              <td class="py-5 pr-4">
                <div class="flex items-center gap-4">
                  <a href="#/product/${line.product.slug}" class="h-24 w-20 shrink-0 overflow-hidden bg-navy-light">
                    <img src="${line.product.image}" alt="${line.product.name}" class="h-full w-full object-cover" />
                  </a>
                  <div>
                    <a href="#/product/${line.product.slug}" class="font-serif text-lg text-white transition-colors hover:text-brass">${line.product.name}</a>
                    <p class="mt-1 text-xs text-muted">${line.size.label} \xB7 ${line.finish}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-5">
                <div class="mx-auto flex w-fit items-center border border-white/15">
                  <button data-dec="${line.key}" class="px-3 py-2.5 text-white hover:text-brass" aria-label="Decrease quantity">${icon("minus", 14)}</button>
                  <span class="w-8 text-center text-sm text-white">${line.qty}</span>
                  <button data-inc="${line.key}" class="px-3 py-2.5 text-white hover:text-brass" aria-label="Increase quantity">${icon("plus", 14)}</button>
                </div>
              </td>
              <td class="px-4 py-5 text-right">
                <p class="text-xs text-muted line-through">${formatPrice(line.originalUnitPrice * line.qty)}</p>
                <p class="mt-1 text-lg text-brass">${formatPrice(line.unitPrice * line.qty)}</p>
                <span class="mt-2 inline-block bg-brass/15 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-brass">Save ${formatPrice(savings(line.originalUnitPrice, line.unitPrice) * line.qty)}</span>
              </td>
              <td class="py-5 text-right">
                <button data-remove="${line.key}" class="p-2 text-muted transition-colors hover:text-red-400" aria-label="Remove ${line.product.name}">${icon("x", 17)}</button>
              </td>
            </tr>`).join("")}
          </tbody>
        </table>
        <a href="#/category" class="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted transition-colors hover:text-brass">\u2190 Continue shopping</a>
      </div>

      <aside class="lg:col-span-1">
        <div class="sticky top-28 border border-white/8 bg-navy p-7">
          <h2 class="font-serif text-2xl text-white">Order Summary</h2>
          <div class="mt-6">
            <label for="coupon" class="text-xs uppercase tracking-luxe text-muted">Coupon code</label>
            <div class="mt-3 flex gap-2">
              <input id="coupon" value="${state4.coupon}" placeholder="Enter code" class="min-w-0 flex-1 border border-white/12 bg-ink px-3 py-2.5 text-sm text-white placeholder:text-muted/60 outline-none focus:border-brass" />
              <button type="button" id="apply-coupon" class="border border-brass/50 px-3 text-xs uppercase tracking-widest text-brass transition-colors hover:bg-brass hover:text-ink">Apply</button>
            </div>
            ${state4.couponMessage ? `<p class="mt-2 text-xs text-brass-soft">${state4.couponMessage}</p>` : ""}
          </div>
          <dl class="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
            ${row("Subtotal", formatPrice(subtotal))}
            ${totalSavings > 0 ? row("Your savings", `\u2212${formatPrice(totalSavings)}`, { brass: true }) : ""}
            ${row("Est. delivery", "Calculated at checkout", { muted: true })}
            ${row("Est. tax", formatPrice(estimatedTax), { muted: true })}
            <div class="border-t border-white/10 pt-4">${row("Estimated total", formatPrice(total), { bold: true })}</div>
          </dl>
          ${Button({ to: "/checkout", size: "lg", className: "mt-8 w-full", children: `Checkout ${icon("arrowRight", 16)}` })}
          <p class="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted">${icon("shieldCheck", 14, "shrink-0 text-brass")} Secure checkout \xB7 Guest checkout available</p>
        </div>
      </aside>
    </div>
  </div>`;
  }
  function mountCart(root, rerender) {
    root.querySelectorAll("[data-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.inc;
        const line = getLines().find((l) => l.key === key);
        if (line) updateQty(key, line.qty + 1);
        rerender();
      });
    });
    root.querySelectorAll("[data-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.dec;
        const line = getLines().find((l) => l.key === key);
        if (line) updateQty(key, line.qty - 1);
        rerender();
      });
    });
    root.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        remove(btn.dataset.remove);
        rerender();
      });
    });
    const couponInput = root.querySelector("#coupon");
    if (couponInput) {
      couponInput.addEventListener("input", (e) => {
        state4.coupon = e.target.value;
      });
    }
    const applyBtn = root.querySelector("#apply-coupon");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        state4.couponMessage = state4.coupon.trim() ? "Coupon will be validated at checkout." : "Enter a coupon code to continue.";
        rerender();
      });
    }
  }

  // js/pages/checkout.js
  var state5 = {
    mode: "guest",
    values: { shipping: "standard" },
    errors: {},
    placing: false,
    done: false,
    orderNumber: null,
    itemsOpen: true,
    noteOpen: false
  };
  function resetState2() {
    state5 = {
      mode: "guest",
      values: { shipping: "standard" },
      errors: {},
      placing: false,
      done: false,
      orderNumber: null,
      itemsOpen: true,
      noteOpen: false
    };
  }
  var REQUIRED = ["email", "firstName", "lastName", "address", "city", "zip", "cardName", "cardNumber", "exp", "cvc"];
  function validate2() {
    const v = state5.values;
    const e = {};
    REQUIRED.forEach((f) => {
      if (!v[f] || !v[f].trim()) e[f] = "Required";
    });
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email";
    if (v.cardNumber && v.cardNumber.replace(/\s/g, "").length < 15) e.cardNumber = "Enter a valid card number";
    if (state5.mode === "account" && (!v.password || !v.password.trim())) e.password = "Required";
    state5.errors = e;
    return Object.keys(e).length === 0;
  }
  function field2(name, label, opts = {}) {
    const { type = "text", placeholder = "" } = opts;
    const value = state5.values[name] || "";
    const error = state5.errors[name];
    return `<label class="block" data-error="${error ? "true" : "false"}">
    <span class="mb-2 block text-xs uppercase tracking-widest text-white/80">${label}</span>
    <input type="${type}" data-field="${name}" value="${value}" placeholder="${placeholder}"
      class="w-full border bg-ink px-4 py-3 text-sm text-white placeholder:text-muted/60 outline-none transition-colors ${error ? "border-red-500/70" : "border-white/12 focus:border-brass"}" />
    ${error ? `<span class="mt-1.5 block text-xs text-red-400">${error}</span>` : ""}
  </label>`;
  }
  function section(step, title, inner) {
    return `<section class="border border-white/8 bg-navy/40 p-6 md:p-8">
    <h2 class="flex items-center gap-3 font-serif text-2xl text-white">
      <span class="flex h-8 w-8 items-center justify-center rounded-full border border-brass/40 text-sm text-brass">${step}</span>
      ${title}
    </h2>
    <div class="mt-6">${inner}</div>
  </section>`;
  }
  function modeCard(active, mode, iconName, title, desc) {
    return `<button type="button" data-mode="${mode}" class="flex items-start gap-3 border p-4 text-left transition-colors ${active ? "border-brass bg-brass/5" : "border-white/12 hover:border-white/30"}">
    ${icon(iconName, 20, active ? "text-brass" : "text-muted")}
    <span>
      <span class="block text-sm text-white">${title}</span>
      <span class="block text-xs text-muted">${desc}</span>
    </span>
  </button>`;
  }
  function shippingOption(value, checked, title, detail) {
    return `<label class="flex cursor-pointer items-start gap-3 border p-4 transition-colors ${checked ? "border-brass bg-brass/5" : "border-white/12 hover:border-white/30"}">
    <input type="radio" name="shipping" value="${value}" data-shipping="${value}" ${checked ? "checked" : ""} class="mt-1 accent-[#c8a24a]" />
    <span>
      <span class="block text-sm text-white">${title}</span>
      <span class="mt-1 block text-xs text-muted">${detail}</span>
    </span>
  </label>`;
  }
  function doneView2() {
    const email = state5.values.email || "your email";
    const orderNumber = state5.orderNumber;
    return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
    <div class="pop-in">${icon("checkCircle", 64, "mx-auto text-brass")}</div>
    <h1 class="mt-8 font-serif text-4xl text-white md:text-5xl">Order confirmed</h1>
    <p class="mt-3 text-muted">Order <span class="text-brass">#TMC-${orderNumber}</span> is confirmed. A receipt is on its way to ${email}.</p>
    ${Button({ to: "/", size: "lg", className: "mt-9", children: "Back to Home" })}
  </div>`;
  }
  function renderCheckout() {
    if (state5.done) return doneView2();
    const lines2 = getLines();
    if (!lines2.length) {
      return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
      <h1 class="font-serif text-4xl text-white">Nothing to check out</h1>
      <p class="mt-3 text-muted">Your cart is empty.</p>
      ${Button({ to: "/category", size: "lg", className: "mt-9", children: "Explore Collections" })}
    </div>`;
    }
    const subtotal = getSubtotal();
    const totalSavings = getTotalSavings();
    const count = getCount();
    const estimatedTax = Math.round(subtotal * 0.08);
    const total = subtotal + estimatedTax;
    return `
  <div class="mx-auto max-w-7xl px-5 py-14 md:px-8">
    <div class="flex flex-col gap-4 border-b border-white/8 pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div>
        ${SectionLabel("Secure Checkout \u2014 256-bit Bank-Grade TLS Encryption")}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-5xl">Checkout</h1>
      </div>
      <span class="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">${icon("lock", 14, "text-brass")} Secure payment</span>
    </div>

    <form id="checkout-form" novalidate class="mt-10 grid gap-12 lg:grid-cols-3">
      <div class="space-y-7 lg:col-span-2">
        ${section("1", "Contact Info & Delivery Address", `
          <div class="grid gap-3 sm:grid-cols-2">
            ${modeCard(state5.mode === "guest", "guest", "user", "Guest checkout", "No account needed \u2014 fastest way to order.")}
            ${modeCard(state5.mode === "account", "account", "mail", "Create an account", "Track orders & save your details.")}
          </div>
          <div class="mt-6 grid gap-6 sm:grid-cols-2">
            <div class="sm:col-span-2">${field2("email", "Email", { type: "email", placeholder: "jane@email.com" })}</div>
            ${state5.mode === "account" ? field2("password", "Create password", { type: "password", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }) : ""}
            ${field2("firstName", "First name")}
            ${field2("lastName", "Last name")}
            <div class="sm:col-span-2">${field2("address", "Address", { placeholder: "123 Oakwood Lane" })}</div>
            ${field2("city", "City")}
            ${field2("zip", "ZIP / Postcode")}
          </div>
        `)}

        ${section("2", "Shipping Method", `
          <div class="space-y-3">
            ${shippingOption("standard", state5.values.shipping === "standard", "Standard ground delivery", "3\u20137 business days \xB7 Calculated after address confirmation")}
            ${shippingOption("expedited", state5.values.shipping === "expedited", "Expedited delivery", "1\u20133 business days \xB7 Options shown after address confirmation")}
          </div>
        `)}

        ${section("3", "Payment Details", `
          <div class="grid gap-6 sm:grid-cols-2">
            <div class="sm:col-span-2">${field2("cardName", "Name on card")}</div>
            <div class="sm:col-span-2">${field2("cardNumber", "Card number", { placeholder: "1234 5678 9012 3456" })}</div>
            ${field2("exp", "Expiry (MM/YY)", { placeholder: "08/29" })}
            ${field2("cvc", "CVC", { placeholder: "123" })}
          </div>
          <p class="mt-5 flex items-center gap-2 text-xs text-muted">${icon("shieldCheck", 14, "text-brass")} This is a design prototype \u2014 no real payment is processed.</p>
        `)}

        ${section("4", "Review & Place Order", `
          <p class="text-sm leading-relaxed text-muted">Please confirm your contact information, shipping method, and payment details. Your order total is shown in the secure summary.</p>
          <div class="mt-5 flex items-center gap-2 text-sm text-white/85">${icon("checkCircle", 16, "text-brass")} I understand this prototype does not process real orders.</div>
        `)}
      </div>

      <aside class="lg:col-span-1">
        <div class="sticky top-28 border border-white/8 bg-navy p-7">
          <div class="flex items-center justify-between gap-4">
            <h2 class="font-serif text-2xl text-white">Your order</h2>
            <button type="button" id="toggle-items" class="flex items-center gap-1 text-xs uppercase tracking-widest text-brass" aria-expanded="${state5.itemsOpen}">
              ${count} items ${icon(state5.itemsOpen ? "minus" : "plus", 15)}
            </button>
          </div>
          ${state5.itemsOpen ? `<div class="mt-6 space-y-4 border-b border-white/10 pb-6">
            ${lines2.map((l) => `
            <div class="flex gap-3">
              <div class="relative h-16 w-14 shrink-0 overflow-hidden bg-navy-light">
                <img src="${l.product.image}" alt="${l.product.name}" class="h-full w-full object-cover" />
                <span class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brass text-[10px] font-semibold text-ink">${l.qty}</span>
              </div>
              <div class="flex-1"><p class="text-sm leading-snug text-white">${l.product.name}</p><p class="text-xs text-muted">${l.size.label} \xB7 ${l.finish}</p></div>
              <p class="text-sm text-brass">${formatPrice(l.qty * l.unitPrice)}</p>
            </div>`).join("")}
          </div>` : ""}

          <button type="button" id="toggle-note" class="mt-5 text-xs uppercase tracking-widest text-brass hover:text-brass-soft">${state5.noteOpen ? "Hide order note" : "Add a note to this order"}</button>
          ${state5.noteOpen ? `<textarea id="order-note" rows="3" placeholder="Delivery instructions or order notes\u2026" class="mt-3 w-full border border-white/12 bg-ink p-3 text-sm text-white placeholder:text-muted/60 outline-none focus:border-brass">${state5.values.note || ""}</textarea>` : ""}

          <dl class="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            <div class="flex justify-between gap-4"><dt class="text-white/80">Subtotal</dt><dd class="text-white">${formatPrice(subtotal)}</dd></div>
            ${totalSavings > 0 ? `<div class="flex justify-between gap-4"><dt class="text-white/80">Your savings</dt><dd class="text-brass">\u2212${formatPrice(totalSavings)}</dd></div>` : ""}
            <div class="flex justify-between gap-4"><dt class="text-muted">Delivery</dt><dd class="text-muted">Calculated after address</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-muted">Est. tax</dt><dd class="text-muted">${formatPrice(estimatedTax)}</dd></div>
            <div class="border-t border-white/10 pt-3 flex justify-between gap-4"><dt class="text-white/80">Total</dt><dd class="text-lg text-brass">${formatPrice(total)}</dd></div>
          </dl>
          ${Button({ type: "submit", size: "lg", disabled: state5.placing, className: "mt-8 w-full", children: state5.placing ? "Placing order\u2026" : `Place Order \xB7 ${formatPrice(total)}` })}
          <a href="#/cart" class="mt-4 block text-center text-xs uppercase tracking-widest text-muted hover:text-brass">Return to cart</a>
        </div>
      </aside>
    </form>
  </div>`;
  }
  function mountCheckout(root, rerender) {
    const form = root.querySelector("#checkout-form");
    if (!form) return;
    form.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state5.mode = btn.dataset.mode;
        rerender();
      });
    });
    form.querySelectorAll("[data-field]").forEach((el) => {
      const key = el.dataset.field;
      el.addEventListener("input", (e) => {
        state5.values[key] = e.target.value;
        if (state5.errors[key]) {
          state5.errors[key] = "";
          rerender();
        }
      });
    });
    form.querySelectorAll("[data-shipping]").forEach((el) => {
      el.addEventListener("change", () => {
        state5.values.shipping = el.value;
        rerender();
      });
    });
    const toggleItems = root.querySelector("#toggle-items");
    if (toggleItems) toggleItems.addEventListener("click", () => {
      state5.itemsOpen = !state5.itemsOpen;
      rerender();
    });
    const toggleNote = root.querySelector("#toggle-note");
    if (toggleNote) toggleNote.addEventListener("click", () => {
      state5.noteOpen = !state5.noteOpen;
      rerender();
    });
    const noteField = root.querySelector("#order-note");
    if (noteField) noteField.addEventListener("input", (e) => {
      state5.values.note = e.target.value;
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate2()) {
        rerender();
        requestAnimationFrame(() => {
          const firstError = document.querySelector('[data-error="true"]');
          firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        return;
      }
      state5.placing = true;
      rerender();
      setTimeout(() => {
        state5.placing = false;
        state5.done = true;
        state5.orderNumber = Math.floor(1e5 + Math.random() * 9e5);
        clear();
        rerender();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1600);
    });
  }
  function resetCheckoutState() {
    resetState2();
  }

  // js/app.js
  var appRoot = document.getElementById("root");
  function shell() {
    appRoot.innerHTML = `
    <div class="flex min-h-screen w-full flex-col bg-ink">
      ${renderHeader()}
      <main class="flex-1" id="main-content"></main>
      ${renderFooter()}
    </div>`;
    mountHeader();
    mountFooter();
  }
  function matchRoute(pathname) {
    if (pathname === "/" || pathname === "") return { key: "home" };
    if (pathname === "/category") return { key: "category" };
    if (pathname.startsWith("/product/")) return { key: "product" };
    if (pathname === "/quote") return { key: "quote" };
    if (pathname === "/cart") return { key: "cart" };
    if (pathname === "/checkout") return { key: "checkout" };
    return { key: "notfound" };
  }
  var PAGES = {
    home: { render: renderHome, mount: mountHome },
    category: { render: renderCategory, mount: mountCategory },
    product: { render: renderProduct, mount: mountProduct },
    quote: { render: renderQuote, mount: mountQuote },
    cart: { render: renderCart, mount: mountCart },
    checkout: { render: renderCheckout, mount: mountCheckout }
  };
  var RESET_ON_ENTRY = {
    quote: resetQuoteState,
    checkout: resetCheckoutState
  };
  var currentKey = null;
  function getPathname() {
    const hash = location.hash.slice(1) || "/";
    return hash.split("?")[0] || "/";
  }
  function renderCurrentPage(isNewEntry) {
    const pathname = getPathname();
    const route = matchRoute(pathname);
    const page = PAGES[route.key];
    const main = document.getElementById("main-content");
    if (!page) {
      main.innerHTML = `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
      <h1 class="font-serif text-4xl text-white">Page not found</h1>
      <a href="#/" class="mt-8 inline-block text-brass uppercase tracking-widest text-sm">Back to Home</a>
    </div>`;
      return;
    }
    if (isNewEntry && route.key !== currentKey && RESET_ON_ENTRY[route.key]) {
      RESET_ON_ENTRY[route.key]();
    }
    currentKey = route.key;
    main.innerHTML = page.render();
    page.mount(main, () => renderCurrentPage(false));
    if (isNewEntry) {
      window.scrollTo(0, 0);
      refreshHeader();
    }
  }
  function refreshHeader() {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;
    const wasScrolled = headerEl.classList.contains("bg-ink/95");
    const temp = document.createElement("div");
    temp.innerHTML = renderHeader();
    const newHeader = temp.firstElementChild;
    headerEl.replaceWith(newHeader);
    mountHeader();
    if (wasScrolled) {
      window.dispatchEvent(new Event("scroll"));
    }
  }
  function boot() {
    if (!location.hash) {
      location.hash = "/";
    }
    shell();
    renderCurrentPage(true);
    window.addEventListener("hashchange", () => renderCurrentPage(true));
  }
  boot();
})();
