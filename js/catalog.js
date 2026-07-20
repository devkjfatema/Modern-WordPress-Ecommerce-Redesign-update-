// Data layer replicating the updated src/data/catalog.ts

const HERO = "./assets/a699404b-fd47-486a-95b6-103525eb5049.jpg";
const SHAKER = "./assets/6208e4da-f80d-4c13-becf-ea45a55104c5.jpg";
const MODERN = "./assets/fd96175b-fd7a-49d9-8d02-5fa8c0ac54b7.jpg";
const CRAFT = "./assets/c6729bff-ecd5-47d8-91cd-c10e766f6f33.jpg";
const PRODUCT = "./assets/bcc2078b-436e-409b-9d54-47dcac50a13e.jpg";

export const IMAGES = { HERO, SHAKER, MODERN, CRAFT, PRODUCT };

export const collections = [
  { slug: 'white-shaker', name: 'White Shaker', tagline: 'Timeless painted solid-wood cabinetry', image: SHAKER },
  { slug: 'navy-shaker', name: 'Navy Shaker', tagline: 'Deep, refined traditional craftsmanship', image: HERO },
  { slug: 'modern-shaker', name: 'Modern Shaker', tagline: 'Clean lines with enduring character', image: MODERN }
];

const WHITE_FINISHES = [
  { name: 'White Shaker', hex: '#e8e2d6' },
  { name: 'Pearl White', hex: '#f3f0e9' },
  { name: 'Warm Gray', hex: '#9b9b94' }
];

const NAVY_FINISHES = [
  { name: 'Navy Shaker', hex: '#1e2a44' },
  { name: 'Graphite', hex: '#2f333a' },
  { name: 'White Shaker', hex: '#e8e2d6' }
];

