# Digitalni korak – web stranica

Statična web stranica (Astro 7) za edukacijsku platformu Digitalni korak. Dva jezika (HR zadani, EN), blog, edukacije, prijave i kontakt.

Edukacije su u kodu kolekcija `packages` (`src/content/packages`), a URL im je `/edukacije/` (EN `/en/courses/`). Svaka edukacija sastoji se od modula (`src/content/courses`) koji nemaju vlastitu stranicu.

## Pokretanje

```bash
npm install
npm run dev        # lokalno na http://localhost:4321
npm run build      # izgradnja u dist/
npm run build:launch   # izgradnja za objavu – odbija se ako nedostaju obavezni podaci
```

## Gdje se što mijenja

| Što | Gdje |
| --- | --- |
| E-mail, domena, pravni podaci, društvene mreže, fotografije | `src/config/site.ts` |
| Spajanje obrazaca na servis (e-mail, evidencija, plaćanje) | `src/config/site.ts` → `forms` |
| Edukacije (opis, cijena, moduli, termini) | `src/content/packages/hr|en/*.md` ili CMS |
| Moduli edukacija (naziv, kratki opis, trajanje) | `src/content/courses/hr|en/*.md` ili CMS |
| Blog članci | `src/content/blog/hr|en/*.md` ili CMS (`/admin/`) |
| Tekstovi stranica | `src/data/copy.ts` |
| Česta pitanja | `src/data/faq.ts` |
| Termini edukacija ("Sljedeće edukacije") | polje `sessions` u edukaciji (datum početka, vrijeme, slobodna mjesta) ili CMS |
| "Tko stoji iza Digitalnog koraka?" | tekst u `src/data/copy.ts` → `team`; predavači (neobavezno) u `src/data/team.ts` |
| Recenzije polaznika | `src/data/testimonials.ts` (prazno = sekcija skrivena) |
| Fotografije s edukacija | `src/data/gallery.ts` (prazno = sekcija skrivena) |
| Animacije | `src/styles/motion.css` + `src/lib/motion.ts` (bez vanjskih biblioteka) |
| Natpisi sučelja (gumbi, obrasci) | `src/i18n/ui.ts` |
| Boje, fontovi, razmaci | `src/styles/global.css` |

Ista datoteka u `hr/` i `en/` mapi povezuje HR i EN verziju (izbornik jezika i hreflang). Polje `slug` određuje URL na pojedinom jeziku.

## Pravila za podatke

- `null` / prazno = podatak još ne postoji. Ne upisivati izmišljene vrijednosti.
- Cijena `null` prikazuje se kao "Cijena na upit".
- Termini se upisuju u polje `sessions` edukacije. Dok ih nema, prijava nudi "Prvi slobodan termin".

## Obrasci

`forms.provider = 'none'` → testni način: obrazac se provjerava i prikazuje potvrdu, ali ništa ne šalje (piše to i na potvrdi).
`forms.provider = 'endpoint'` → JSON POST na `forms.endpoint`. Format podataka je opisan u `src/lib/forms-client.ts`. Na taj endpoint (npr. Make/Zapier webhook, Formspree ili vlastita funkcija) kasnije se spajaju e-mail potvrde, evidencija polaznika, plaćanje i slanje poveznice za seminar.

## CMS (blog, edukacije, moduli)

`/admin/` koristi Sveltia CMS s prijavom preko GitHuba. Prije prvog korištenja provjeriti `repo` u `public/admin/config.yml`.

## Fotografije

Dok su putanje u `site.photos` prazne, prikazuju se ilustracije. Za zamjenu: datoteku staviti u `public/images/` i upisati putanju (npr. `'/images/hero.webp'`). Blog članak dobiva fotografiju poljem `image`, a bez njega prikazuje ilustraciju kategorije.

## Objava

`.github/workflows/deploy.yml` objavljuje testnu verziju na GitHub Pages (noindex). Za objavu na domeni: ukloniti `SITE_BASE` i `STAGING`, postaviti `SITE_URL`, upisati obavezne podatke i pokrenuti `npm run build:launch`.
