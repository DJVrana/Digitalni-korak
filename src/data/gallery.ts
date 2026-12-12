/**
 * Fotografije s edukacija (npr. snimke zaslona videopoziva uz dopuštenje polaznika).
 * Datoteke staviti u /public/images/galerija/. Sekcija se prikazuje kad postoji barem jedna fotografija.
 * Primjer: { src: '/images/galerija/edukacija-1.webp', alt: { hr: '…', en: '…' } }
 */
export interface GalleryPhoto {
  src: string;
  alt: { hr: string; en: string };
}
export const gallery: GalleryPhoto[] = [];
