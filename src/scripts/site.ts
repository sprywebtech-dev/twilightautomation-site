/**
 * Site-wide behavior, loaded once from BaseLayout:
 *  - mobile menu and the Services dropdown
 *  - popups (<dialog data-popup-dialog>) opened by [data-popup] links
 *  - tabs ([data-tabs])
 *  - number counters ([data-counter])
 *  - entrance animations ([data-reveal])
 *  - forms (./forms.ts)
 * FAQ/accordion items are native <details> elements and need no script.
 */
import './forms.ts';

/* ---------------- Mobile menu + dropdown ---------------- */
const nav = document.querySelector<HTMLElement>('[data-nav]');
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
function setNav(open: boolean) {
  if (!nav || !toggle) return;
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) nav.querySelector<HTMLElement>('a, button')?.focus();
  else toggle.focus({ preventScroll: true });
}
toggle?.addEventListener('click', () => setNav(!nav?.classList.contains('is-open')));
document.querySelectorAll('[data-nav-close]').forEach((el) => el.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) setNav(false);
});

document.querySelectorAll<HTMLButtonElement>('[data-dropdown-toggle]').forEach((btn) => {
  const item = btn.closest<HTMLElement>('[data-dropdown]');
  btn.addEventListener('click', () => {
    const open = !item?.classList.contains('is-open');
    item?.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  item?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && item.classList.contains('is-open')) {
      item.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
});
document.addEventListener('click', (e) => {
  document.querySelectorAll<HTMLElement>('[data-dropdown].is-open').forEach((item) => {
    if (!item.contains(e.target as Node) && window.matchMedia('(min-width: 1024px)').matches) {
      item.classList.remove('is-open');
      item.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
    }
  });
});

/* ---------------- Popups ---------------- */
document.addEventListener('click', (e) => {
  const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-popup]');
  if (!trigger) return;
  const dialog = document.querySelector<HTMLDialogElement>(`[data-popup-dialog="${trigger.dataset.popup}"]`);
  if (!dialog || typeof dialog.showModal !== 'function') return; // fall back to the link's href
  e.preventDefault();
  if (nav?.classList.contains('is-open')) setNav(false);
  dialog.showModal();
  document.documentElement.style.overflow = 'hidden';
});
document.querySelectorAll<HTMLDialogElement>('[data-popup-dialog]').forEach((dialog) => {
  dialog.addEventListener('close', () => (document.documentElement.style.overflow = ''));
  dialog.querySelectorAll('[data-popup-close]').forEach((btn) => btn.addEventListener('click', () => dialog.close()));
  // Click on the backdrop closes the popup.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});

/* ---------------- Tabs ---------------- */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((tabs) => {
  const buttons = [...tabs.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const select = (i: number, focus = false) => {
    buttons.forEach((b, j) => {
      const on = i === j;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(b.getAttribute('aria-controls')!);
      if (panel) panel.hidden = !on;
    });
    if (focus) buttons[i].focus();
  };
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select((i + 1) % buttons.length, true);
      if (e.key === 'ArrowLeft') select((i - 1 + buttons.length) % buttons.length, true);
    });
  });
});

/* ---------------- Counters + reveal ---------------- */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function runCounter(el: HTMLElement) {
  const end = Number(el.dataset.counter) || 0;
  const duration = Number(el.dataset.duration) || 1000;
  if (reduced) return void (el.textContent = String(end));
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      if (el.dataset.counter !== undefined) runCounter(el);
      el.classList.add('is-visible');
      observer.unobserve(el);
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll<HTMLElement>('[data-counter], [data-reveal]').forEach((el) => {
  if (el.dataset.counter !== undefined && !reduced) el.textContent = '0';
  observer.observe(el);
});
