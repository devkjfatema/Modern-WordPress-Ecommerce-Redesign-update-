import { icon } from './icons.js';
import { getCount, subscribe } from './cart.js';

const LOGO = './assets/logo_500-removebg-preview.png';

const NAV = [
  { label: 'Collections', to: '/category' },
  { label: 'White Shaker', to: '/category?c=white-shaker' },
  { label: 'Navy Shaker', to: '/category?c=navy-shaker' },
  { label: 'Free Quote', to: '/quote' }
];

function currentPath() {
  // location.hash looks like "#/category?c=shaker" -> "/category"
  const hash = location.hash.slice(1) || '/';
  return hash.split('?')[0] || '/';
}

function navLinkHtml(n, isMobile) {
  const activePath = currentPath();
  const linkPath = n.to.split('?')[0];
  const isActive = activePath === linkPath && (linkPath !== '/category' || location.hash.includes(n.to.split('?')[1] || '\u0000'));
  const active = activePath === linkPath;
  if (isMobile) {
    return `<a href="#${n.to}" class="py-3 text-sm uppercase tracking-widest text-white/80 border-b border-white/5">${n.label}</a>`;
  }
  return `<a href="#${n.to}" class="text-xs uppercase tracking-widest transition-colors ${active ? 'text-brass' : 'text-white/70 hover:text-white'}">${n.label}</a>`;
}

export function renderHeader() {
  const count = getCount();
  return `
  <header id="site-header" class="sticky top-0 z-50 transition-all duration-500 bg-transparent py-5">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
      <div class="flex items-center gap-8">
        <a href="#/" class="flex items-center" aria-label="Temima Cabinets home">
          <img src="${LOGO}" alt="Temima Cabinets" class="h-11 w-auto brightness-0 invert" />
        </a>
        <nav class="hidden items-center gap-7 lg:flex" id="nav-desktop">
          ${NAV.map((n) => navLinkHtml(n, false)).join('')}
        </nav>
      </div>
      <div class="flex items-center gap-5">
        <button aria-label="Search" class="hidden text-white/70 hover:text-brass transition-colors sm:block">
          ${icon('search', 18)}
        </button>
        <a href="#/cart" class="relative text-white/80 hover:text-brass transition-colors" aria-label="Cart, ${count} items">
          ${icon('shoppingBag', 20)}
          <span id="cart-count-badge" class="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[10px] font-semibold text-ink ${count > 0 ? '' : 'hidden'}">${count}</span>
        </a>
        <button id="mobile-menu-toggle" class="lg:hidden text-white" aria-label="Toggle menu" aria-expanded="false">
          ${icon('menu', 22, 'menu-icon')}
          ${icon('x', 22, 'x-icon hidden')}
        </button>
      </div>
    </div>
    <nav id="nav-mobile" class="mobile-nav lg:hidden">
      <div class="mx-auto max-w-7xl px-5 pt-4 pb-2 flex flex-col gap-1">
        ${NAV.map((n) => navLinkHtml(n, true)).join('')}
      </div>
    </nav>
  </header>`;
}

export function renderFooter() {
  const footerCol = (title, links) => `
    <div>
      <h4 class="text-xs uppercase tracking-luxe text-brass">${title}</h4>
      <ul class="mt-5 space-y-3">
        ${links.map(([label, to]) => `<li><a href="#${to}" class="text-sm text-muted hover:text-white transition-colors">${label}</a></li>`).join('')}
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
        ${footerCol('Explore', [
          ['All Collections', '/category'],
          ['White Shaker', '/category?c=white-shaker'],
          ['Navy Shaker', '/category?c=navy-shaker'],
          ['Modern Shaker', '/category?c=modern-shaker']
        ])}
        ${footerCol('Company', [
          ['Our Craft', '/'],
          ['Get a Free Quote', '/quote'],
          ['Showrooms', '/'],
          ['Contact', '/quote']
        ])}
        <div>
          <h4 class="text-xs uppercase tracking-luxe text-brass">Newsletter</h4>
          <p class="mt-5 text-sm text-muted">Design inspiration & new collections, monthly.</p>
          <form id="newsletter-form" class="mt-4 flex border-b border-white/15 focus-within:border-brass transition-colors">
            <input type="email" required placeholder="Email address" aria-label="Email address"
              class="flex-1 bg-transparent py-2 text-sm text-white placeholder:text-muted/70 focus:outline-none" />
            <button aria-label="Subscribe" class="text-brass hover:text-brass-soft">${icon('arrowRight', 18)}</button>
          </form>
          <div class="mt-6 flex gap-4">
            <a href="#" aria-label="Instagram" class="text-muted hover:text-brass transition-colors">${icon('instagram', 18)}</a>
            <a href="#" aria-label="Facebook" class="text-muted hover:text-brass transition-colors">${icon('facebook', 18)}</a>
          </div>
        </div>
      </div>
      <div class="mt-14 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© ${new Date().getFullYear()} Temima Cabinets. All rights reserved.</p>
        <div class="flex gap-6">
          <a href="#" class="hover:text-white">Privacy</a>
          <a href="#" class="hover:text-white">Terms</a>
          <a href="#" class="hover:text-white">Trade Program</a>
        </div>
      </div>
    </div>
  </footer>`;
}

let unsubscribeCart = null;

export function mountHeader() {
  if (unsubscribeCart) {
    unsubscribeCart();
    unsubscribeCart = null;
  }
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('nav-mobile');
  const menuIcon = toggle.querySelector('.menu-icon');
  const xIcon = toggle.querySelector('.x-icon');

  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle('bg-ink/95', scrolled);
    header.classList.toggle('backdrop-blur', scrolled);
    header.classList.toggle('border-b', scrolled);
    header.classList.toggle('border-white/5', scrolled);
    header.classList.toggle('py-3', scrolled);
    header.classList.toggle('bg-transparent', !scrolled);
    header.classList.toggle('py-5', !scrolled);
  };
  onScroll();
  window.addEventListener('scroll', onScroll);

  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    menuIcon.classList.toggle('hidden', open);
    xIcon.classList.toggle('hidden', !open);
  });

  const closeMobileNav = () => {
    mobileNav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    menuIcon.classList.remove('hidden');
    xIcon.classList.add('hidden');
  };
  window.addEventListener('hashchange', closeMobileNav);

  unsubscribeCart = subscribe(() => {
    const count = getCount();
    const badge = document.getElementById('cart-count-badge');
    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('hidden', count === 0);
    }
  });
}

export function mountFooter() {
  const form = document.getElementById('newsletter-form');
  if (form) form.addEventListener('submit', (e) => e.preventDefault());
}
