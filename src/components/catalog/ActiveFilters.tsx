'use client';

import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FilterState, Material } from '@/lib/types';
import { CURRENCY, PRICE_RANGE_MAX, PRICE_RANGE_MIN } from '@/lib/constants';
import { categories } from '@/lib/mock-data';

const MATERIAL_LABELS: Record<Material, string> = {
  PET: 'PET',
  GLASS: 'Vidrio',
  HDPE: 'HDPE',
  OTHER: 'Otro',
};

interface ActiveFiltersProps {
  filters: FilterState;
  onRemoveCategory: (slug: string) => void;
  onRemoveMaterial: (m: Material) => void;
  onRemovePrice: () => void;
  onRemoveCapacity: (cap: number) => void;
  onRemoveInStock: () => void;
  onClearAll: () => void;
}

export function ActiveFilters({
  filters,
  onRemoveCategory,
  onRemoveMaterial,
  onRemovePrice,
  onRemoveCapacity,
  onRemoveInStock,
  onClearAll,
}: ActiveFiltersProps) {
  const hasFilters =
    filters.categories.length > 0 ||
    filters.materials.length > 0 ||
    filters.priceRange[0] !== PRICE_RANGE_MIN ||
    filters.priceRange[1] !== PRICE_RANGE_MAX ||
    filters.capacities.length > 0 ||
    filters.inStockOnly;

  if (!hasFilters) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-muted-foreground font-medium">Filtros activos:</span>

      {filters.categories.map((slug) => {
        const cat = categories.find((c) => c.slug === slug);
        return (
          <Badge key={slug} variant="secondary" className="gap-1">
            {cat?.name ?? slug}
            <button onClick={() => onRemoveCategory(slug)} aria-label="Quitar filtro">
              <X className="h-3 w-3" />
            </button>
          </Badge>
        );
      })}

      {filters.materials.map((m) => (
        <Badge key={m} variant="secondary" className="gap-1">
          {MATERIAL_LABELS[m]}
          <button onClick={() => onRemoveMaterial(m)} aria-label="Quitar filtro">
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}

      {(filters.priceRange[0] !== PRICE_RANGE_MIN || filters.priceRange[1] !== PRICE_RANGE_MAX) && (
        <Badge variant="secondary" className="gap-1">
          {CURRENCY} {filters.priceRange[0]}–{filters.priceRange[1]}
          <button onClick={onRemovePrice} aria-label="Quitar filtro">
            <X className="h-3 w-3" />
          </button>
        </Badge>
      )}

      {filters.capacities.map((cap) => (
        <Badge key={cap} variant="secondary" className="gap-1">
          {cap >= 1000 ? `${cap / 1000} L` : `${cap} ml`}
          <button onClick={() => onRemoveCapacity(cap)} aria-label="Quitar filtro">
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}

      {filters.inStockOnly && (
        <Badge variant="secondary" className="gap-1">
          En stock
          <button onClick={onRemoveInStock} aria-label="Quitar filtro">
            <X className="h-3 w-3" />
          </button>
        </Badge>
      )}

      <Button variant="ghost" size="sm" onClick={onClearAll} className="h-6 text-xs text-muted-foreground hover:text-foreground px-2">
        Limpiar todo
      </Button>
    </div>
  );
}
