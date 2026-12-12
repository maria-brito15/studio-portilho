import type { GalleryItem } from '../types/business';

/**
 * PORTFÓLIO. Para publicar um trabalho real:
 *  1. Salve a foto em src/assets/images/gallery/ (ex.: feminino-01.jpg)
 *  2. Preencha `file` e ajuste `alt` (descrição da foto) e, se quiser, `caption`.
 * As fotos ficam em src/assets/images/gallery/ (nome por categoria: feminino-01.jpg, masculino-01.jpg, infantil-01.jpg, coloracao-01.jpg); carrossel do espaço em studio/ (src/data/studio.ts).
 * Enquanto nenhum item tiver `file`, o site exibe composições tipográficas por categoria.
 * Assim que houver ao menos uma foto, só os itens com foto aparecem.
 * Tamanhos: feature (4:5 grande), tall (2:3), wide (4:3), square (1:1).
 * O filtro "Coloração e transformações" só aparece quando houver itens dessa categoria.
 */
const items: GalleryItem[] = [
  { id: 'f1', category: 'feminino', size: 'feature', order: 1, file: 'feminino-01.jpg', alt: 'Cabelo feminino longo, ondulado, com reflexos suaves, visto de costas' },
  { id: 'm1', category: 'masculino', size: 'tall', order: 2, file: 'masculino-01.jpg', alt: 'Corte masculino em perfil, com barba aparada' },
  { id: 'c1', category: 'coloracao', size: 'tall', order: 3, file: 'coloracao-01.jpg', alt: 'Coloração com raiz esfumada e pontas em verde, em cabelo longo ondulado' },
  { id: 'i1', category: 'infantil', size: 'feature', order: 4, file: 'infantil-01.jpg', alt: 'Criança sorrindo durante corte de cabelo no Studio Portilho' },
  { id: 'f2', category: 'feminino', size: 'tall', order: 5, file: 'feminino-02.jpg', alt: 'Cabelo feminino castanho com tons acobreados nas pontas' },
  { id: 'c2', category: 'coloracao', size: 'tall', order: 6, file: 'coloracao-02.jpg', alt: 'Cabelo com técnica de loiro esfumado, da raiz acinzentada às pontas claras' },
  { id: 'm2', category: 'masculino', size: 'feature', order: 7, file: 'masculino-02.jpg', alt: 'Corte masculino com cabelo cacheado no topo e laterais degradê' },
  { id: 'f3', category: 'feminino', size: 'square', order: 8, file: 'feminino-07.jpg', alt: 'Corte feminino curto, estilo pixie, visto de costas' },
  { id: 'i2', category: 'infantil', size: 'feature', order: 9, file: 'infantil-02.jpg', alt: 'Criança com corte de cabelo curto e franja' },
  { id: 'c3', category: 'coloracao', size: 'tall', order: 10, file: 'coloracao-03.jpg', alt: 'Cabelo loiro platinado longo e ondulado' },
  { id: 'f4', category: 'feminino', size: 'tall', order: 11, file: 'feminino-03.jpg', alt: 'Cabelo castanho longo com mechas douradas e ondas soltas' },
  { id: 'm3', category: 'masculino', size: 'tall', order: 12, file: 'equipe.jpg', alt: 'Cliente satisfeito ao lado do cabeleireiro após o corte, no Studio Portilho' },
  { id: 'i3', category: 'infantil', size: 'square', order: 13, file: 'infantil-03.jpg', alt: 'Corte infantil moderno, com topo texturizado e laterais curtas' },
  { id: 'c4', category: 'coloracao', size: 'tall', order: 14, file: 'coloracao-04.jpg', alt: 'Cabelo ruivo intenso, longo e ondulado' },
  { id: 'c5', category: 'coloracao', size: 'feature', order: 14.5, file: 'coloracao-05.jpg', alt: 'Cabelo longo com ombré hair, da raiz castanha às pontas douradas' },
  { id: 'f5', category: 'feminino', size: 'feature', order: 15, file: 'feminino-04.jpg', alt: 'Corte feminino em camadas com mechas mel, visto de perfil' },
  { id: 'f6', category: 'feminino', size: 'square', order: 16, file: 'feminino-05.jpg', alt: 'Corte curto feminino com volume e mechas acobreadas' },
  { id: 'f7', category: 'feminino', size: 'feature', order: 17, file: 'feminino-06.jpg', alt: 'Corte chanel curto e liso em tom castanho escuro' },
];

export const gallery = [...items].sort((a, b) => a.order - b.order);

export const categories: { id: 'todos' | GalleryItem['category']; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'feminino', label: 'Feminino' },
  { id: 'masculino', label: 'Masculino' },
  { id: 'infantil', label: 'Infantil' },
  { id: 'coloracao', label: 'Coloração e transformações' },
];
