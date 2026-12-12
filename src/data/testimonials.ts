/**
 * Recenzije polaznika. Sekcija se prikazuje tek kad ovdje postoji barem jedna STVARNA recenzija
 * (uz dopuštenje polaznika za objavu). Primjer:
 * { quote: { hr: '…', en: '…' }, name: 'Ime P.', context: { hr: 'Polaznica, ChatGPT za početnike', en: '…' } }
 */
export interface Testimonial {
  quote: { hr: string; en: string };
  name: string;
  context: { hr: string; en: string };
}
export const testimonials: Testimonial[] = [];
