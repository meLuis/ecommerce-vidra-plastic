'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { FilterState, Material, SortOption } from '@/lib/types';
import { PRICE_RANGE_MAX, PRICE_RANGE_MIN } from '@/lib/constants';

export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getFilters = useCallback((): FilterState => {
    const categories = searchParams.getAll('category');
    const materials = searchParams.getAll('material') as Material[];
    const minPrice = Number(searchParams.get('minPrice') ?? PRICE_RANGE_MIN);
    const maxPrice = Number(searchParams.get('maxPrice') ?? PRICE_RANGE_MAX);
    const capacities = searchParams.getAll('capacity').map(Number);
    const inStockOnly = searchParams.get('inStock') === 'true';
    return { categories, materials, priceRange: [minPrice, maxPrice], capacities, inStockOnly };
  }, [searchParams]);

  const getSort = useCallback((): SortOption => {
    return (searchParams.get('sort') as SortOption) ?? 'featured';
  }, [searchParams]);

  const updateFilters = useCallback(
    (filters: Partial<FilterState>, sort?: SortOption) => {
      const params = new URLSearchParams();
      const current = getFilters();
      const merged = { ...current, ...filters };

      merged.categories.forEach((c) => params.append('category', c));
      merged.materials.forEach((m) => params.append('material', m));
      if (merged.priceRange[0] !== PRICE_RANGE_MIN) params.set('minPrice', String(merged.priceRange[0]));
      if (merged.priceRange[1] !== PRICE_RANGE_MAX) params.set('maxPrice', String(merged.priceRange[1]));
      merged.capacities.forEach((c) => params.append('capacity', String(c)));
      if (merged.inStockOnly) params.set('inStock', 'true');

      const currentSort = sort ?? getSort();
      if (currentSort !== 'featured') params.set('sort', currentSort);

      router.push(`${pathname}?${params.toString()}`);
    },
    [getFilters, getSort, pathname, router]
  );

  const clearFilters = useCallback(() => {
    router.push(pathname);
  }, [pathname, router]);

  const hasActiveFilters = useCallback((): boolean => {
    const f = getFilters();
    return (
      f.categories.length > 0 ||
      f.materials.length > 0 ||
      f.priceRange[0] !== PRICE_RANGE_MIN ||
      f.priceRange[1] !== PRICE_RANGE_MAX ||
      f.capacities.length > 0 ||
      f.inStockOnly
    );
  }, [getFilters]);

  return { filters: getFilters(), sort: getSort(), updateFilters, clearFilters, hasActiveFilters };
}
