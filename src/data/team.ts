/**
 * Predavači Digitalnog koraka.
 * Sekcija "Tko stoji iza Digitalnog koraka?" uvijek prikazuje opis tima iz
 * src/data/copy.ts (team.sub i team.traits). Predavači upisani ovdje
 * prikazuju se ispod tog opisa. Ne upisivati izmišljene biografije ni iskustvo.
 *
 * Primjer unosa:
 * {
 *   name: 'Ime Prezime',
 *   photo: '/images/tim/ime-prezime.webp',   // ili null
 *   role: { hr: 'Predavač', en: 'Trainer' },
 *   bio: { hr: 'Kratka biografija…', en: 'Short bio…' },
 *   expertise: { hr: ['ChatGPT', 'Izrada web stranica'], en: ['ChatGPT', 'Web design'] },
 * }
 */
export interface Trainer {
  name: string;
  photo: string | null;
  role: { hr: string; en: string };
  bio: { hr: string; en: string };
  expertise: { hr: string[]; en: string[] };
}
export const team: Trainer[] = [];
