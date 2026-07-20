import { icon, Button, SectionLabel } from '../components.js';
import { collections, IMAGES } from '../catalog.js';

const EMPTY = {
  name: '', email: '', phone: '', postcode: '', projectType: 'Full kitchen', collection: 'shaker',
  budget: '', timeline: 'Within 3 months', message: ''
};

const PROJECT_TYPES = ['Full kitchen', 'Kitchen island', 'Utility / boot room', 'Bathroom vanity', 'Built-in storage', 'Other'];
const BUDGETS = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $30,000', '$30,000+'];
const TIMELINES = ['As soon as possible', 'Within 3 months', '3–6 months', 'Just exploring'];

let state = { values: { ...EMPTY }, errors: {}, submitting: false, done: false };

function resetState() {
  state = { values: { ...EMPTY }, errors: {}, submitting: false, done: false };
}

function inputCls(error) {
  return `w-full border bg-ink px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors ${
    error ? 'border-red-500/70' : 'border-white/12 focus:border-brass'
  }`;
}

function validate() {
  const e = {};
  const v = state.values;
  if (!v.name.trim()) e.name = 'Please enter your name';
  if (!v.email.trim()) e.email = 'Please enter your email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address';
  if (!v.phone.trim()) e.phone = 'Please enter a phone number';
  if (!v.message.trim()) e.message = 'Tell us a little about your project';
  state.errors = e;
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
    <span class="mb-2 block text-xs uppercase tracking-widest text-white/80">${label}${required ? '<span class="text-brass"> *</span>' : ''}</span>
    ${inner}
    ${error ? `<span class="mt-1.5 block text-xs text-red-400">${error}</span>` : ''}
  </label>`;
}

function doneView() {
  const firstName = state.values.name.split(' ')[0];
  return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
    <div class="pop-in">${icon('checkCircle', 64, 'mx-auto text-brass')}</div>
    <h1 class="mt-8 font-serif text-4xl text-white md:text-5xl">Thank you, ${firstName}</h1>
    <p class="mt-4 text-muted">
      Your enquiry is on its way to our design team. We'll be in touch within one business day to arrange your free consultation.
    </p>
    <div class="mt-10 flex justify-center gap-4">
      ${Button({ to: '/category', variant: 'outline', children: 'Browse Collections' })}
      ${Button({ to: '/', children: 'Back to Home' })}
    </div>
  </div>`;
}

