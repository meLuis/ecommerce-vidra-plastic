'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/hooks/use-cart';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-4">
      <Link href={`/product/${item.product.slug}`} className="shrink-0">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden border bg-muted">
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
      </Link>

      <div className="flex-1 min-w-0">
        <Link href={`/product/${item.product.slug}`}>
          <h3 className="text-sm font-semibold text-foreground hover:text-[#0d9488] transition-colors line-clamp-1">
            {item.product.name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground mt-0.5">{item.variant.label}</p>
        <p className="text-xs text-muted-foreground">SKU: {item.variant.sku}</p>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity */}
          <div className="flex items-center border rounded-lg overflow-hidden">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Disminuir"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Aumentar"
              disabled={item.quantity >= item.variant.stock}
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          {/* Price + delete */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold">
              {formatPrice(item.variant.price * item.quantity)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => removeItem(item.id)}
              aria-label="Eliminar producto"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
