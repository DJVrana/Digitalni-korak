export const langs = ['hr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'hr';

/** Lokalizirani URL-ovi statičnih stranica. Ključ je zajednički za oba jezika. */
export const routes = {
  home: { hr: '/', en: '/en/' },
  about: { hr: '/o-nama/', en: '/en/about/' },
  courses: { hr: '/edukacije/', en: '/en/courses/' },
  packages: { hr: '/paketi/', en: '/en/packages/' },
  blog: { hr: '/blog/', en: '/en/blog/' },
  how: { hr: '/kako-funkcionira/', en: '/en/how-it-works/' },
  faq: { hr: '/cesta-pitanja/', en: '/en/faq/' },
  contact: { hr: '/kontakt/', en: '/en/contact/' },
  enrol: { hr: '/prijava/', en: '/en/enrol/' },
  privacy: { hr: '/politika-privatnosti/', en: '/en/privacy-policy/' },
} as const;
export type RouteKey = keyof typeof routes;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Dodaje base path (npr. /digitalni-korak) internim putanjama. */
export function url(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function r(key: RouteKey, lang: Lang, suffix = ''): string {
  return url(routes[key][lang] + suffix);
}

/** Putanje za podstranice kolekcija. */
export const collectionBase = {
  courses: { hr: '/edukacije/', en: '/en/courses/' },
  packages: { hr: '/paketi/', en: '/en/packages/' },
  blog: { hr: '/blog/', en: '/en/blog/' },
} as const;

export function itemUrl(kind: keyof typeof collectionBase, lang: Lang, slug: string) {
  return url(`${collectionBase[kind][lang]}${slug}/`);
}

export type Alternates = Partial<Record<Lang, string>>;

export function routeAlternates(key: RouteKey): Alternates {
  return { hr: r(key, 'hr'), en: r(key, 'en') };
}
