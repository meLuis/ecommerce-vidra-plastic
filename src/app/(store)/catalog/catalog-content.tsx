'use client';

import { useMemo } from 'react';
import { useFilters } from '@/hooks/use-filters';
import { products } from '@/lib/mock-data';
import { Product, FilterState, Material, SortOption } from '@/lib/types';
import { Breadcrumb } from '@/components/catalog/Breadcrumb';
import { FilterSidebar } from '@/components/catalog/FilterSidebar';
import { MobileFilterDrawer } from '@/components/catalog/MobileFilterDrawer';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { SortDropdown } from '@/components/catalog/SortDropdown';
import { ActiveFilters } from '@/components/catalog/ActiveFilters';
import { PRICE_RANGE_MAX, PRICE_RANGE_MIN } from '@/lib/constants';

function applyFilters(items: Product[], filters: FilterState, sort: SortOption): Product[] {
  let result = [...items];

  if (filters.categories.length > 0) {
    result = result.filter((p) => filters.categories.includes(p.category.slug));
  }
  if (filters.materials.length > 0) {
    result = result.filter((p) => filters.materials.includes(p.material));
  }
  if (filters.priceRange[0] !== PRICE_RANGE_MIN || filters.priceRange[1] !== PRICE_RANGE_MAX) {
    result = result.filter((p) => p.basePrice >= filters.priceRange[0] && p.basePrice <= filters.priceRange[1]);
  }
  if (filters.capacities.length > 0) {
    result = result.filter((p) =>
      p.variants.some((v) => filters.capacities.includes(v.capacityMl))
    );
  }
  if (filters.inStockOnly) {
    result = result.filter((p) => p.inStock);
  }

  switch (sort) {
    case 'price-asc': result.sort((a, b) => a.basePrice - b.basePrice); break;
    case 'price-desc': result.sort((a, b) => b.basePrice - a.basePrice); break;
    case 'name-asc': result.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'newest': result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()); break;
    case 'featured': result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
  }

  return result;
}

export function CatalogContent() {
  const { filters, sort, updateFilters, clearFilters } = useFilters();

  const filtered = useMemo(() => applyFilters(products, filters, sort), [filters, sort]);

  const handleToggleCategory = (slug: string) => {
    const categories = filters.categories.includes(slug)
      ? filters.categories.filter((c) => c !== slug)
      : [...filters.categories, slug];
    updateFilters({ categories });
  };

  const handleToggleMaterial = (m: Material) => {
    const materials = filters.materials.includes(m)
      ? filters.materials.filter((x) => x !== m)
      : [...filters.materials, m];
    updateFilters({ materials });
  };

  const handlePriceChange = (priceRange: [number, number]) => updateFilters({ priceRange });

  const handleToggleCapacity = (cap: number) => {
    const capacities = filters.capacities.includes(cap)
      ? filters.capacities.filter((c) => c !== cap)
      : [...filters.capacities, cap];
    updateFilters({ capacities });
  };

  const handleToggleInStock = () => updateFilters({ inStockOnly: !filters.inStockOnly });

  const handleSortChange = (newSort: SortOption) => updateFilters({}, newSort);

  const filterProps = {
    filters,
    onToggleCategory: handleToggleCategory,
    onToggleMaterial: handleToggleMaterial,
    onPriceChange: handlePriceChange,
    onToggleCapacity: handleToggleCapacity,
    onToggleInStock: handleToggleInStock,
    onClearAll: clearFilters,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: 'Catálogo' }]} />

      <div className="mt-6 flex flex-col gap-4">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Catálogo</h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {filtered.length} producto{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <MobileFilterDrawer {...filterProps} />
            <SortDropdown value={sort} onChange={handleSortChange} />
          </div>
        </div>

        {/* Active filters */}
        <ActiveFilters
          filters={filters}
          onRemoveCategory={(slug) => handleToggleCategory(slug)}
          onRemoveMaterial={(m) => handleToggleMaterial(m)}
          onRemovePrice={() => updateFilters({ priceRange: [PRICE_RANGE_MIN, PRICE_RANGE_MAX] })}
          onRemoveCapacity={(cap) => handleToggleCapacity(cap)}
          onRemoveInStock={() => updateFilters({ inStockOnly: false })}
          onClearAll={clearFilters}
        />

        {/* Main grid */}
        <div className="flex gap-8">
          {/* Sidebar — hidden on mobile */}
          <div className="hidden md:block w-64 shrink-0">
            <div className="sticky top-24">
              <FilterSidebar {...filterProps} />
            </div>
          </div>

          {/* Products */}
          <div className="flex-1 min-w-0">
            <ProductGrid products={filtered} />
          </div>
        </div>
      </div>
    </div>
  );
}
