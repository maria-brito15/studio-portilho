export type Category = 'feminino' | 'masculino' | 'infantil' | 'coloracao';

export interface OpeningHoursEntry {
  /** Ex.: "Segunda a sexta" */
  days: string;
  /** Ex.: "09h às 19h" */
  hours: string;
}

export interface Business {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  /** Somente dígitos com DDI+DDD, ex.: 5531900000000. Vazio = não configurado. */
  whatsappNumber: string;
  /** URL completa do perfil. Vazio = não configurado. */
  instagramUrl: string;
  /** null = ainda não confirmado. */
  openingHours: OpeningHoursEntry[] | null;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  text: string;
  cta: string;
  waMessage: string;
  image: { file: string; label: string; alt: string };
  audiences?: string[];
}

export interface GalleryItem {
  id: string;
  /** Nome do arquivo dentro de src/assets/images/gallery/. Vazio = placeholder. */
  file?: string;
  label: string;
  alt: string;
  category: Category;
  /** Proporção/destaque no grid editorial. */
  size: 'tall' | 'wide' | 'square' | 'feature';
  caption?: string;
  order: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  source?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  file?: string;
}
