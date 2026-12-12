/**
 * Slots de imagem do site. Para trocar um placeholder, coloque o arquivo
 * indicado em src/assets/images/ (nome exato) — nenhuma outra edição é necessária.
 */
export const slots = {
  hero: {
    file: 'hero.jpg',
    label: 'FOTO PRINCIPAL DO STUDIO',
    alt: 'Atendimento no Studio Portilho Hair Beauty, em Lourdes, Belo Horizonte',
  },
  ambiente: {
    file: 'ambiente.jpg',
    label: 'FOTO DO AMBIENTE',
    alt: 'Ambiente do Studio Portilho Hair Beauty',
  },
  equipe: {
    file: 'equipe.jpg',
    label: 'FOTO DA EQUIPE',
    alt: 'Equipe do Studio Portilho Hair Beauty',
  },
  experiencia: {
    file: 'experiencia.jpg',
    label: 'FOTO DE ATENDIMENTO',
    alt: 'Cliente sendo atendida no Studio Portilho',
  },
  cosmeticos: {
    file: 'cosmeticos.jpg',
    label: 'FOTO DE COSMÉTICOS',
    alt: 'Cosméticos disponíveis no Studio Portilho',
  },
} as const;
