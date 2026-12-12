import { business } from '../config/business';

export const hasWhatsApp = /^\d{10,15}$/.test(business.whatsappNumber);
export const hasInstagram = /^https:\/\//.test(business.instagramUrl);
/** Há ao menos um canal de contato direto configurado. */
export const hasContact = hasWhatsApp || hasInstagram;

/** URL do WhatsApp com mensagem pré-preenchida, ou null se o número não estiver configurado. */
export function buildWhatsAppUrl(message: string): string | null {
  if (!hasWhatsApp) return null;
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ContactLink { href: string; external: boolean }

/**
 * Destino de um CTA de contato: WhatsApp (com a mensagem) → Instagram (alternativa) → seção de contato.
 * Nunca gera número ou link fictício.
 */
export function contactLink(message: string): ContactLink {
  const wa = buildWhatsAppUrl(message);
  if (wa) return { href: wa, external: true };
  if (hasInstagram) return { href: business.instagramUrl, external: true };
  return { href: '#contato', external: false };
}

/** Atributos de abertura para links externos. */
export const linkAttrs = (l: ContactLink) => (l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {});
