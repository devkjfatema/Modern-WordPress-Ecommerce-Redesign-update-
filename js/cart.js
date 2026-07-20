// In-memory cart store replicating src/context/CartContext.tsx.
// No persistence (matches original: React state only, resets on full page reload).

let lines = [];
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getLines() {
  return lines;
}

export function add(product, finish, size, qty = 1) {
  const key = `${product.id}-${finish}-${size.label}`;
  const existing = lines.find((l) => l.key === key);
  if (existing) {
    lines = lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
  } else {
    lines = [...lines, {
      key, product, finish, size, qty,
      unitPrice: size.salePrice,
      originalUnitPrice: size.originalPrice
    }];
  }
  notify();
}

export function updateQty(key, qty) {
  lines = lines.map((l) => (l.key === key ? { ...l, qty: Math.max(1, qty) } : l));
  notify();
}

export function remove(key) {
  lines = lines.filter((l) => l.key !== key);
  notify();
}

export function clear() {
  lines = [];
  notify();
}

export function getCount() {
  return lines.reduce((s, l) => s + l.qty, 0);
}

export function getSubtotal() {
  return lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
}

export function getOriginalSubtotal() {
  return lines.reduce((s, l) => s + l.qty * l.originalUnitPrice, 0);
}

export function getTotalSavings() {
  return getOriginalSubtotal() - getSubtotal();
}
