'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { FilterState, Material } from '@/lib/types';
import { categories } from '@/lib/mock-data';
import { CAPACITY_OPTIONS } from '@/lib/constants';
import { PriceRangeSlider } from './PriceRangeSlider';

const MATERIALS: { value: Material; label: string }[] = [
  { value: 'PET', label: 'PET (Plástico transparente)' },
  { value: 'GLASS', label: 'Vidrio' },
  { value: 'HDPE', label: 'HDPE (Plástico rígido)' },
  { value: 'OTHER', label: 'Otro' },
];

interface FilterAccordionProps {
  filters: FilterState;
  onToggleCategory: (slug: string) => void;
  onToggleMaterial: (m: Material) => void;
  onPriceChange: (range: [number, number]) => void;
  onToggleCapacity: (cap: number) => void;
  onToggleInStock: () => void;
}

export function FilterAccordion({
  filters,
  onToggleCategory,
  onToggleMaterial,
  onPriceChange,
  onToggleCapacity,
  onToggleInStock,
}: FilterAccordionProps) {
  return (
    <Accordion type="multiple" defaultValue={['categories', 'materials', 'price']} className="w-full">
      {/* Categorías */}
      <AccordionItem value="categories">
        <AccordionTrigger className="text-sm font-semibold">Categoría</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2 pt-1">
            {categories.map((cat) => (
              <div key={cat.id} className="flex items-center gap-2">
                <Checkbox
                  id={`cat-${cat.id}`}
                  checked={filters.categories.includes(cat.slug)}
                  onCheckedChange={() => onToggleCategory(cat.slug)}
                />
                <Label htmlFor={`cat-${cat.id}`} className="text-sm font-normal cursor-pointer flex-1">
                  <span>{cat.name}</span>
                  <span className="text-muted-foreground ml-1">({cat.productCount})</span>
                </Label>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Material */}
      <AccordionItem value="materials">
        <AccordionTrigger className="text-sm font-semibold">Material</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2 pt-1">
            {MATERIALS.map((m) => (
              <div key={m.value} className="flex items-center gap-2">
                <Checkbox
                  id={`mat-${m.value}`}
                  checked={filters.materials.includes(m.value)}
                  onCheckedChange={() => onToggleMaterial(m.value)}
                />
                <Label htmlFor={`mat-${m.value}`} className="text-sm font-normal cursor-pointer">
                  {m.label}
                </Label>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Precio */}
      <AccordionItem value="price">
        <AccordionTrigger className="text-sm font-semibold">Precio (S/.)</AccordionTrigger>
        <AccordionContent className="pt-2">
          <PriceRangeSlider value={filters.priceRange} onChange={onPriceChange} />
        </AccordionContent>
      </AccordionItem>

      {/* Capacidad */}
      <AccordionItem value="capacity">
        <AccordionTrigger className="text-sm font-semibold">Capacidad</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2 pt-1">
            {CAPACITY_OPTIONS.map((cap) => (
              <div key={cap} className="flex items-center gap-2">
                <Checkbox
                  id={`cap-${cap}`}
                  checked={filters.capacities.includes(cap)}
                  onCheckedChange={() => onToggleCapacity(cap)}
                />
                <Label htmlFor={`cap-${cap}`} className="text-sm font-normal cursor-pointer">
                  {cap >= 1000 ? `${cap / 1000} L` : `${cap} ml`}
                </Label>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Disponibilidad */}
      <AccordionItem value="stock">
        <AccordionTrigger className="text-sm font-semibold">Disponibilidad</AccordionTrigger>
        <AccordionContent>
          <div className="flex items-center gap-2 pt-1">
            <Checkbox
              id="in-stock"
              checked={filters.inStockOnly}
              onCheckedChange={onToggleInStock}
            />
            <Label htmlFor="in-stock" className="text-sm font-normal cursor-pointer">
              Solo productos en stock
            </Label>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
