import type { Service } from '../types/business';
import { messages } from '../config/business';

// Edite textos, CTAs e mensagens de WhatsApp aqui. Fotos: src/assets/images/<file> (sem arquivo = composição gráfica).
export const services: Service[] = [
  {
    id: 'cabelo', number: '01', title: 'Cabelo', variant: 'hair',
    text: 'Corte, coloração, mechas e finalização para mulheres, homens e crianças, sempre do jeito que combina com você.',
    cta: 'Agendar cabelo', waMessage: messages.hair,
    audiences: ['Feminino', 'Masculino', 'Infantil'],
    image: { file: 'cabelo.jpg', alt: 'Cabelo longo e ondulado com tons castanhos e acobreados, trabalho do Studio Portilho' },
  },
  {
    id: 'sobrancelhas', number: '02', title: 'Sobrancelhas', variant: 'brows',
    text: 'Design e cuidado para emoldurar o olhar e realçar a sua expressão.',
    cta: 'Agendar sobrancelhas', waMessage: messages.brows,
    image: { file: 'sobrancelhas.jpg', alt: 'Design de sobrancelhas com micropigmentação, em atendimento no Studio Portilho' },
  },
  {
    id: 'maos-pes', number: '03', title: 'Mãos e pés', variant: 'nails',
    text: 'Manicure e pedicure com capricho, para sair daqui com as unhas impecáveis.',
    cta: 'Agendar mãos e pés', waMessage: messages.nails,
    image: { file: 'maos-pes.jpg', alt: 'Mãos com unhas esmaltadas em vermelho escuro' },
  },
  {
    id: 'cosmeticos', number: '04', title: 'Cosméticos', variant: 'cosmetics',
    text: 'Produtos profissionais para manter em casa o resultado que você levou do salão.',
    cta: 'Consultar produtos', waMessage: messages.cosmetics,
    image: { file: 'cosmeticos-servico.jpg', alt: 'Cosméticos do Studio Portilho' },
  },
];
