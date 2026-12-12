import type { Service } from '../types/business';
import { messages } from '../config/business';

// Edite textos, CTAs e mensagens de WhatsApp aqui. Fotos: src/assets/images/<file> (sem arquivo = composição gráfica).
export const services: Service[] = [
  {
    id: 'cabelo', number: '01', title: 'Cabelo', variant: 'hair',
    text: 'Cuidado e estilo para diferentes momentos e personalidades, com atendimento feminino, masculino e infantil.',
    cta: 'Agendar cabelo', waMessage: messages.hair,
    audiences: ['Feminino', 'Masculino', 'Infantil'],
    image: { file: 'cabelo.jpg', alt: 'Cabelo longo e ondulado com tons castanhos e acobreados, trabalho do Studio Portilho' },
  },
  {
    id: 'sobrancelhas', number: '02', title: 'Sobrancelhas', variant: 'brows',
    text: 'Cuidados para valorizar a expressão e realçar a beleza natural.',
    cta: 'Agendar sobrancelhas', waMessage: messages.brows,
    image: { file: 'sobrancelhas.jpg', alt: 'Design de sobrancelhas com micropigmentação, em atendimento no Studio Portilho' },
  },
  {
    id: 'maos-pes', number: '03', title: 'Mãos e pés', variant: 'nails',
    text: 'Momentos de cuidado e atenção dedicados a você.',
    cta: 'Agendar mãos e pés', waMessage: messages.nails,
    image: { file: 'maos-pes.jpg', alt: 'Mãos com unhas esmaltadas em vermelho escuro' },
  },
  {
    id: 'cosmeticos', number: '04', title: 'Cosméticos', variant: 'cosmetics',
    text: 'Produtos de beleza para complementar sua rotina de cuidados.',
    cta: 'Consultar produtos', waMessage: messages.cosmetics,
    image: { file: 'cosmeticos-servico.jpg', alt: 'Cosméticos do Studio Portilho' },
  },
];
