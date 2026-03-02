import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Frascos PET',
    slug: 'frascos-pet',
    description: 'Frascos de plástico PET transparente para productos líquidos y sólidos.',
    imageUrl: 'https://placehold.co/400x300/e2e8f0/1e3a5f?text=Frascos+PET',
    productCount: 8,
  },
  {
    id: 'cat-2',
    name: 'Pisetas',
    slug: 'pisetas',
    description: 'Pisetas de plástico con pico dosificador para laboratorio y uso industrial.',
    imageUrl: 'https://placehold.co/400x300/e2e8f0/1e3a5f?text=Pisetas',
    productCount: 4,
  },
  {
    id: 'cat-3',
    name: 'Galoneras',
    slug: 'galoneras',
    description: 'Galoneras de HDPE resistentes para almacenamiento de líquidos en volumen.',
    imageUrl: 'https://placehold.co/400x300/e2e8f0/1e3a5f?text=Galoneras',
    productCount: 4,
  },
  {
    id: 'cat-4',
    name: 'Frascos Goteros de Vidrio',
    slug: 'frascos-goteros-vidrio',
    description: 'Frascos goteros de vidrio para aceites esenciales, tinturas y sueros.',
    imageUrl: 'https://placehold.co/400x300/e2e8f0/1e3a5f?text=Goteros+Vidrio',
    productCount: 5,
  },
  {
    id: 'cat-5',
    name: 'Envases de Vidrio',
    slug: 'envases-vidrio',
    description: 'Frascos y botellas de vidrio para conservas, cosméticos y alimentos.',
    imageUrl: 'https://placehold.co/400x300/e2e8f0/1e3a5f?text=Envases+Vidrio',
    productCount: 5,
  },
  {
    id: 'cat-6',
    name: 'Tapas y Accesorios',
    slug: 'tapas-accesorios',
    description: 'Tapas de rosca, spray, bomba y accesorios para todo tipo de envases.',
    imageUrl: 'https://placehold.co/400x300/e2e8f0/1e3a5f?text=Tapas',
    productCount: 4,
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug);
