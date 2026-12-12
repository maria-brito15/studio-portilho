export type Category = 'feminino' | 'masculino' | 'infantil' | 'coloracao';
export type Variant = 'hero' | 'hair' | 'brows' | 'nails' | 'cosmetics' | 'ambient' | 'team';

export interface OpeningHoursEntry {
  /** Ex.: "Segunda a sexta" */
  days: string;
  /** Ex.: "09h às 19h" */
  hours: string;
  /** Para o Google (JSON-LD): dias em inglês (schema.org) e horários HH:MM. */
  dayOfWeek: string[];
  opens: string;
  closes: string;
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
  /** null = ainda não confirmado (a seção/linha não é exibida). */
  openingHours: OpeningHoursEntry[] | null;
  /** Marcas confirmadas. Vazio = a seção de cosméticos só aparece se houver foto. */
  cosmeticsBrands: string[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  text: string;
  cta: string;
  waMessage: string;
  variant: Variant;
  /** Arquivo em src/assets/images/. Ausente = composição gráfica da marca. */
  image: { file: string; alt: string };
  audiences?: string[];
}

export interface GalleryItem {
  id: string;
  /** Arquivo em src/assets/images/gallery/. Ausente = item não é exibido quando já há fotos reais. */
  file?: string;
  alt: string;
  category: Category;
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
