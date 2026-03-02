import { Separator } from '@/components/ui/separator';
import { Cart } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { CURRENCY } from '@/lib/constants';

interface CartSummaryProps {
  cart: Cart;
}

const SHIPPING_THRESHOLD = 100;
const SHIPPING_COST = 15;

export function CartSummary({ cart }: CartSummaryProps) {
  const shipping = cart.subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = cart.subtotal + shipping;

  return (
    <div className="rounded-xl border bg-card p-6 space-y-4">
      <h2 className="font-semibold text-lg text-foreground">Resumen del pedido</h2>
      <Separator />

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal ({cart.itemCount} artículo{cart.itemCount !== 1 ? 's' : ''})</span>
          <span className="font-medium">{formatPrice(cart.subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Envío</span>
          {shipping === 0 ? (
            <span className="text-green-600 dark:text-green-400 font-medium">Gratis</span>
          ) : (
            <span className="font-medium">{formatPrice(shipping)}</span>
          )}
        </div>

        {shipping > 0 && (
          <p className="text-xs text-muted-foreground">
            Agrega {CURRENCY} {(SHIPPING_THRESHOLD - cart.subtotal).toFixed(2)} más para envío gratis
          </p>
        )}
      </div>

      <Separator />

      <div className="flex justify-between font-bold text-base">
        <span>Total</span>
        <span className="text-[#1e3a5f] dark:text-white">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