export function renderQuote() {
  if (state.done) return doneView();

  const v = state.values;
  const e = state.errors;

  return `
  <div class="w-full">
    <section class="relative flex h-[38vh] min-h-[280px] items-end overflow-hidden">
      <img src="${IMAGES.CRAFT}" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/40"></div>
      <div class="relative mx-auto w-full max-w-7xl px-5 md:px-8 pb-12">
        ${SectionLabel('No Obligation')}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-6xl">Get a Free Quote</h1>
        <p class="mt-2 max-w-lg text-muted">Share a few details and we'll craft a tailored estimate for your project.</p>
      </div>
    </section>

    <div class="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 py-16 lg:grid-cols-3">
      <form id="quote-form" novalidate class="lg:col-span-2 space-y-8">
        ${fieldset('Your details', `
          <div class="grid gap-6 sm:grid-cols-2">
            ${field('Full name', 'name', `<input data-field="name" value="${v.name}" class="${inputCls(e.name)}" placeholder="Jane Cohen" />`, e.name, true)}
            ${field('Email', 'email', `<input type="email" data-field="email" value="${v.email}" class="${inputCls(e.email)}" placeholder="jane@email.com" />`, e.email, true)}
            ${field('Phone', 'phone', `<input data-field="phone" value="${v.phone}" class="${inputCls(e.phone)}" placeholder="(555) 123-4567" />`, e.phone, true)}
            ${field('Postcode / ZIP', 'postcode', `<input data-field="postcode" value="${v.postcode}" class="${inputCls()}" placeholder="Optional" />`)}
          </div>
        `)}

        ${fieldset('Your project', `
          <div class="grid gap-6 sm:grid-cols-2">
            ${field('Project type', 'projectType', `<select data-field="projectType" class="${inputCls()}">${PROJECT_TYPES.map((t) => `<option class="bg-navy" ${v.projectType === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`)}
            ${field('Collection of interest', 'collection', `<select data-field="collection" class="${inputCls()}">${collections.map((c) => `<option value="${c.slug}" class="bg-navy" ${v.collection === c.slug ? 'selected' : ''}>${c.name}</option>`).join('')}<option value="unsure" class="bg-navy" ${v.collection === 'unsure' ? 'selected' : ''}>Not sure yet</option></select>`)}
            ${field('Approximate budget', 'budget', `<select data-field="budget" class="${inputCls()}"><option value="" class="bg-navy" ${v.budget === '' ? 'selected' : ''}>Select a range</option>${BUDGETS.map((b) => `<option class="bg-navy" ${v.budget === b ? 'selected' : ''}>${b}</option>`).join('')}</select>`)}
            ${field('Timeline', 'timeline', `<select data-field="timeline" class="${inputCls()}">${TIMELINES.map((t) => `<option class="bg-navy" ${v.timeline === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`)}
          </div>
          ${field('Tell us about your project', 'message', `<textarea data-field="message" rows="5" class="${inputCls(e.message)}" placeholder="Dimensions, style inspiration, appliances, anything you'd like us to know…">${v.message}</textarea>`, e.message, true)}
        `)}

        ${Button({ type: 'submit', size: 'lg', disabled: state.submitting, className: 'w-full sm:w-auto', children: state.submitting ? 'Sending…' : 'Send My Enquiry' })}
        <p class="text-xs text-muted">By submitting you agree to be contacted about your enquiry. We never share your details.</p>
      </form>

      <aside class="space-y-8">
        <div class="border border-white/8 bg-navy p-8">
          <h3 class="font-serif text-2xl text-white">What happens next</h3>
          <ol class="mt-6 space-y-6">
            ${[
              ['We review your enquiry', 'A designer reads every detail personally.'],
              ['Free consultation', 'We discuss your space, ideas and budget.'],
              ['Tailored quote', 'A clear, itemised estimate — no surprises.']
            ].map(([t, d], i) => `
            <li class="flex gap-4">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brass/40 text-sm text-brass">${i + 1}</span>
              <div>
                <p class="text-sm text-white">${t}</p>
                <p class="text-sm text-muted">${d}</p>
              </div>
            </li>`).join('')}
          </ol>
        </div>

        <div class="border border-white/8 bg-navy p-8 space-y-4">
          <h3 class="font-serif text-2xl text-white">Prefer to talk?</h3>
          <a href="tel:+15551234567" class="flex items-center gap-3 text-sm text-muted hover:text-brass">${icon('phone', 16, 'text-brass')} (555) 123-4567</a>
          <a href="mailto:design@temimacabinets.com" class="flex items-center gap-3 text-sm text-muted hover:text-brass">${icon('mail', 16, 'text-brass')} design@temimacabinets.com</a>
          <p class="flex items-center gap-3 text-sm text-muted">${icon('clock', 16, 'text-brass')} Mon–Fri, 9am–6pm</p>
        </div>
      </aside>
    </div>
  </div>`;
}

export function mountQuote(root, rerender) {
  const form = root.querySelector('#quote-form');
  if (!form) return;

  form.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.dataset.field;
    const eventName = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(eventName, (e) => {
      state.values[key] = e.target.value;
      if (state.errors[key]) {
        state.errors[key] = undefined;
        rerender(true); // preserve focus not critical for selects/textarea change
      } else if (el.tagName === 'SELECT') {
        rerender();
      }
      // For plain typing in text inputs we don't rerender to avoid losing caret position;
      // the value is already tracked in state.
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      rerender();
      return;
    }
    state.submitting = true;
    rerender();
    setTimeout(() => {
      state.submitting = false;
      state.done = true;
      rerender();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1400);
  });
}

export function resetQuoteState() {
  resetState();
}
