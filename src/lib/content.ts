import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang, Alternates } from '@/i18n/routes';
import { itemUrl } from '@/i18n/routes';

/** Modul – dio edukacije, bez vlastite stranice. */
export type Course = CollectionEntry<'courses'> & { key: string; lang: Lang };
/** Edukacija (kolekcija `packages`) – skup modula. */
export type Pkg = CollectionEntry<'packages'> & { key: string; lang: Lang };
export type Post = CollectionEntry<'blog'> & { key: string; lang: Lang; minutes: number };

const showDrafts = import.meta.env.DEV;

function split(id: string): { lang: Lang; key: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, key: rest.join('/') };
}

export async function getCourses(lang: Lang): Promise<Course[]> {
  const all = await getCollection('courses', (e) => showDrafts || !e.data.draft);
  return all
    .map((e) => ({ ...e, ...split(e.id) }))
    .filter((e) => e.lang === lang)
    .sort((a, b) => a.data.order - b.data.order);
}

export async function getPackages(lang: Lang): Promise<Pkg[]> {
  const all = await getCollection('packages', (e) => showDrafts || !e.data.draft);
  return all
    .map((e) => ({ ...e, ...split(e.id) }))
    .filter((e) => e.lang === lang)
    .sort((a, b) => a.data.order - b.data.order);
}

/** Moduli koje edukacija uključuje, redoslijedom iz edukacije. */
export function modulesOf(pkg: Pkg, courses: Course[]): Course[] {
  return pkg.data.courses.map((k) => courses.find((c) => c.key === k)).filter(Boolean) as Course[];
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog', (e) => showDrafts || !e.data.draft);
  return all
    .map((e) => ({ ...e, ...split(e.id), minutes: readingMinutes(e.body ?? '') }))
    .filter((e) => e.lang === lang)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Pronalazi istu stavku na drugom jeziku (preko zajedničkog ključa) za hreflang i izbornik jezika. */
export async function alternatesFor(
  kind: 'packages' | 'blog',
  key: string,
): Promise<Alternates> {
  const all = await getCollection(kind, (e) => showDrafts || !e.data.draft);
  const out: Alternates = {};
  for (const e of all) {
    const s = split(e.id);
    if (s.key === key) out[s.lang] = itemUrl(kind, s.lang, e.data.slug);
  }
  return out;
}

export function formatDate(d: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'hr' ? 'hr-HR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function formatPrice(price: number | null, lang: Lang, pending: string) {
  if (price === null) return pending;
  return new Intl.NumberFormat(lang === 'hr' ? 'hr-HR' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price);
}

export interface UpcomingSession {
  pkg: Pkg;
  date: Date;
  time: string;
  seats: number | null;
  note?: string;
  iso: string;
}

/** Svi budući termini svih edukacija, od najbližeg. Termini se upisuju u edukaciju (polje `sessions`). */
export async function getUpcoming(lang: Lang): Promise<UpcomingSession[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const packages = await getPackages(lang);
  return packages
    .flatMap((pkg) =>
      pkg.data.sessions.map((s) => ({
        pkg,
        date: s.date,
        time: s.time,
        seats: s.seats ?? null,
        note: s.note,
        iso: `${s.date.toISOString().slice(0, 10)}T${s.time}`,
      })),
    )
    .filter((s) => s.date >= today)
    .sort((a, b) => a.iso.localeCompare(b.iso));
}
