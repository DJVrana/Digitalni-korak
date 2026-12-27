import type { Lang } from '@/i18n/routes';
import { site } from '@/config/site';

const p = site.meetingPlatform;

export const faq: Record<Lang, Array<{ q: string; a: string }>> = {
  hr: [
    {
      q: 'Trebam li prethodno znanje o umjetnoj inteligenciji?',
      a: 'Ne. Početna edukacija kreće od samog početka i objašnjava sve bez stručnih izraza. Dovoljno je da znate koristiti internet i e-poštu.',
    },
    {
      q: 'Trebam li instalirati neke programe?',
      a: `Za većinu edukacija ne. Dovoljan je internetski preglednik. Za spajanje na edukaciju koristimo ${p}, koji možete otvoriti i u pregledniku. Ako edukacija traži poseban alat, upute šaljemo nekoliko dana ranije.`,
    },
    {
      q: 'Kako se održavaju edukacije?',
      a: `Online, uživo, putem videopoziva (${p}). Vidite i čujete predavača, gledate njegov ekran i možete postavljati pitanja. Poveznicu za spajanje dobivate e-poštom prije edukacije.`,
    },
    {
      q: 'Koliko traje edukacija?',
      a: 'Svaka edukacija sastoji se od nekoliko modula. Modul u pravilu traje dva sata, s kratkom pauzom. To je dovoljno da naučite nešto konkretno, a nije previše za jedno popodne.',
    },
    {
      q: 'Mogu li sudjelovati ako sam potpuni početnik?',
      a: 'Naravno. Naša početna edukacija namijenjena je upravo vama. Radimo polako, korak po korak, i nitko neće očekivati da sve znate unaprijed.',
    },
    {
      q: 'Mogu li postavljati pitanja tijekom edukacije?',
      a: 'Da, i to vas potičemo. Pitanje možete postaviti glasom ili napisati u chat. Grupe su male upravo zato da svatko dobije odgovor.',
    },
    {
      q: `Što ako ne znam koristiti ${p} ili Zoom?`,
      a: 'Ne brinite. Uz poveznicu šaljemo jednostavne upute sa slikama, a na početku edukacije odvojimo nekoliko minuta da se svi uspješno spoje. Ako zapne, javite nam se e-poštom i pomoći ćemo vam unaprijed.',
    },
    {
      q: 'Dobivam li materijale nakon edukacije?',
      a: 'Da. Nakon edukacije dobivate sažetak s primjerima koje smo radili, kako biste ih mogli ponoviti sami.',
    },
  ],
  en: [
    {
      q: 'Do I need any prior knowledge of artificial intelligence?',
      a: 'No. Our starter course begins right at the beginning and explains everything without jargon. All you need is to be able to use the internet and email.',
    },
    {
      q: 'Do I need to install any software?',
      a: `For most courses, no. A web browser is enough. We use ${p} for the sessions, which you can also open in your browser. If a course needs a particular tool, we send instructions a few days in advance.`,
    },
    {
      q: 'How do the courses work?',
      a: `They are live and online, over a video call (${p}). You see and hear the trainer, follow their screen and can ask questions. You receive the joining link by email before the session.`,
    },
    {
      q: 'How long does a course last?',
      a: 'Each course is made up of several modules. A module usually lasts two hours, with a short break. That is enough to learn something concrete without taking up your whole afternoon.',
    },
    {
      q: 'Can I take part if I am a complete beginner?',
      a: 'Of course. Our starter course is designed for you. We go slowly, step by step, and nobody expects you to know anything in advance.',
    },
    {
      q: 'Can I ask questions during the course?',
      a: 'Yes, and we encourage it. You can ask out loud or type in the chat. Groups are kept small so everyone gets an answer.',
    },
    {
      q: `What if I don’t know how to use ${p} or Zoom?`,
      a: 'Don’t worry. Along with the link we send simple instructions with pictures, and we spend the first few minutes making sure everyone is connected. If you get stuck, email us and we will help you beforehand.',
    },
    {
      q: 'Will I get materials after the course?',
      a: 'Yes. After the course you receive a summary with the examples we worked through, so you can repeat them on your own.',
    },
  ],
};
