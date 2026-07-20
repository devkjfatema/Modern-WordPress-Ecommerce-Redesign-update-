import { icon, SectionLabel, ProductCard, observeReveals } from '../components.js';
import { products, collections, IMAGES } from '../catalog.js';

const STYLES = ['Spice Rack', 'Base Cabinet', 'Wall Cabinet', 'Pantry Cabinet', 'Sink Base', 'Corner Cabinet'];
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'low', label: 'Price: Low to High' },
  { value: 'high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' }
];

// Local page state (mirrors the React component's useState hooks).
// Reset whenever the collection changes, matching the original's useEffect.
let state = { styleFilter: [], sort: 'featured', showFilters: false, lastCollection: null };

function getFiltered(activeCollection) {
  let list = products.filter((p) => (activeCollection === 'all' ? true : p.collection === activeCollection));
  if (state.styleFilter.length) list = list.filter((p) => state.styleFilter.includes(p.style));
  switch (state.sort) {
    case 'low':
      list = [...list].sort((a, b) => a.priceFrom - b.priceFrom);
      break;
    case 'high':
      list = [...list].sort((a, b) => b.priceFrom - a.priceFrom);
      break;
    case 'name':
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
  return list;
}

function getActiveCollection() {
  const query = (location.hash.split('?')[1] || '');
  const params = new URLSearchParams(query);
  return params.get('c') || 'all';
}

export function renderCategory() {
  const activeCollection = getActiveCollection();
  if (state.lastCollection !== activeCollection) {
    state.styleFilter = [];
    state.lastCollection = activeCollection;
  }
  const collection = collections.find((c) => c.slug === activeCollection);
  const filtered = getFiltered(activeCollection);

  const tabs = [{ slug: 'all', name: 'All' }, ...collections];

  return `
  <div class="w-full">
    <section class="relative flex h-[42vh] min-h-[320px] items-end overflow-hidden">
      <img src="${collection?.image || IMAGES.HERO}" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30"></div>
      <div class="relative mx-auto w-full max-w-7xl px-5 md:px-8 pb-12">
        ${SectionLabel(activeCollection === 'all' ? 'Full Range' : 'Collection')}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-6xl">${collection?.name || 'All Collections'}</h1>
        <p class="mt-2 max-w-lg text-muted">${collection?.tagline || 'Every Temima piece, ready to design around your space.'}</p>
      </div>
    </section>

    <div class="border-b border-white/5 bg-navy">
      <div class="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 md:px-8 py-4" id="collection-tabs">
        ${tabs.map((c) => `
        <button data-collection="${c.slug}" class="whitespace-nowrap px-4 py-2 text-xs uppercase tracking-widest transition-colors ${activeCollection === c.slug ? 'bg-brass text-ink' : 'text-muted hover:text-white'}">
          ${c.name}
        </button>`).join('')}
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-5 md:px-8 py-12">
      <div class="flex flex-col gap-10 lg:flex-row">
        <aside id="style-filter-aside" class="lg:w-60 lg:shrink-0 ${state.showFilters ? 'block' : 'hidden lg:block'}">
          <h2 class="text-xs uppercase tracking-luxe text-brass">Filter by Style</h2>
          <div class="mt-5 space-y-3" id="style-filter-list">
            ${STYLES.map((s) => {
              const active = state.styleFilter.includes(s);
              return `
              <button data-style="${s}" class="flex w-full items-center gap-3 text-left">
                <span class="flex h-4 w-4 items-center justify-center border transition-colors ${active ? 'border-brass bg-brass' : 'border-white/25'}">
                  ${active ? icon('check', 12, 'text-ink') : ''}
                </span>
                <span class="text-sm transition-colors ${active ? 'text-white' : 'text-muted'}">${s}</span>
              </button>`;
            }).join('')}
          </div>
          ${state.styleFilter.length > 0 ? `<button id="clear-filters-aside" class="mt-6 text-xs uppercase tracking-widest text-brass hover:text-brass-soft">Clear filters</button>` : ''}
        </aside>

        <div class="flex-1">
          <div class="mb-8 flex items-center justify-between">
            <p class="text-sm text-muted">${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}</p>
            <div class="flex items-center gap-4">
              <button id="toggle-filters-mobile" class="flex items-center gap-2 text-xs uppercase tracking-widest text-muted lg:hidden">
                ${icon('slidersHorizontal', 14)} Filters
              </button>
              <label class="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
                Sort
                <select id="sort-select" class="border border-white/10 bg-navy px-3 py-2 text-xs text-white focus:border-brass focus:outline-none">
                  ${SORT_OPTIONS.map((o) => `<option value="${o.value}" class="bg-navy" ${state.sort === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
                </select>
              </label>
            </div>
          </div>

          <div id="product-grid-wrap">
            ${filtered.length
              ? `<div class="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">${filtered.map((p, i) => ProductCard(p, i)).join('')}</div>`
              : `<div class="fade-in border border-dashed border-white/10 py-24 text-center">
                  <p class="font-serif text-2xl text-white">No pieces match those filters</p>
                  <button id="clear-filters-empty" class="mt-4 text-sm uppercase tracking-widest text-brass">Clear filters</button>
                </div>`}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

export function mountCategory(root, rerender) {
  observeReveals(root);

  root.querySelectorAll('#collection-tabs button[data-collection]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.collection;
      const params = new URLSearchParams(location.hash.split('?')[1] || '');
      if (slug === 'all') params.delete('c');
      else params.set('c', slug);
      const qs = params.toString();
      location.hash = `/category${qs ? `?${qs}` : ''}`;
    });
  });

  root.querySelectorAll('[data-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = btn.dataset.style;
      state.styleFilter = state.styleFilter.includes(s)
        ? state.styleFilter.filter((x) => x !== s)
        : [...state.styleFilter, s];
      rerender();
    });
  });

  const clearAside = root.querySelector('#clear-filters-aside');
  if (clearAside) clearAside.addEventListener('click', () => { state.styleFilter = []; rerender(); });
  const clearEmpty = root.querySelector('#clear-filters-empty');
  if (clearEmpty) clearEmpty.addEventListener('click', () => { state.styleFilter = []; rerender(); });

  const toggleFiltersBtn = root.querySelector('#toggle-filters-mobile');
  if (toggleFiltersBtn) {
    toggleFiltersBtn.addEventListener('click', () => {
      state.showFilters = !state.showFilters;
      rerender();
    });
  }

  const sortSelect = root.querySelector('#sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      rerender();
    });
  }
}
