import { business, messages } from '../config/business';

export const hasWhatsApp = /^\d{10,15}$/.test(business.whatsappNumber);

/** Link do WhatsApp com mensagem contextual. Sem número configurado, leva à seção de contato. */
export function whatsappHref(message: string = messages.general): string {
  if (!hasWhatsApp) return '#contato';
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** CTA principal: só promete "agendar" quando o WhatsApp está configurado. */
export function bookingCta(message: string = messages.booking) {
  return hasWhatsApp
    ? { href: whatsappHref(message), label: 'Agendar atendimento', external: true }
    : { href: '#contato', label: 'Como chegar', external: false };
}

/** Rótulo de CTA de serviço: honesto quando não há WhatsApp. */
export const serviceCta = (label: string) => (hasWhatsApp ? label : 'Como chegar');
