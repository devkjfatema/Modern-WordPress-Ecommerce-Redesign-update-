import { renderHeader, renderFooter, mountHeader, mountFooter } from './layout.js';
import { renderHome, mountHome } from './pages/home.js';
import { renderCategory, mountCategory } from './pages/category.js';
import { renderProduct, mountProduct } from './pages/product.js';
import { renderQuote, mountQuote, resetQuoteState } from './pages/quote.js';
import { renderCart, mountCart } from './pages/cart.js';
import { renderCheckout, mountCheckout, resetCheckoutState } from './pages/checkout.js';

const appRoot = document.getElementById('root');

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
  if (pathname === '/' || pathname === '') return { key: 'home' };
  if (pathname === '/category') return { key: 'category' };
  if (pathname.startsWith('/product/')) return { key: 'product' };
  if (pathname === '/quote') return { key: 'quote' };
  if (pathname === '/cart') return { key: 'cart' };
  if (pathname === '/checkout') return { key: 'checkout' };
  return { key: 'notfound' };
}

const PAGES = {
  home: { render: renderHome, mount: mountHome },
  category: { render: renderCategory, mount: mountCategory },
  product: { render: renderProduct, mount: mountProduct },
  quote: { render: renderQuote, mount: mountQuote },
  cart: { render: renderCart, mount: mountCart },
  checkout: { render: renderCheckout, mount: mountCheckout }
};

const RESET_ON_ENTRY = {
  quote: resetQuoteState,
  checkout: resetCheckoutState
};

let currentKey = null;

function getPathname() {
  const hash = location.hash.slice(1) || '/';
  return hash.split('?')[0] || '/';
}

function renderCurrentPage(isNewEntry) {
  const pathname = getPathname();
  const route = matchRoute(pathname);
  const page = PAGES[route.key];
  const main = document.getElementById('main-content');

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
    // Update header nav active states + close mobile nav by re-rendering just the header.
    // Only done on real route changes, not on in-page interaction re-renders, to avoid
    // piling up duplicate scroll/click listeners.
    refreshHeader();
  }
}

function refreshHeader() {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;
  const wasScrolled = headerEl.classList.contains('bg-ink/95');
  const temp = document.createElement('div');
  temp.innerHTML = renderHeader();
  const newHeader = temp.firstElementChild;
  headerEl.replaceWith(newHeader);
  mountHeader();
  if (wasScrolled) {
    window.dispatchEvent(new Event('scroll'));
  }
}

function boot() {
  if (!location.hash) {
    location.hash = '/';
  }
  shell();
  renderCurrentPage(true);

  window.addEventListener('hashchange', () => renderCurrentPage(true));
}

boot();
