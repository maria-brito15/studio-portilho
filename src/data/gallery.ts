import type { GalleryItem } from '../types/business';

/**
 * PORTFÓLIO. Para publicar um trabalho real:
 *  1. Salve a foto em src/assets/images/gallery/ (ex.: feminino-01.jpg)
 *  2. Preencha `file` e ajuste `alt` (descrição da foto) e, se quiser, `caption`.
 * Enquanto nenhum item tiver `file`, o site exibe composições tipográficas por categoria.
 * Assim que houver ao menos uma foto, só os itens com foto aparecem.
 * Tamanhos: feature (4:5 grande), tall (2:3), wide (4:3), square (1:1).
 * O filtro "Coloração e transformações" só aparece quando houver itens dessa categoria.
 */
const items: GalleryItem[] = [
  { id: 'f1', category: 'feminino', size: 'feature', order: 1, alt: 'Trabalho feminino realizado no Studio Portilho' },
  { id: 'm1', category: 'masculino', size: 'tall', order: 2, alt: 'Corte masculino realizado no Studio Portilho' },
  { id: 'f2', category: 'feminino', size: 'square', order: 3, alt: 'Corte feminino realizado no Studio Portilho' },
  { id: 'i1', category: 'infantil', size: 'tall', order: 4, alt: 'Atendimento infantil no Studio Portilho' },
  { id: 'f3', category: 'feminino', size: 'tall', order: 5, alt: 'Finalização feminina realizada no Studio Portilho' },
  { id: 'm2', category: 'masculino', size: 'wide', order: 6, alt: 'Corte masculino realizado no Studio Portilho' },
  { id: 'i2', category: 'infantil', size: 'square', order: 7, alt: 'Corte infantil realizado no Studio Portilho' },
  { id: 'f4', category: 'feminino', size: 'square', order: 8, alt: 'Trabalho feminino realizado no Studio Portilho' },
];

export const gallery = [...items].sort((a, b) => a.order - b.order);

export const categories: { id: 'todos' | GalleryItem['category']; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'feminino', label: 'Feminino' },
  { id: 'masculino', label: 'Masculino' },
  { id: 'infantil', label: 'Infantil' },
  { id: 'coloracao', label: 'Coloração e transformações' },
];
