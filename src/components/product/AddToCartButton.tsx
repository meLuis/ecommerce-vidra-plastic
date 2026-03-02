'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { Product, ProductVariant } from '@/lib/types';
import { toast } from 'sonner';

interface AddToCartButtonProps {
  product: Product;
  variant: ProductVariant;
}

export function AddToCartButton({ product, variant }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product, variant, quantity);
    toast.success(`${product.name} añadido al carrito`, {
      description: `${variant.label} × ${quantity}`,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Quantity selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-foreground">Cantidad:</span>
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Disminuir cantidad"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-10 text-center text-sm font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(variant.stock, q + 1))}
            className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Aumentar cantidad"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="text-xs text-muted-foreground">{variant.stock} disponibles</span>
      </div>

      {/* Add to cart */}
      <Button
        onClick={handleAdd}
        size="lg"
        className="bg-[#0d9488] hover:bg-[#0f766e] text-white w-full font-semibold"
        disabled={variant.stock === 0}
      >
        <ShoppingCart className="mr-2 h-5 w-5" />
        {variant.stock === 0 ? 'Sin stock' : 'Añadir al carrito'}
      </Button>
    </div>
  );
}
