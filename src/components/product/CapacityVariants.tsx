'use client';

import { ProductVariant } from '@/lib/types';
import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/utils';

interface CapacityVariantsProps {
  variants: ProductVariant[];
  selectedVariant: ProductVariant;
  onSelect: (variant: ProductVariant) => void;
}

export function CapacityVariants({ variants, selectedVariant, onSelect }: CapacityVariantsProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">
        Capacidad: <span className="text-[#0d9488]">{selectedVariant.label}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const outOfStock = variant.stock === 0;
          const isSelected = variant.id === selectedVariant.id;

          return (
            <button
              key={variant.id}
              onClick={() => !outOfStock && onSelect(variant)}
              disabled={outOfStock}
              className={cn(
                'relative px-4 py-2 rounded-full border text-sm font-medium transition-all',
                isSelected
                  ? 'border-[#0d9488] bg-[#0d9488]/10 text-[#0d9488]'
                  : 'border-border hover:border-[#0d9488]/60 text-foreground',
                outOfStock && 'opacity-40 cursor-not-allowed line-through'
              )}
              aria-pressed={isSelected}
            >
              {variant.label}
              {!outOfStock && (
                <span className="block text-xs text-muted-foreground font-normal">
                  {formatPrice(variant.price)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
