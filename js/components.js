import { icon } from './icons.js';
import { formatPrice, savings } from './catalog.js';

// ---- Button ---- matches src/components/ui/Button.tsx
const BASE_BTN =
  'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink';

const SIZES = {
  sm: 'text-xs px-4 py-2.5',
  md: 'text-sm px-6 py-3.5',
  lg: 'text-sm px-8 py-4'
};

const VARIANTS = {
  brass: 'bg-brass text-ink hover:bg-brass-soft',
  outline: 'border border-brass/50 text-brass hover:bg-brass hover:text-ink',
  ghost: 'text-muted hover:text-white',
  dark: 'bg-navy-light text-white border border-white/10 hover:border-brass/50'
};

/**
 * Button({ variant, size, to, className, children, attrs, type, disabled })
 * If `to` is provided, renders an <a href="#/..."> (hash route link).
 * Otherwise renders a <button>.
 */
export function Button({
  variant = 'brass',
  size = 'md',
  to,
  className = '',
  children = '',
  attrs = '',
  type,
  disabled
} = {}) {
  const cls = `${BASE_BTN} ${SIZES[size]} ${VARIANTS[variant]} uppercase ${className}`;
  if (to) {
    return `<a href="#${to}" class="${cls}" ${attrs}>${children}</a>`;
  }
  return `<button class="${cls}" ${type ? `type="${type}"` : ''} ${disabled ? 'disabled' : ''} ${attrs}>${children}</button>`;
}

// ---- SectionLabel ---- matches src/components/ui/SectionLabel.tsx
export function SectionLabel(text) {
  return `<span class="inline-flex items-center gap-3 text-brass text-xs uppercase tracking-luxe">
    <span class="h-px w-8 bg-brass/60"></span>${text}
  </span>`;
}

// ---- ProductCard ---- matches src/components/ProductCard.tsx
export function ProductCard(product, index = 0) {
  const delay = (index % 3) * 0.08;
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

/**
 * Sets up an IntersectionObserver to add the `in-view` class to any
 * `.reveal` elements within `root` as they scroll into view — replicates
 * framer-motion's `whileInView` behavior.
 */
export function observeReveals(root = document) {
  const els = root.querySelectorAll('.reveal:not(.in-view)');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

export { icon };
