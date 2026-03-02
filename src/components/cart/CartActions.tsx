'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { ArrowRight, Trash2 } from 'lucide-react';

export function CartActions() {
  const { clearCart } = useCart();

  return (
    <div className="space-y-3 mt-4">
      <Button
        asChild
        size="lg"
        className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white font-semibold"
      >
        <Link href="/checkout">
          Proceder al checkout
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="w-full"
      >
        <Link href="/catalog">Continuar comprando</Link>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={clearCart}
        className="w-full text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Vaciar carrito
      </Button>
    </div>
  );
}
