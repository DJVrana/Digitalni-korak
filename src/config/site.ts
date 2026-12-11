/**
 * Središnji poslovni podaci Digitalnog koraka.
 *
 * PRAVILO: `null` znači "podatak još ne postoji". Nikad ne upisuj izmišljene
 * vrijednosti. U testnoj verziji prazna mjesta prikazuju se kao jasno označeni
 * placeholderi, a `npm run build:launch` odbija izgradnju dok obavezni podaci
 * (vidi `launchChecklist`) nisu upisani.
 */
export const site = {
  name: 'Digitalni korak',
  domain: 'www.digitalnikorak.com',
  url: 'https://www.digitalnikorak.com',
  email: 'info@digitalnikorak.hr', // PROVJERITI: domena je .com, a e-mail .hr
  phone: null as string | null,

  /** Pravni podaci za Politiku privatnosti i podnožje. */
  legal: {
    entityName: null as string | null, // npr. naziv obrta / tvrtke / udruge
    oib: null as string | null,
    address: null as string | null,
  },

  /** Društvene mreže – upiši URL kad profil postoji. */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
  },

  /** Platforma za videopozive koja se spominje u tekstovima. */
  meetingPlatform: 'Microsoft Teams',

  /**
   * Fotografije. Dok je vrijednost `null`, prikazuje se ilustracija.
   * Za zamjenu: stavi datoteku u /public/images/ i upiši putanju, npr. '/images/hero.webp'.
   */
  photos: {
    hero: null as string | null,
    whyUs: null as string | null,
    about: null as string | null,
  },

  /** Valuta za buduće cijene. */
  currency: 'EUR',
};

/**
 * Obrasci (prijava i kontakt).
 * provider:
 *  - 'none'     → testni način: obrazac se provjerava i prikazuje potvrdu, ali se NIŠTA ne šalje.
 *  - 'endpoint' → podaci se šalju kao JSON POST na `endpoint` (vlastiti API, Formspree,
 *                 Make/Zapier webhook, Supabase Edge Function…). Tamo se kasnije spajaju
 *                 e-mail potvrde, evidencija polaznika, plaćanje i slanje poveznice za seminar.
 */
export const forms = {
  provider: 'none' as 'none' | 'endpoint',
  endpoint: null as string | null,
};

/** Plaćanje – priprema. Ne uključuje se dok ne postoje stvarni API ključevi i servis. */
export const payments = {
  enabled: false,
  provider: null as null | 'stripe' | 'corvuspay' | 'wspay' | 'monri',
};

export const isLaunch = process.env.LAUNCH === '1';

export const launchChecklist: Array<[string, unknown]> = [
  ['site.legal.entityName', site.legal.entityName],
  ['site.legal.oib', site.legal.oib],
  ['site.legal.address', site.legal.address],
  ['forms.endpoint', forms.provider === 'endpoint' ? forms.endpoint : null],
];
