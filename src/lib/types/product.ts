export type Material = 'PET' | 'GLASS' | 'HDPE' | 'OTHER';
export type ProductBadge = 'NEW_ARRIVAL' | 'BEST_SELLER' | 'ON_SALE' | 'LOW_STOCK';

export interface ProductVariant {
  id: string;
  label: string;
  capacityMl: number;
  price: number;
  stock: number;
  sku: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  categoryId: string;
  category: Category;
  material: Material;
  images: string[];
  variants: ProductVariant[];
  basePrice: number;
  badge?: ProductBadge;
  tags: string[];
  featured: boolean;
  inStock: boolean;
  createdAt: Date;
}

export interface FilterState {
  categories: string[];
  materials: Material[];
  priceRange: [number, number];
  capacities: number[];
  inStockOnly: boolean;
}

export type SortOption = 'price-asc' | 'price-desc' | 'name-asc' | 'newest' | 'featured';
