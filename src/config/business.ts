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
  whatsappNumber: '',

  // [PREENCHER LINK DO INSTAGRAM] — URL completa do perfil oficial
  instagramUrl: '',

  // [CONFIRMAR HORÁRIOS DE FUNCIONAMENTO] — ex.: [{ days: 'Terça a sexta', hours: '09h às 19h' }]
  openingHours: null,

  // Marcas de cosméticos confirmadas, ex.: ['Marca A', 'Marca B']. Vazio = seção dedicada oculta (a menos que haja foto).
  cosmeticsBrands: [],
};

export const fullAddress = `${business.address}, ${business.neighborhood}, ${business.city} - ${business.state}, ${business.postalCode}`;

const query = encodeURIComponent(`${business.name}, ${fullAddress}, Brasil`);
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${query}`;
export const mapsEmbed = `https://www.google.com/maps?q=${query}&output=embed`;

export const messages = {
  general: 'Olá! Conheci o Studio Portilho pelo site e gostaria de mais informações.',
  booking: 'Olá! Conheci o Studio Portilho pelo site e gostaria de agendar um atendimento.',
  hair: 'Olá! Conheci o Studio Portilho pelo site e gostaria de saber mais sobre os serviços de cabelo.',
  brows: 'Olá! Conheci o Studio Portilho pelo site e gostaria de saber mais sobre os cuidados com sobrancelhas.',
  nails: 'Olá! Conheci o Studio Portilho pelo site e gostaria de saber mais sobre os serviços de mãos e pés.',
  cosmetics: 'Olá! Gostaria de conhecer os cosméticos disponíveis no Studio Portilho.',
};
