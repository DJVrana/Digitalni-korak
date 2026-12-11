import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '@/lib/og';
import { copy } from '@/data/copy';
import { t } from '@/i18n/ui';
import { langs } from '@/i18n/routes';
import { getCourses, getPackages, getPosts } from '@/lib/content';

export const getStaticPaths: GetStaticPaths = async () => {
  const out: Array<{ params: { key: string }; props: { title: string; kicker: string; footer: string } }> = [];
  for (const lang of langs) {
    const c = copy[lang];
    const s = t(lang);
    const footer = s.slogan;
    const pages: Record<string, [string, string]> = {
      default: [c.home.h1, s.slogan],
      home: [c.home.h1, lang === 'hr' ? 'Online edukacije o umjetnoj inteligenciji' : 'Online courses in artificial intelligence'],
      courses: [c.courses.title, lang === 'hr' ? 'ChatGPT, AI za poduzetnike, web i dizajn' : 'ChatGPT, AI for business, web and design'],
      packages: [c.packages.title, lang === 'hr' ? 'Više edukacija, povoljnije' : 'Several courses, better value'],
      blog: [lang === 'hr' ? 'Savjeti i vodiči o umjetnoj inteligenciji' : 'Tips and guides on artificial intelligence', 'Blog'],
      about: [c.about.lead, c.about.title],
      how: [c.how.title, lang === 'hr' ? 'Tri koraka do online edukacije' : 'Three steps to an online course'],
      faq: [c.faq.title, 'Digitalni korak'],
      contact: [c.contact.title, s.slogan],
      enrol: [c.enrol.title, lang === 'hr' ? 'Rezervirajte mjesto u minuti' : 'Reserve a place in a minute'],
    };
    for (const [k, [title, kicker]] of Object.entries(pages)) out.push({ params: { key: `${lang}/${k}` }, props: { title, kicker, footer } });
    for (const x of await getCourses(lang))
      out.push({ params: { key: `${lang}/courses/${x.key}` }, props: { title: x.data.title, kicker: `${s.nav.courses}: ${s.course.duration(x.data.durationHours)}, ${s.course.online.toLowerCase()}`, footer } });
    for (const x of await getPackages(lang))
      out.push({ params: { key: `${lang}/packages/${x.key}` }, props: { title: x.data.title, kicker: `${s.nav.packages}: ${s.pkg.count(x.data.courses.length)}`, footer } });
    for (const x of await getPosts(lang))
      out.push({ params: { key: `${lang}/blog/${x.key}` }, props: { title: x.data.title, kicker: `Blog: ${s.blogCategories[x.data.category]}`, footer } });
  }
  return out;
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as { title: string; kicker: string; footer: string });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
