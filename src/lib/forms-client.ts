/**
 * Klijentska logika obrazaca (prijava + kontakt).
 *
 * Podaci se šalju kao JSON na `forms.endpoint` (src/config/site.ts). Primjer payloada prijave:
 * {
 *   "type": "enrollment", "lang": "hr",
 *   "name": "…", "email": "…", "phone": "…",
 *   "choice": { "kind": "package", "key": "ai-pocetni-paket", "title": "AI početni paket" },  // "package" = edukacija
 *   "session": "2027-01-15T18:00" | "first-available",
 *   "consent": true, "submittedAt": "ISO datum", "page": "/prijava/"
 * }
 * Na strani servera (kasnije) se na to spajaju: e-mail potvrda, evidencija polaznika,
 * plaćanje i automatsko slanje poveznice za seminar.
 */
type Msgs = Record<string, string>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initForm(form: HTMLFormElement) {
  const msgs: Msgs = JSON.parse(form.dataset.msgs || '{}');
  const provider = form.dataset.provider;
  const endpoint = form.dataset.endpoint;
  const kind = form.dataset.kind as 'enrollment' | 'contact' | 'newsletter';
  const summary = form.querySelector<HTMLElement>('[data-error-summary]');
  const success = document.getElementById(form.dataset.success!)!;
  const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!;

  const rules: Record<string, (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => string | null> = {
    name: (el) => (el.value.trim().length >= 3 ? null : msgs.errName),
    email: (el) => (emailRe.test(el.value.trim()) ? null : msgs.errEmail),
    phone: (el) => {
      const v = el.value.replace(/[\s()\-/]/g, '');
      if (!el.required && !v) return null;
      return /^\+?\d{6,15}$/.test(v) ? null : msgs.errPhone;
    },
    choice: (el) => (el.value ? null : msgs.errChoice),
    topic: () => null,
    message: (el) => (el.value.trim().length >= 5 ? null : msgs.errMessage),
    consent: (el) => ((el as HTMLInputElement).checked ? null : msgs.errConsent),
  };

  function setError(name: string, text: string | null) {
    const field = form.elements.namedItem(name) as HTMLInputElement | null;
    const box = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (!field || !box) return;
    field.setAttribute('aria-invalid', text ? 'true' : 'false');
    box.textContent = text ?? '';
    box.hidden = !text;
  }

  function validate(): string[] {
    const bad: string[] = [];
    for (const name of Object.keys(rules)) {
      const el = form.elements.namedItem(name) as HTMLInputElement | null;
      if (!el) continue;
      const err = rules[name](el);
      setError(name, err);
      if (err) bad.push(name);
    }
    return bad;
  }

  form.addEventListener('focusout', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name && rules[el.name] && el.getAttribute('aria-invalid') === 'true') setError(el.name, rules[el.name](el));
  });
  // Greška se uklanja čim korisnik ispravi unos (bez čekanja na izlazak iz polja),
  // kako se raspored ne bi pomaknuo baš u trenutku klika na sljedeće polje.
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name && rules[el.name] && el.getAttribute('aria-invalid') === 'true' && !rules[el.name](el)) setError(el.name, null);
  });
  form.addEventListener('change', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name && rules[el.name] && el.getAttribute('aria-invalid') === 'true') setError(el.name, rules[el.name](el));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad.length) {
      if (summary) {
        summary.hidden = false;
        summary.focus();
      }
      (form.elements.namedItem(bad[0]) as HTMLElement | null)?.focus();
      return;
    }
    if (summary) summary.hidden = true;

    const fd = new FormData(form);
    const data: Record<string, unknown> = {
      type: kind,
      lang: document.documentElement.lang,
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      consent: true,
      submittedAt: new Date().toISOString(),
      page: location.pathname,
    };
    if (kind === 'enrollment') {
      const sel = form.elements.namedItem('choice') as HTMLSelectElement;
      const opt = sel.selectedOptions[0];
      const [k, key] = sel.value.split(':');
      data.choice = { kind: k === 'p' ? 'package' : 'course', key, title: opt?.textContent?.trim() };
      data.session = String(fd.get('session') || 'first-available');
    } else if (kind === 'contact') {
      data.topic = String(fd.get('topic') || '');
      data.message = String(fd.get('message') || '').trim();
    }
    if (fd.get('website')) return; // honeypot – botovi

    submit.disabled = true;
    const label = submit.textContent;
    submit.textContent = msgs.sending;
    try {
      if (provider === 'endpoint' && endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 450));
      }
      showSuccess(data);
    } catch {
      const err = form.querySelector<HTMLElement>('[data-send-error]');
      if (err) { err.hidden = false; err.focus(); }
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });

  function showSuccess(data: Record<string, unknown>) {
    const list = success.querySelector<HTMLElement>('[data-summary]');
    if (list) {
      const rows: Array<[string, string]> = [[msgs.name, String(data.name)], [msgs.email, String(data.email)]];
      if (data.phone) rows.push([msgs.phone, String(data.phone)]);
      if (data.choice) rows.push([msgs.choice, String((data.choice as { title: string }).title)]);
      if (data.session) {
        const sel = form.elements.namedItem('session') as HTMLSelectElement | null;
        rows.push([msgs.session, sel?.selectedOptions[0]?.textContent?.trim() || '']);
      }
      list.innerHTML = '';
      for (const [k, v] of rows) {
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v;
        list.append(dt, dd);
      }
    }
    form.hidden = true;
    success.hidden = false;
    success.focus();
    success.scrollIntoView({ block: 'center' });
  }

  success.querySelector('[data-again]')?.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    success.hidden = true;
    form.querySelector<HTMLElement>('input, select')?.focus();
  });
}
