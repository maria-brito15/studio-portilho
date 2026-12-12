import type { Business } from '../types/business';

/**
 * ÚNICA fonte das informações comerciais.
 * Campos vazios / null fazem o site omitir a informação (ou adaptar o CTA) e nunca
 * geram links falsos. Veja PENDENCIAS_CONTEUDO.md.
 */
export const business: Business = {
  name: 'Studio Portilho Hair Beauty',
  shortName: 'Studio Portilho',
  tagline: 'Ressalte a sua beleza.',
  address: 'Rua Alvarenga Peixoto, 534, Loja 09',
  neighborhood: 'Lourdes',
  city: 'Belo Horizonte',
  state: 'MG',
  postalCode: '30180-120',

  // [PREENCHER NÚMERO DO WHATSAPP] — somente dígitos, com 55 + DDD. Ex.: "5531912345678"
  whatsappNumber: '553171173280',

  // Perfil oficial do Studio no Instagram
  instagramUrl: 'https://www.instagram.com/studioportilho/',

  // Horário informado pelo Studio: terça a sábado, das 9h às 18h
  openingHours: [
    { days: 'Terça a sábado', hours: '9h às 18h', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
  ],

  // Marcas de cosméticos confirmadas, ex.: ['Marca A', 'Marca B']. Vazio = seção dedicada oculta (a menos que haja foto).
  cosmeticsBrands: [],
};

export const fullAddress = `${business.address}, ${business.neighborhood}, ${business.city} - ${business.state}, ${business.postalCode}`;

const query = encodeURIComponent(`${business.name}, ${fullAddress}, Brasil`);
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${query}`;
export const mapsEmbed = `https://www.google.com/maps?q=${query}&output=embed`;

/**
 * Mensagens pré-preenchidas (WhatsApp). Cada CTA do site usa a sua.
 * Ajuste o texto aqui; nenhum componente precisa ser editado.
 */
export const messages = {
  general: 'Olá! Conheci o Studio Portilho pelo site e gostaria de mais informações.',
  booking: 'Olá! Conheci o Studio Portilho pelo site e gostaria de agendar um horário.',
  hair: 'Olá! Gostaria de agendar um horário para cabelo no Studio Portilho. Poderiam me ajudar?',
  brows: 'Olá! Gostaria de consultar um horário para atendimento de sobrancelhas.',
  nails: 'Olá! Gostaria de agendar um atendimento para mãos e pés.',
  cosmetics: 'Olá! Gostaria de saber quais cosméticos estão disponíveis no Studio Portilho.',
  about: 'Olá! Gostaria de conhecer o Studio Portilho e conversar com a equipe.',
  contact: 'Olá! Gostaria de agendar o meu horário no Studio Portilho.',
  /** Portfólio: a mensagem acompanha a categoria selecionada no filtro. */
  portfolio: {
    todos: 'Olá! Vi os trabalhos do Studio Portilho no site e gostaria de conversar sobre o meu visual.',
    feminino: 'Olá! Vi os trabalhos femininos do Studio Portilho no site e gostaria de conversar sobre um visual para mim.',
    masculino: 'Olá! Vi os trabalhos masculinos do Studio Portilho no site e gostaria de conversar sobre um visual para mim.',
    infantil: 'Olá! Vi os trabalhos infantis do Studio Portilho no site e gostaria de conversar sobre um visual para o meu filho(a).',
    coloracao: 'Olá! Vi os trabalhos de coloração e transformação do Studio Portilho no site e gostaria de conversar sobre um visual para mim.',
  },
};
