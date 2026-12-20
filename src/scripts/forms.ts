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
 * to test the real handler locally. */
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
  let res: Response;
  try {
    res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
  } catch {
    throw new Error('Network error.');
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.ok) throw new Error(body.message || 'Something went wrong.');
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-form-name]').forEach((form) => {
    stampStart(form);
    const pageUrl = form.querySelector<HTMLInputElement>('[data-page-url]');
    if (pageUrl) pageUrl.value = location.pathname;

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
