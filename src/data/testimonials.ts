import type { Testimonial } from '../types/business';

/**
 * Somente depoimentos REAIS e autorizados (aqui: avaliações públicas de clientes no Google).
 * Vazio = a seção exibe o estado "a preencher".
 */
export const testimonials: Testimonial[] = [
  { id: 't1', author: 'Henrique Baião', source: 'Avaliação no Google', quote: 'Atendimento nota 1000, competência altíssima de todos profissionais. Sou cliente fiel a muitos anos, super recomendo.' },
  { id: 't2', author: 'Thiago Oliveira', source: 'Avaliação no Google', quote: 'Excelente atendimento, os profissionais são extremamente atenciosos, e profissionais. Toda a minha família frequenta o salão desde 2019 e não pensamos em mudar.' },
  { id: 't3', author: 'Luciana Lanza', source: 'Avaliação no Google', quote: 'Adoro fazer minhas mechas e meus cortes com o Tiago. Confio demais! Profissionais competentes estão no Studio Portilho!' },
  { id: 't4', author: 'Henriqueta Sanches', source: 'Avaliação no Google', quote: 'Profissionais super competentes! Thiago entende o que queremos em nossos cabelos! Manicures especialíssima! Lugar de uma energia sem par!' },
];
