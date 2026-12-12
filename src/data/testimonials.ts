import type { Testimonial } from '../types/business';

/**
 * Somente depoimentos REAIS e autorizados. Exemplo:
 * { id: 't1', quote: 'Texto do depoimento…', author: 'Nome autorizado', source: 'Instagram' }
 * Vazio = a seção exibe o estado "a preencher".
 */
export const testimonials: Testimonial[] = [];
