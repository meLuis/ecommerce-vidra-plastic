import { SortOption } from './types';

export const SITE_NAME = 'Vidra Plastic';
export const SITE_DESCRIPTION = 'Envases de vidrio y plástico de alta calidad para tu negocio';
export const CURRENCY = 'S/.';
export const CURRENCY_CODE = 'PEN';

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/catalog', label: 'Catálogo' },
  { href: '/catalog?category=frascos-pet', label: 'PET' },
  { href: '/catalog?material=GLASS', label: 'Vidrio' },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Destacados' },
  { value: 'newest', label: 'Más nuevos' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name-asc', label: 'Nombre A-Z' },
];

export const DEPARTMENTS = [
  'Lima', 'Arequipa', 'La Libertad', 'Piura', 'Cusco',
  'Lambayeque', 'Junín', 'Ancash', 'Loreto', 'Cajamarca',
  'Puno', 'Ica', 'Ucayali', 'San Martín', 'Tacna',
];

export const PRICE_RANGE_MAX = 50;
export const PRICE_RANGE_MIN = 0;

export const CAPACITY_OPTIONS = [50, 100, 125, 250, 500, 1000, 2000, 5000];
