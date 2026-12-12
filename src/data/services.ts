import type { Service } from '../types/business';
import { messages } from '../config/business';

// Edite textos, CTAs e mensagens de WhatsApp aqui. Fotos: src/assets/images/<file> (sem arquivo = composição gráfica).
export const services: Service[] = [
  {
    id: 'cabelo', number: '01', title: 'Cabelo', variant: 'hair',
    text: 'Cuidado e estilo para diferentes momentos e personalidades, com atendimento feminino, masculino e infantil.',
    cta: 'Agendar pelo WhatsApp', waMessage: messages.hair,
    audiences: ['Feminino', 'Masculino', 'Infantil'],
    image: { file: 'cabelo.jpg', alt: 'Trabalho de cabelo realizado no Studio Portilho' },
  },
  {
    id: 'sobrancelhas', number: '02', title: 'Sobrancelhas', variant: 'brows',
    text: 'Cuidados para valorizar a expressão e realçar a beleza natural.',
    cta: 'Consultar disponibilidade', waMessage: messages.brows,
    image: { file: 'sobrancelhas.jpg', alt: 'Cuidados com sobrancelhas no Studio Portilho' },
  },
  {
    id: 'maos-pes', number: '03', title: 'Mãos e pés', variant: 'nails',
    text: 'Momentos de cuidado e atenção dedicados a você.',
    cta: 'Agendar pelo WhatsApp', waMessage: messages.nails,
    image: { file: 'maos-pes.jpg', alt: 'Cuidados com mãos e pés no Studio Portilho' },
  },
  {
    id: 'cosmeticos', number: '04', title: 'Cosméticos', variant: 'cosmetics',
    text: 'Produtos de beleza para complementar sua rotina de cuidados.',
    cta: 'Consultar disponibilidade', waMessage: messages.cosmetics,
    image: { file: 'cosmeticos-servico.jpg', alt: 'Cosméticos do Studio Portilho' },
  },
];
