// Field sets for the site's forms (rendered by src/components/ui/Form.astro).
// The formName of each form must match a key of REQUIRED in worker/index.js.
import type { Field } from '../components/ui/Form.astro';

const name: Field = { name: 'name', label: 'Name', placeholder: 'Name', required: true, autocomplete: 'name' };
const email: Field = { name: 'email', label: 'Email', type: 'email', placeholder: 'Email', required: true, autocomplete: 'email' };

/** Home page hero: "Get A Quote Today". */
export const quoteForm = {
  formName: 'Quote Form',
  fields: [name, email, { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'Phone Number', required: true, autocomplete: 'tel' }] as Field[],
};

/** Footer: "Request A Quote". The original labelled the phone field "Email" by mistake; it is "Phone" here. */
export const footerForm = {
  formName: 'Footer Form',
  fields: [name, email, { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Phone', autocomplete: 'tel' }] as Field[],
};

/** "Send Us Your Info or Call" popup, opened by the "Request A Quote" / "Contact Us Today" buttons. */
export const popupForm = {
  formName: 'Quote Popup Form',
  fields: footerForm.fields,
};

/** Contact page: "Drop Us A Line!". */
export const contactForm = {
  formName: 'Contact Us Form',
  fields: [
    name,
    email,
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'Phone Number', required: true, autocomplete: 'tel' },
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Write your message. ' },
  ] as Field[],
};
