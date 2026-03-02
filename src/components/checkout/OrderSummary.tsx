import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { Cart } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

interface OrderSummaryProps {
  cart: Cart;
}

const SHIPPING_THRESHOLD = 100;
const SHIPPING_COST = 15;

export function OrderSummary({ cart }: OrderSummaryProps) {
  const shipping = cart.subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = cart.subtotal + shipping;

  return (
    <div className="rounded-xl border bg-card p-6 space-y-4 sticky top-24">
      <h2 className="font-semibold text-foreground">Resumen</h2>
      <Separator />

      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {cart.items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="relative w-12 h-12 rounded-md overflow-hidden border bg-muted shrink-0">
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground line-clamp-1">{item.product.name}</p>
              <p className="text-xs text-muted-foreground">{item.variant.label} × {item.quantity}</p>
            </div>
            <p className="text-xs font-semibold shrink-0">{formatPrice(item.variant.price * item.quantity)}</p>
          </div>
        ))}
      </div>

      <Separator />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(cart.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Envío</span>
          <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
        </div>
      </div>

      <Separator />

      <div className="flex justify-between font-bold">
        <span>Total</span>
        <span className="text-[#1e3a5f] dark:text-white">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
