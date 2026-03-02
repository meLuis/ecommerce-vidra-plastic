import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
        <ShoppingCart className="h-10 w-10 text-muted-foreground/40" />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">Tu carrito está vacío</h2>
      <p className="text-muted-foreground mb-8 max-w-sm">
        Añade productos de nuestro catálogo para comenzar tu pedido.
      </p>
      <Button asChild className="bg-[#0d9488] hover:bg-[#0f766e] text-white">
        <Link href="/catalog">Ver Catálogo</Link>
      </Button>
    </div>
  );
}
