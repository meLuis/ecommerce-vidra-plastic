'use client';

import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { FilterAccordion } from './FilterAccordion';
import { FilterState, Material } from '@/lib/types';

interface MobileFilterDrawerProps {
  filters: FilterState;
  onToggleCategory: (slug: string) => void;
  onToggleMaterial: (m: Material) => void;
  onPriceChange: (range: [number, number]) => void;
  onToggleCapacity: (cap: number) => void;
  onToggleInStock: () => void;
  onClearAll: () => void;
}

export function MobileFilterDrawer({ filters, onClearAll, ...rest }: MobileFilterDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm" className="md:hidden gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          Filtros
        </Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader className="flex items-center justify-between">
          <DrawerTitle>Filtros</DrawerTitle>
          <Button variant="ghost" size="sm" onClick={onClearAll} className="text-xs text-muted-foreground">
            Limpiar todo
          </Button>
        </DrawerHeader>
        <div className="px-4 pb-8 overflow-y-auto">
          <FilterAccordion filters={filters} {...rest} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