export const products = [
  {
    id: 'p1', slug: 'white-shaker-06-09-spice-rack', name: 'White Shaker 06"–09" Spice Rack',
    collection: 'white-shaker', style: 'Spice Rack', subcategory: 'Cabinet Accessories',
    material: 'Solid Wood Construction', priceFrom: 119, image: PRODUCT, images: [PRODUCT, HERO, SHAKER],
    blurb: 'A made-to-fit pull-out spice rack in a crisp White Shaker finish, designed to make every inch of your cabinet work beautifully.',
    finishes: WHITE_FINISHES,
    sizes: [
      { label: '06" wide', salePrice: 119, originalPrice: 149, stock: 100 },
      { label: '09" wide', salePrice: 139, originalPrice: 169, stock: 100 }
    ],
    featured: true,
    specs: [
      { label: 'Construction', value: 'Solid maple wood' },
      { label: 'Width options', value: '06" or 09"' },
      { label: 'Finish', value: 'Factory-applied White Shaker' },
      { label: 'Installation', value: 'Standard cabinet mounting' }
    ]
  },
  {
    id: 'p2', slug: 'white-shaker-12-15-base-cabinet', name: 'White Shaker 12"–15" Base Cabinet',
    collection: 'white-shaker', style: 'Base Cabinet', subcategory: 'Base Cabinets',
    material: 'Solid Wood Construction', priceFrom: 299, image: SHAKER, images: [SHAKER, HERO, PRODUCT],
    blurb: 'A hardworking White Shaker base cabinet with a solid wood face frame, full-extension drawers, and adaptable storage.',
    finishes: WHITE_FINISHES,
    sizes: [
      { label: '12" wide', salePrice: 299, originalPrice: 369, stock: 100 },
      { label: '15" wide', salePrice: 339, originalPrice: 419, stock: 100 }
    ],
    featured: true,
    specs: [
      { label: 'Construction', value: 'Solid wood face frame' },
      { label: 'Width options', value: '12" or 15"' },
      { label: 'Hardware', value: 'Soft-close concealed hinges' },
      { label: 'Certification', value: 'CARB2 compliant' }
    ]
  },
  {
    id: 'p3', slug: 'white-shaker-18-21-pantry-cabinet', name: 'White Shaker 18"–21" Pantry Cabinet',
    collection: 'white-shaker', style: 'Pantry Cabinet', subcategory: 'Tall Cabinets',
    material: 'Solid Wood Construction', priceFrom: 489, image: MODERN, images: [MODERN, HERO, PRODUCT],
    blurb: 'A generous full-height pantry cabinet in White Shaker, built to bring refined storage and order to the busiest kitchens.',
    finishes: WHITE_FINISHES,
    sizes: [
      { label: '18" wide', salePrice: 489, originalPrice: 599, stock: 100 },
      { label: '21" wide', salePrice: 539, originalPrice: 659, stock: 100 }
    ],
    featured: true,
    specs: [
      { label: 'Construction', value: 'All-plywood cabinet box' },
      { label: 'Width options', value: '18" or 21"' },
      { label: 'Shelving', value: 'Adjustable 3/4" shelves' },
      { label: 'Certification', value: 'CARB2 compliant' }
    ]
  },
  {
    id: 'p4', slug: 'white-shaker-24-30-wall-cabinet', name: 'White Shaker 24"–30" Wall Cabinet',
    collection: 'white-shaker', style: 'Wall Cabinet', subcategory: 'Wall Cabinets',
    material: 'Solid Wood Construction', priceFrom: 259, image: HERO, images: [HERO, SHAKER, PRODUCT],
    blurb: 'A classic upper cabinet with a quiet, precision-fitted door and flexible interior shelving in the White Shaker collection.',
    finishes: WHITE_FINISHES,
    sizes: [
      { label: '24" wide', salePrice: 259, originalPrice: 319, stock: 100 },
      { label: '30" wide', salePrice: 319, originalPrice: 389, stock: 100 }
    ],
    specs: [
      { label: 'Construction', value: 'All-plywood cabinet box' },
      { label: 'Width options', value: '24" or 30"' },
      { label: 'Door style', value: 'Five-piece Shaker door' },
      { label: 'Hardware', value: 'Soft-close concealed hinges' }
    ]
  },
  {
    id: 'p5', slug: 'navy-shaker-30-36-sink-base', name: 'Navy Shaker 30"–36" Sink Base',
    collection: 'navy-shaker', style: 'Sink Base', subcategory: 'Base Cabinets',
    material: 'Solid Wood Construction', priceFrom: 399, image: PRODUCT, images: [PRODUCT, MODERN, HERO],
    blurb: 'A rich Navy Shaker sink base with a ready-to-fit open top and the quiet confidence of solid wood construction.',
    finishes: NAVY_FINISHES,
    sizes: [
      { label: '30" wide', salePrice: 399, originalPrice: 489, stock: 100 },
      { label: '36" wide', salePrice: 459, originalPrice: 559, stock: 100 }
    ],
    specs: [
      { label: 'Construction', value: 'Solid wood face frame' },
      { label: 'Width options', value: '30" or 36"' },
      { label: 'Opening', value: 'Standard sink cutout ready' },
      { label: 'Certification', value: 'CARB2 compliant' }
    ]
  },
  {
    id: 'p6', slug: 'modern-shaker-36-42-lazy-susan', name: 'Modern Shaker 36"–42" Lazy Susan',
    collection: 'modern-shaker', style: 'Corner Cabinet', subcategory: 'Base Cabinets',
    material: 'Solid Wood Construction', priceFrom: 429, image: SHAKER, images: [SHAKER, PRODUCT, HERO],
    blurb: 'A corner cabinet engineered to make the most of your kitchen footprint, finished in the clean, architectural Modern Shaker collection.',
    finishes: NAVY_FINISHES,
    sizes: [
      { label: '36" wide', salePrice: 429, originalPrice: 519, stock: 100 },
      { label: '42" wide', salePrice: 499, originalPrice: 609, stock: 100 }
    ],
    specs: [
      { label: 'Construction', value: 'All-plywood cabinet box' },
      { label: 'Width options', value: '36" or 42"' },
      { label: 'Interior', value: 'Two rotating shelves' },
      { label: 'Hardware', value: 'Soft-close door hinges' }
    ]
  }
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(n) {
  return '$' + n.toLocaleString('en-US');
}

export function savings(originalPrice, salePrice) {
  return originalPrice - salePrice;
}
