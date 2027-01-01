/** Carrossel "Por dentro do Studio". Fotos em src/assets/images/studio/. Para trocar a ordem, reordene a lista. */
export interface StudioShot { file: string; alt: string; caption: string }

export const studioShots: StudioShot[] = [
  { file: 'espaco-salao-atendimento.jpg', caption: 'O espaço', alt: 'Interior do salão do Studio Portilho, com cadeiras de atendimento, painel ripado de madeira e equipe trabalhando' },
  { file: 'equipe-cortando.jpg', caption: 'Corte na tesoura', alt: 'Cabeleireiro do Studio Portilho cortando mechas de cabelo com tesoura e pente' },
  { file: 'equipe-corte-no-salao.jpg', caption: 'No salão', alt: 'Cabeleireiro realizando um corte masculino no salão do Studio Portilho' },
  { file: 'unhas-manicure-em-atendimento.jpg', caption: 'Mãos e pés', alt: 'Manicure atendendo uma cliente no Studio Portilho' },
  { file: 'atendimento-feminino-mascara.jpg', caption: 'Atendimento', alt: 'Cabeleireiro finalizando o penteado de uma cliente na recepção do Studio Portilho' },
  { file: 'masculino-selfie-no-salao.jpg', caption: 'Cabelo e barba', alt: 'Cliente com cabelo e barba no salão do Studio Portilho' },
  { file: 'hero.jpg', caption: 'Vista da entrada', alt: 'Interior do Studio Portilho visto pela porta de vidro, com a equipe atendendo as clientes' },
];
