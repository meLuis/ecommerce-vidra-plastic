'use client';

import { CartItem } from './CartItem';
import { CartItem as CartItemType } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

interface CartItemListProps {
  items: CartItemType[];
}

export function CartItemList({ items }: CartItemListProps) {
  return (
    <div className="divide-y">
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
