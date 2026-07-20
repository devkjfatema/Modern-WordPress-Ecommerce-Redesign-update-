import { icon, Button, SectionLabel, ProductCard, observeReveals } from '../components.js';
import { collections, products, IMAGES } from '../catalog.js';

function hero() {
  return `
  <section class="relative flex min-h-[92vh] items-center overflow-hidden">
    <img src="${IMAGES.HERO}" alt="Luxury bespoke kitchen at dusk" class="absolute inset-0 h-full w-full object-cover" />
    <div class="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/20"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent"></div>
    <div class="relative mx-auto w-full max-w-7xl px-5 md:px-8">
      <div class="max-w-2xl fade-up-in">
        ${SectionLabel('Bespoke Cabinetry Makers')}
        <h1 class="mt-6 font-serif text-5xl leading-[1.05] text-white md:text-7xl">
          Kitchens worthy of a lifetime, <span class="italic text-brass">crafted by hand.</span>
        </h1>
        <p class="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
          From heritage shaker to seamless contemporary lines, Temima builds cabinetry made to your millimetre — and made to last generations.
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          ${Button({ to: '/quote', size: 'lg', children: `Get a Free Quote ${icon('arrowRight', 16)}` })}
          ${Button({ to: '/category', variant: 'outline', size: 'lg', children: 'Explore Collections' })}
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
  const items = ['Hand-Built To Order', 'Solid Timber Construction', 'Lifetime Guarantee', 'Free Design Consultation', 'Trade Program'];
  const track = () => `
    <div class="flex shrink-0 marquee-track">
      ${items.map((t) => `<span class="mx-8 flex items-center gap-8 text-xs uppercase tracking-luxe text-muted">${t} <span class="text-brass">✦</span></span>`).join('')}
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
        ${SectionLabel('Signature Pieces')}
        <h2 class="mt-4 font-serif text-4xl text-white md:text-5xl">Made to be admired</h2>
      </div>
      <a href="#/category" class="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-brass">
        View All ${icon('arrowRight', 16, 'transition-transform group-hover:translate-x-1')}
      </a>
    </div>
    <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      ${list.map((p, i) => ProductCard(p, i)).join('')}
    </div>
  </section>`;
}

function collectionsSection() {
  return `
  <section class="bg-navy py-24">
    <div class="mx-auto max-w-7xl px-5 md:px-8">
      <div class="text-center">
        ${SectionLabel('Our Collections')}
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
                Discover ${icon('arrowRight', 14)}
              </span>
            </div>
          </a>
        </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function craft() {
  const points = [
    { i: 'ruler', title: 'Designed to your millimetre', desc: 'Every run is drawn bespoke around your space, your appliances, your life.' },
    { i: 'hammer', title: 'Hand-built in solid timber', desc: 'Dovetailed drawers, mortise-and-tenon frames, finished by hand.' },
    { i: 'shieldCheck', title: 'Guaranteed for a lifetime', desc: 'We stand behind our joinery with an industry-leading lifetime guarantee.' }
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
        ${SectionLabel('The Temima Difference')}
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
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function testimonials() {
  const quotes = [
    { name: 'Eleanor R.', place: 'Highgate, London', text: 'The finish is flawless. Guests always assume it cost twice what it did. Genuinely the best trade we worked with.' },
    { name: 'Marcus D.', place: 'Edinburgh', text: 'From the first drawing to install day, everything was precise and calm. The cabinetry is a work of art.' },
    { name: 'Priya S.', place: 'Manchester', text: 'A proper heirloom kitchen. The dovetailing alone tells you these people care. Worth every penny.' }
  ];
  return `
  <section class="bg-navy py-24">
    <div class="mx-auto max-w-7xl px-5 md:px-8">
      <div class="text-center">
        ${SectionLabel('Client Stories')}
        <h2 class="mt-4 font-serif text-4xl text-white md:text-5xl">Loved by the homes we build for</h2>
      </div>
      <div class="mt-14 grid gap-6 md:grid-cols-3">
        ${quotes.map((q, i) => `
        <blockquote class="reveal flex h-full flex-col border border-white/8 bg-ink/40 p-8" style="transition-delay:${i * 0.1}s">
          <div class="flex gap-1 text-brass">
            ${Array.from({ length: 5 }).map(() => `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`).join('')}
          </div>
          <p class="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-white/85">“${q.text}”</p>
          <footer class="mt-6">
            <p class="text-sm text-white">${q.name}</p>
            <p class="text-xs text-muted">${q.place}</p>
          </footer>
        </blockquote>`).join('')}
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
      ${SectionLabel('Start Your Project')}
      <h2 class="mt-5 font-serif text-4xl text-white md:text-6xl">Let’s design your dream kitchen</h2>
      <p class="mx-auto mt-5 max-w-lg text-muted">
        Tell us about your space and we’ll prepare a tailored quote — no obligation, no pressure, just expert guidance.
      </p>
      <div class="mt-9">
        ${Button({ to: '/quote', size: 'lg', children: `Get a Free Quote ${icon('arrowRight', 16)}` })}
      </div>
    </div>
  </section>`;
}

export function renderHome() {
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

export function mountHome(root) {
  observeReveals(root);
}
