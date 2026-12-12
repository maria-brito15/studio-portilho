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
  general: 'Olá, tudo bem? Conheci o Studio Portilho pelo site e adoraria saber mais sobre os atendimentos. Obrigada!',
  booking: 'Olá, tudo bem? Conheci o Studio Portilho pelo site e gostaria de agendar um horário. Quais dias e horários vocês têm disponíveis? Obrigada!',
  hair: 'Olá, tudo bem? Gostaria de agendar um horário de cabelo no Studio Portilho. Podem me ajudar com os horários disponíveis? Obrigada!',
  brows: 'Olá, tudo bem? Gostaria de agendar um horário para cuidar das minhas sobrancelhas. Quando vocês têm disponibilidade? Obrigada!',
  nails: 'Olá, tudo bem? Gostaria de agendar um horário de mãos e pés. Podem me informar a disponibilidade? Obrigada!',
  cosmetics: 'Olá, tudo bem? Fiquei curiosa com os cosméticos do Studio Portilho. Podem me contar quais produtos vocês têm disponíveis? Obrigada!',
  about: 'Olá, tudo bem? Gostaria de conhecer melhor o Studio Portilho e bater um papo com a equipe. Obrigada!',
  contact: 'Olá, tudo bem? Gostaria de agendar o meu horário no Studio Portilho. Qual a melhor forma de combinarmos? Obrigada!',
  /** Portfólio: a mensagem acompanha a categoria selecionada no filtro. */
  portfolio: {
    todos: 'Olá, tudo bem? Vi os trabalhos do Studio Portilho no site e me encantei! Gostaria de conversar sobre o meu visual. Obrigada!',
    feminino: 'Olá, tudo bem? Vi os trabalhos femininos do Studio Portilho no site e adorei! Gostaria de conversar sobre um visual para mim. Obrigada!',
    masculino: 'Olá, tudo bem? Vi os trabalhos masculinos do Studio Portilho no site e gostei muito! Gostaria de conversar sobre um visual para mim. Obrigado!',
    infantil: 'Olá, tudo bem? Vi os cortes infantis do Studio Portilho no site e gostaria de agendar um horário para o meu filho(a). Obrigado(a)!',
    coloracao: 'Olá, tudo bem? Vi as colorações e transformações do Studio Portilho no site e fiquei apaixonada! Gostaria de conversar sobre um visual assim para mim. Obrigada!',
  },
};
