import type { Service } from '../types/business';
import { messages } from '../config/business';

// Edite textos, CTAs e mensagens de WhatsApp aqui. Imagens: src/assets/images/services/<file>.
export const services: Service[] = [
  {
    id: 'cabelo',
    number: '01',
    title: 'Cabelo',
    text: 'Cuidado e estilo para diferentes momentos e personalidades, com atendimento feminino, masculino e infantil.',
    cta: 'Conhecer os serviços',
    waMessage: messages.hair,
    audiences: ['Feminino', 'Masculino', 'Infantil'],
    image: { file: 'cabelo.jpg', label: 'FOTO DE TRABALHO EM CABELO', alt: 'Trabalho de cabelo realizado no Studio Portilho' },
  },
  {
    id: 'sobrancelhas',
    number: '02',
    title: 'Sobrancelhas',
    text: 'Cuidados para valorizar a expressão e realçar a beleza natural.',
    cta: 'Consultar disponibilidade',
    waMessage: messages.brows,
    image: { file: 'sobrancelhas.jpg', label: 'FOTO DE SOBRANCELHAS', alt: 'Design de sobrancelhas no Studio Portilho' },
  },
  {
    id: 'maos-pes',
    number: '03',
    title: 'Mãos e pés',
    text: 'Momentos de cuidado e atenção dedicados a você.',
    cta: 'Agendar pelo WhatsApp',
    waMessage: messages.nails,
    image: { file: 'maos-pes.jpg', label: 'FOTO DE MANICURE E PEDICURE', alt: 'Cuidados com mãos e pés no Studio Portilho' },
  },
  {
    id: 'cosmeticos',
    number: '04',
    title: 'Cosméticos',
    text: 'Produtos de beleza para complementar sua rotina de cuidados.',
    cta: 'Conhecer os cosméticos',
    waMessage: messages.cosmetics,
    image: { file: 'cosmeticos-servico.jpg', label: 'FOTO DE COSMÉTICOS', alt: 'Cosméticos do Studio Portilho' },
  },
];
