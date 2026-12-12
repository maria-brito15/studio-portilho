import type { GalleryItem } from '../types/business';

/**
 * PORTFÓLIO. Para publicar um trabalho real:
 *  1. Salve a foto em src/assets/images/gallery/ (ex.: feminino-01.jpg)
 *  2. Preencha `file`, ajuste `alt` e (opcional) `caption`.
 * Itens sem `file` aparecem como placeholders identificados.
 * Adicione/remova itens livremente; a ordem segue `order`.
 * O filtro "Coloração e transformações" só aparece quando houver itens dessa categoria.
 */
const items: GalleryItem[] = [
  { id: 'f1', category: 'feminino', size: 'feature', order: 1, label: 'FOTO DE TRABALHO FEMININO', alt: 'Trabalho feminino realizado no Studio Portilho' },
  { id: 'm1', category: 'masculino', size: 'tall', order: 2, label: 'FOTO DE CORTE MASCULINO', alt: 'Corte masculino realizado no Studio Portilho' },
  { id: 'f2', category: 'feminino', size: 'square', order: 3, label: 'FOTO DE TRABALHO FEMININO', alt: 'Corte feminino realizado no Studio Portilho' },
  { id: 'i1', category: 'infantil', size: 'tall', order: 4, label: 'FOTO DE ATENDIMENTO INFANTIL', alt: 'Atendimento infantil no Studio Portilho' },
  { id: 'f3', category: 'feminino', size: 'tall', order: 5, label: 'FOTO DE TRABALHO FEMININO', alt: 'Finalização feminina realizada no Studio Portilho' },
  { id: 'm2', category: 'masculino', size: 'wide', order: 6, label: 'FOTO DE CORTE MASCULINO', alt: 'Corte masculino realizado no Studio Portilho' },
  { id: 'i2', category: 'infantil', size: 'square', order: 7, label: 'FOTO DE ATENDIMENTO INFANTIL', alt: 'Corte infantil realizado no Studio Portilho' },
  { id: 'f4', category: 'feminino', size: 'square', order: 8, label: 'FOTO DE TRABALHO FEMININO', alt: 'Trabalho feminino realizado no Studio Portilho' },
];

export const gallery = [...items].sort((a, b) => a.order - b.order);

export const categories: { id: 'todos' | GalleryItem['category']; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'feminino', label: 'Feminino' },
  { id: 'masculino', label: 'Masculino' },
  { id: 'infantil', label: 'Infantil' },
  { id: 'coloracao', label: 'Coloração e transformações' },
];
