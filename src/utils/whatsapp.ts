import { business, messages } from '../config/business';

export const hasWhatsApp = /^\d{10,15}$/.test(business.whatsappNumber);

/** Link do WhatsApp com mensagem contextual. Sem número configurado, leva à seção de contato. */
export function whatsappHref(message: string = messages.general): string {
  if (!hasWhatsApp) return '#contato';
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const external = (href: string) => href.startsWith('http');
