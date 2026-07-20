import { icon, Button, SectionLabel } from '../components.js';
import { formatPrice, savings } from '../catalog.js';
import { getLines, updateQty, remove, getSubtotal, getCount, getTotalSavings } from '../cart.js';

let state = { coupon: '', couponMessage: '' };

function row(label, value, opts = {}) {
  const { bold, muted, brass } = opts;
  const ddClass = bold ? 'text-lg text-brass' : brass ? 'text-brass' : muted ? 'text-muted' : 'text-white';
  return `<div class="flex items-center justify-between gap-4">
    <dt class="${muted ? 'text-muted' : 'text-white/80'}">${label}</dt>
    <dd class="${ddClass}">${value}</dd>
  </div>`;
}

export function renderCart() {
  const lines = getLines();

  if (!lines.length) {
    return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
      ${icon('shoppingBag', 56, 'mx-auto text-white/20')}
      <h1 class="mt-8 font-serif text-4xl text-white">Your cart is empty</h1>
      <p class="mt-3 text-muted">Discover cabinetry made to be admired — and made to last.</p>
      ${Button({ to: '/category', size: 'lg', className: 'mt-9', children: 'Explore Collections' })}
    </div>`;
  }

  const subtotal = getSubtotal();
  const count = getCount();
  const totalSavings = getTotalSavings();
  const estimatedTax = Math.round(subtotal * 0.08);
  const total = subtotal + estimatedTax;

  return `
  <div class="mx-auto max-w-7xl px-5 py-14 md:px-8">
    ${SectionLabel(`${count} ${count === 1 ? 'Item' : 'Items'}`)}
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
            ${lines.map((line) => `
            <tr class="cart-line border-b border-white/8" data-key="${line.key}">
              <td class="py-5 pr-4">
                <div class="flex items-center gap-4">
                  <a href="#/product/${line.product.slug}" class="h-24 w-20 shrink-0 overflow-hidden bg-navy-light">
                    <img src="${line.product.image}" alt="${line.product.name}" class="h-full w-full object-cover" />
                  </a>
                  <div>
                    <a href="#/product/${line.product.slug}" class="font-serif text-lg text-white transition-colors hover:text-brass">${line.product.name}</a>
                    <p class="mt-1 text-xs text-muted">${line.size.label} · ${line.finish}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-5">
                <div class="mx-auto flex w-fit items-center border border-white/15">
                  <button data-dec="${line.key}" class="px-3 py-2.5 text-white hover:text-brass" aria-label="Decrease quantity">${icon('minus', 14)}</button>
                  <span class="w-8 text-center text-sm text-white">${line.qty}</span>
                  <button data-inc="${line.key}" class="px-3 py-2.5 text-white hover:text-brass" aria-label="Increase quantity">${icon('plus', 14)}</button>
                </div>
              </td>
              <td class="px-4 py-5 text-right">
                <p class="text-xs text-muted line-through">${formatPrice(line.originalUnitPrice * line.qty)}</p>
                <p class="mt-1 text-lg text-brass">${formatPrice(line.unitPrice * line.qty)}</p>
                <span class="mt-2 inline-block bg-brass/15 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-brass">Save ${formatPrice(savings(line.originalUnitPrice, line.unitPrice) * line.qty)}</span>
              </td>
              <td class="py-5 text-right">
                <button data-remove="${line.key}" class="p-2 text-muted transition-colors hover:text-red-400" aria-label="Remove ${line.product.name}">${icon('x', 17)}</button>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
        <a href="#/category" class="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted transition-colors hover:text-brass">← Continue shopping</a>
      </div>

      <aside class="lg:col-span-1">
        <div class="sticky top-28 border border-white/8 bg-navy p-7">
          <h2 class="font-serif text-2xl text-white">Order Summary</h2>
          <div class="mt-6">
            <label for="coupon" class="text-xs uppercase tracking-luxe text-muted">Coupon code</label>
            <div class="mt-3 flex gap-2">
              <input id="coupon" value="${state.coupon}" placeholder="Enter code" class="min-w-0 flex-1 border border-white/12 bg-ink px-3 py-2.5 text-sm text-white placeholder:text-muted/60 outline-none focus:border-brass" />
              <button type="button" id="apply-coupon" class="border border-brass/50 px-3 text-xs uppercase tracking-widest text-brass transition-colors hover:bg-brass hover:text-ink">Apply</button>
            </div>
            ${state.couponMessage ? `<p class="mt-2 text-xs text-brass-soft">${state.couponMessage}</p>` : ''}
          </div>
          <dl class="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
            ${row('Subtotal', formatPrice(subtotal))}
            ${totalSavings > 0 ? row('Your savings', `−${formatPrice(totalSavings)}`, { brass: true }) : ''}
            ${row('Est. delivery', 'Calculated at checkout', { muted: true })}
            ${row('Est. tax', formatPrice(estimatedTax), { muted: true })}
            <div class="border-t border-white/10 pt-4">${row('Estimated total', formatPrice(total), { bold: true })}</div>
          </dl>
          ${Button({ to: '/checkout', size: 'lg', className: 'mt-8 w-full', children: `Checkout ${icon('arrowRight', 16)}` })}
          <p class="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted">${icon('shieldCheck', 14, 'shrink-0 text-brass')} Secure checkout · Guest checkout available</p>
        </div>
      </aside>
    </div>
  </div>`;
}

export function mountCart(root, rerender) {
  root.querySelectorAll('[data-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.inc;
      const line = getLines().find((l) => l.key === key);
      if (line) updateQty(key, line.qty + 1);
      rerender();
    });
  });
  root.querySelectorAll('[data-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.dec;
      const line = getLines().find((l) => l.key === key);
      if (line) updateQty(key, line.qty - 1);
      rerender();
    });
  });
  root.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      remove(btn.dataset.remove);
      rerender();
    });
  });

  const couponInput = root.querySelector('#coupon');
  if (couponInput) {
    couponInput.addEventListener('input', (e) => { state.coupon = e.target.value; });
  }
  const applyBtn = root.querySelector('#apply-coupon');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      state.couponMessage = state.coupon.trim() ? 'Coupon will be validated at checkout.' : 'Enter a coupon code to continue.';
      rerender();
    });
  }
}
