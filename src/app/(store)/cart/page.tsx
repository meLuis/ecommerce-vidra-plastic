'use client';

import { useCart } from '@/hooks/use-cart';
import { CartItemList } from '@/components/cart/CartItemList';
import { CartSummary } from '@/components/cart/CartSummary';
import { CartActions } from '@/components/cart/CartActions';
import { EmptyCart } from '@/components/cart/EmptyCart';
import { Breadcrumb } from '@/components/catalog/Breadcrumb';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cart } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: 'Carrito' }]} />
      <h1 className="text-2xl font-bold text-foreground mt-6 mb-8">
        Carrito de compras
        {cart.itemCount > 0 && (
          <span className="text-base font-normal text-muted-foreground ml-3">
            ({cart.itemCount} artículo{cart.itemCount !== 1 ? 's' : ''})
          </span>
        )}
      </h1>

      {cart.items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Item list */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border bg-card p-6">
              <CartItemList items={cart.items} />
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <CartSummary cart={cart} />
            <CartActions />
          </div>
        </div>
      )}
    </div>
  );
}
