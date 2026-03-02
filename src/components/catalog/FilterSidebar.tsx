'use client';

import { FilterAccordion } from './FilterAccordion';
import { FilterState, Material } from '@/lib/types';
import { PRICE_RANGE_MAX, PRICE_RANGE_MIN } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  onToggleCategory: (slug: string) => void;
  onToggleMaterial: (m: Material) => void;
  onPriceChange: (range: [number, number]) => void;
  onToggleCapacity: (cap: number) => void;
  onToggleInStock: () => void;
  onClearAll: () => void;
}

export function FilterSidebar({ filters, onClearAll, ...rest }: FilterSidebarProps) {
  const hasFilters =
    filters.categories.length > 0 ||
    filters.materials.length > 0 ||
    filters.priceRange[0] !== PRICE_RANGE_MIN ||
    filters.priceRange[1] !== PRICE_RANGE_MAX ||
    filters.capacities.length > 0 ||
    filters.inStockOnly;

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#0d9488]" />
          <span className="font-semibold text-sm">Filtros</span>
        </div>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={onClearAll} className="h-7 text-xs text-muted-foreground">
            Limpiar
          </Button>
        )}
      </div>

      <FilterAccordion filters={filters} {...rest} />
    </aside>
  );
}
