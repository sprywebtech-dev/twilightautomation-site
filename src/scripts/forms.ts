/**
 * Form submission (import once from the layout: `<script>import '../scripts/forms.ts';</script>`).
 * Pairs with src/components/ui/Form.astro and worker/index.js.
 * Replace info@twilightautomation.com and 563-278-7896 below.
 */
/* ---------------- Forms ----------------
 * Every form posts to /forms/submit/, the Cloudflare Worker in worker/index.js, which emails the lead
 * through Brevo and saves it to D1. Here the form is sent in the background and the result is shown
 * inline (or the visitor is sent to the form's data-redirect page). `started_at` lets the Worker
 * reject bots that submit instantly.
 * In `astro dev` there is no Worker, so submissions are simulated. Use `npm run preview:worker`
 * to test the real handler locally.
 *
 * Cloudflare Turnstile (only for forms with a [data-turnstile] slot, i.e. TURNSTILE_SITEKEY is set):
 * the script is NOT loaded with the page (forms are often in the footer of every page). It loads the
 * first time a visitor focuses or touches a form, then renders one invisible widget per form. The token
 * goes with the form as `cf-turnstile-response`; worker/index.js verifies it. Tokens are single-use, so
 * each form's widget is reset after every send. */

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  getResponse: (id: string) => string | undefined;
};
const tsWindow = window as Window & { turnstile?: TurnstileApi };
const widgets = new Map<HTMLFormElement, { id?: string; waiters: ((token: string) => void)[] }>();
let turnstileScript: Promise<void> | undefined;
const usesTurnstile = (form: HTMLFormElement) => !!form.querySelector('[data-turnstile]');
const turnstileForms = () =>
  [...document.querySelectorAll<HTMLFormElement>('form[data-form-name]')].filter(usesTurnstile);

function loadTurnstile(): Promise<void> {
  turnstileScript ??= new Promise<void>((resolve, reject) => {
    if (tsWindow.turnstile) return resolve();
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      turnstileScript = undefined; // allow a retry
      reject(new Error('Could not load the spam check.'));
    };
    document.head.appendChild(s);
  }).then(() => turnstileForms().forEach(renderWidget));
  return turnstileScript;
}

function renderWidget(form: HTMLFormElement) {
  const slot = form.querySelector<HTMLElement>('[data-turnstile]');
  const entry = widgets.get(form) ?? { waiters: [] };
  widgets.set(form, entry);
  if (!slot || entry.id !== undefined || !tsWindow.turnstile) return;
  entry.id = tsWindow.turnstile.render(slot, {
    sitekey: slot.dataset.sitekey,
    action: slot.dataset.action,
    appearance: 'interaction-only',
    size: 'flexible',
    callback: (token: string) => entry.waiters.splice(0).forEach((resolve) => resolve(token)),
  });
}

/** Resolve with a fresh Turnstile token for this form (waits for the check to finish). */
async function getToken(form: HTMLFormElement): Promise<string> {
  await loadTurnstile();
  const entry = widgets.get(form);
  if (!entry || entry.id === undefined) throw new Error('Could not load the spam check.');
  const now = tsWindow.turnstile?.getResponse(entry.id);
  if (now) return now;
  return new Promise<string>((resolve, reject) => {
    const done = (token: string) => {
      clearTimeout(timer);
      resolve(token);
    };
    const timer = setTimeout(() => {
      entry.waiters = entry.waiters.filter((w) => w !== done);
      reject(new Error('The spam check did not finish.'));
    }, 60_000);
    entry.waiters.push(done);
  });
}

function resetWidget(form: HTMLFormElement) {
  const id = widgets.get(form)?.id;
  if (id !== undefined) tsWindow.turnstile?.reset(id);
}
function showMessage(form: HTMLFormElement, text: string, type: 'success' | 'error') {
  form.querySelector('.form__message')?.remove();
  const node = document.createElement('div');
  node.className = `form__message form__message--${type}`;
  node.setAttribute('role', type === 'error' ? 'alert' : 'status');
  node.textContent = text;
  form.append(node);
}

function stampStart(form: HTMLFormElement) {
  const startedAt = form.querySelector<HTMLInputElement>('[data-started-at]');
  if (startedAt) startedAt.value = String(Math.floor(Date.now() / 1000));
}

async function submit(form: HTMLFormElement) {
  if (import.meta.env.DEV) {
    console.warn('[forms] Dev server: no Worker here, simulating success.', Object.fromEntries(new FormData(form)));
    return;
  }
  const body = new FormData(form);
  if (usesTurnstile(form)) body.set('cf-turnstile-response', await getToken(form));
  let res: Response;
  try {
    res = await fetch(form.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
  } catch {
    throw new Error('Network error.');
  } finally {
    resetWidget(form); // a token can only be used once
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.message || 'Something went wrong.');
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-form-name]').forEach((form) => {
    stampStart(form);
    const pageUrl = form.querySelector<HTMLInputElement>('[data-page-url]');
    if (pageUrl) pageUrl.value = location.pathname;
    if (usesTurnstile(form) && !import.meta.env.DEV) {
      const start = () => loadTurnstile().catch(() => {});
      form.addEventListener('focusin', start, { once: true });
      form.addEventListener('pointerdown', start, { once: true });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      form.querySelector('.form__message')?.remove();
      // At least one box must be checked in a required checkbox group.
      for (const group of form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-required]')) {
        if (!group.querySelector('input:checked')) {
          showMessage(form, `Please choose at least one option for "${group.dataset.label}".`, 'error');
          group.querySelector('input')?.focus();
          return;
        }
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      button?.setAttribute('disabled', '');
      form.setAttribute('aria-busy', 'true');
      try {
        await submit(form);
        (window as any).zaraz?.track('generate_lead', { form_name: form.dataset.formName }); // GA4 via Cloudflare Zaraz
        if (form.dataset.redirect) {
          window.location.href = form.dataset.redirect;
          return;
        }
        form.reset();
        stampStart(form);
        showMessage(form, form.dataset.success || 'Your message has been received!', 'success');
      } catch (err) {
        showMessage(form, `${(err as Error).message} Please try again, email info@twilightautomation.com or call 563-278-7896.`, 'error');
      } finally {
        button?.removeAttribute('disabled');
        form.removeAttribute('aria-busy');
      }
    });
  });
}

initForms();
