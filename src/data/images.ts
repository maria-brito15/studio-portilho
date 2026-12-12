/**
 * Slots de imagem do site. Coloque o arquivo indicado em src/assets/images/ (nome exato) e ele
 * substitui automaticamente a composição gráfica da marca — nenhuma outra edição é necessária.
 */
export const slots = {
  hero: { file: 'hero.jpg', alt: 'Atendimento no Studio Portilho Hair Beauty, em Lourdes, Belo Horizonte' },
  ambiente: { file: 'ambiente.jpg', alt: 'Ambiente do Studio Portilho Hair Beauty' },
  equipe: { file: 'equipe.jpg', alt: 'Equipe do Studio Portilho Hair Beauty' },
  cosmeticos: { file: 'cosmeticos.jpg', alt: 'Cosméticos disponíveis no Studio Portilho' },
} as const;
