import { icon, Button, SectionLabel, ProductCard, observeReveals } from '../components.js';
import { getProduct, products, formatPrice, savings, collections } from '../catalog.js';
import { add as addToCart } from '../cart.js';

const FEATURES = ['Solid wood construction', 'Soft-close hinges', 'CARB2 compliant', 'Easy assembly'];

let state = { activeImg: 0, finish: null, size: null, qty: 1, added: false, activeTab: 'details', lastSlug: null };

function getSlug() {
  const path = location.hash.slice(1).split('?')[0]; // "/product/slug"
  const parts = path.split('/').filter(Boolean); // ["product", "slug"]
  return parts[1] || '';
}

function collectionName(slug) {
  const c = collections.find((c) => c.slug === slug);
  return c ? c.name : slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
}

export function renderProduct() {
  const slug = getSlug();
  if (state.lastSlug !== slug) {
    state = { activeImg: 0, finish: null, size: null, qty: 1, added: false, activeTab: 'details', lastSlug: slug };
  }
  const product = getProduct(slug);

  if (!product) {
    return `<div class="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 class="font-serif text-4xl text-white">Product not found</h1>
      ${Button({ to: '/category', variant: 'outline', className: 'mt-8', children: 'Back to Collections' })}
    </div>`;
  }

  if (state.finish === null) state.finish = product.finishes[0].name;
  if (state.size === null) state.size = product.sizes[0].label;
  const size = product.sizes.find((s) => s.label === state.size) || product.sizes[0];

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
        ${icon('arrowLeft', 14)} Back
      </button>
    </div>

    <div class="mx-auto grid max-w-7xl gap-12 px-5 py-8 md:px-8 lg:grid-cols-2">
      <div>
        <div class="relative aspect-square overflow-hidden bg-navy-light">
          <img id="gallery-main-img" src="${product.images[state.activeImg]}" alt="${product.name} view ${state.activeImg + 1}" class="fade-in h-full w-full object-cover" />
          <span class="absolute left-5 top-5 bg-brass px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink">
            Save ${formatPrice(savings(size.originalPrice, size.salePrice))}
          </span>
        </div>
        <div class="mt-4 flex gap-3" id="gallery-thumbs">
          ${product.images.map((img, i) => `
          <button data-idx="${i}" class="h-20 w-20 overflow-hidden border transition-colors ${state.activeImg === i ? 'border-brass' : 'border-white/10 hover:border-white/30'}" aria-label="View image ${i + 1}">
            <img src="${img}" alt="" class="h-full w-full object-cover" />
          </button>`).join('')}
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
            ${FEATURES.map((f) => `<li class="flex items-center gap-2 text-sm text-white/85">${icon('check', 15, 'text-brass')} ${f}</li>`).join('')}
          </ul>
        </div>

        <div class="mt-7">
          <label class="text-xs uppercase tracking-luxe text-white" for="product-size">Size</label>
          <div class="relative mt-3">
            <select id="product-size" class="w-full appearance-none border border-white/15 bg-navy px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-brass">
              ${product.sizes.map((s) => `<option value='${s.label}' class="bg-navy" ${state.size === s.label ? 'selected' : ''}>${s.label} — ${formatPrice(s.salePrice)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="mt-7">
          <p class="text-xs uppercase tracking-luxe text-white">Finish — <span class="text-brass" id="finish-label">${state.finish}</span></p>
          <div class="mt-4 flex gap-4" id="finish-swatches">
            ${product.finishes.map((f) => `
            <button data-finish="${f.name}" class="relative h-11 w-11 rounded-full border transition-transform hover:scale-105 ${state.finish === f.name ? 'border-brass' : 'border-white/15'}" style="background-color:${f.hex}" aria-label="${f.name}" aria-pressed="${state.finish === f.name}">
              ${state.finish === f.name ? `<span class="absolute -inset-1.5 rounded-full border border-brass/50"></span>` : ''}
            </button>`).join('')}
          </div>
        </div>

        <div class="mt-9 flex flex-wrap items-center gap-4">
          <div class="flex items-center border border-white/15">
            <button id="qty-dec" class="px-4 py-4 text-white hover:text-brass" aria-label="Decrease quantity">${icon('minus', 16)}</button>
            <span class="w-10 text-center text-white" id="qty-value">${state.qty}</span>
            <button id="qty-inc" class="px-4 py-4 text-white hover:text-brass" aria-label="Increase quantity">${icon('plus', 16)}</button>
          </div>
          ${Button({
            size: 'lg',
            className: 'flex-1 min-w-[200px]',
            attrs: 'id="add-to-cart-btn"',
            children: state.added ? `${icon('check', 16)} Added to Cart` : `${icon('shoppingBag', 16)} Add to Cart`
          })}
        </div>
        ${Button({ to: '/quote', variant: 'outline', size: 'md', className: 'mt-4 w-full', children: 'Request a Bespoke Quote' })}

        <div class="mt-7 flex items-center gap-3 border-t border-white/8 pt-7 text-sm text-muted">
          ${icon('truck', 18, 'text-brass')} Ships from our warehouse in 2–5 business days.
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
          View All ${icon('arrowRight', 16, 'transition-transform group-hover:translate-x-1')}
        </a>
      </div>
      <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        ${fallbackRelated.map((p, i) => ProductCard(p, i)).join('')}
      </div>
    </section>
  </div>`;
}

function renderTabs(product) {
  const tabs = [
    { id: 'details', label: 'Details & Specs' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'shipping', label: 'Shipping & Returns' }
  ];
  return `
  <div class="border-y border-white/8">
    <div class="flex overflow-x-auto" role="tablist" aria-label="Product information" id="product-tabs">
      ${tabs.map((t) => `
      <button data-tab="${t.id}" role="tab" aria-selected="${state.activeTab === t.id}" class="shrink-0 border-b-2 px-5 py-5 text-xs uppercase tracking-widest transition-colors ${state.activeTab === t.id ? 'border-brass text-brass' : 'border-transparent text-muted hover:text-white'}">
        ${t.label}
      </button>`).join('')}
    </div>
    <div class="py-7" role="tabpanel">
      ${state.activeTab === 'details' ? `
      <dl class="grid gap-x-10 divide-y divide-white/8 sm:grid-cols-2 sm:divide-y-0">
        ${product.specs.map((s) => `
        <div class="flex justify-between border-t border-white/8 py-3 text-sm">
          <dt class="text-muted">${s.label}</dt>
          <dd class="text-right text-white">${s.value}</dd>
        </div>`).join('')}
      </dl>` : ''}
      ${state.activeTab === 'reviews' ? `
      <div class="max-w-2xl">
        <p class="font-serif text-2xl text-white">Made for kitchens that work hard.</p>
        <p class="mt-3 text-sm leading-relaxed text-muted">Be the first to review this cabinet. Verified buyer reviews will appear here on the live store.</p>
      </div>` : ''}
      ${state.activeTab === 'shipping' ? `
      <div class="max-w-2xl text-sm leading-relaxed text-muted">
        <p>In-stock cabinets ship from our warehouse in 2–5 business days. Your delivery options and estimated arrival are confirmed at checkout.</p>
        <p class="mt-3">Uninstalled, unused products may be returned within 30 days in their original packaging. Please review the complete returns policy before ordering.</p>
      </div>` : ''}
    </div>
  </div>`;
}

export function mountProduct(root, rerender) {
  observeReveals(root);
  const product = getProduct(getSlug());
  if (!product) return;

  const backBtn = root.querySelector('#back-btn');
  if (backBtn) backBtn.addEventListener('click', () => history.back());

  root.querySelectorAll('#gallery-thumbs [data-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeImg = Number(btn.dataset.idx);
      rerender();
    });
  });

  root.querySelectorAll('#finish-swatches [data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.finish = btn.dataset.finish;
      rerender();
    });
  });

  const sizeSelect = root.querySelector('#product-size');
  if (sizeSelect) {
    sizeSelect.addEventListener('change', (e) => {
      state.size = e.target.value;
      rerender();
    });
  }

  root.querySelectorAll('#product-tabs [data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      rerender();
    });
  });

  const qtyDec = root.querySelector('#qty-dec');
  const qtyInc = root.querySelector('#qty-inc');
  if (qtyDec) qtyDec.addEventListener('click', () => { state.qty = Math.max(1, state.qty - 1); rerender(); });
  if (qtyInc) qtyInc.addEventListener('click', () => { state.qty = state.qty + 1; rerender(); });

  const addBtn = root.querySelector('#add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const size = product.sizes.find((s) => s.label === state.size) || product.sizes[0];
      addToCart(product, state.finish, size, state.qty);
      state.added = true;
      rerender();
      setTimeout(() => {
        state.added = false;
        rerender();
      }, 2200);
    });
  }
}
