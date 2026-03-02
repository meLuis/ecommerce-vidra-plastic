import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { CURRENCY } from '@/lib/constants';

const BADGE_LABELS: Record<string, string> = {
  NEW_ARRIVAL: 'Nuevo',
  BEST_SELLER: 'Más vendido',
  ON_SALE: 'Oferta',
  LOW_STOCK: 'Últimas unidades',
};

const BADGE_VARIANTS: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  NEW_ARRIVAL: 'default',
  BEST_SELLER: 'secondary',
  ON_SALE: 'destructive',
  LOW_STOCK: 'outline',
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const minPrice = Math.min(...product.variants.map((v) => v.price));
  const maxPrice = Math.max(...product.variants.map((v) => v.price));
  const hasMultipleVariants = product.variants.length > 1;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group rounded-xl overflow-hidden border bg-card hover:shadow-lg transition-all duration-200 hover:border-[#0d9488]/40 flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.badge && (
          <div className="absolute top-2 left-2">
            <Badge
              variant={BADGE_VARIANTS[product.badge] ?? 'default'}
              className="text-xs font-medium"
            >
              {BADGE_LABELS[product.badge]}
            </Badge>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <span className="text-sm font-medium text-muted-foreground">Sin stock</span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1 flex-1">
        <p className="text-xs text-[#0d9488] font-medium">{product.category.name}</p>
        <h3 className="text-sm font-semibold leading-tight text-foreground group-hover:text-[#0d9488] transition-colors line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{product.description}</p>

        <div className="mt-auto pt-2">
          <p className="text-sm font-bold text-foreground">
            {CURRENCY}{' '}
            {hasMultipleVariants
              ? `${minPrice.toFixed(2)} – ${maxPrice.toFixed(2)}`
              : formatPrice(minPrice).replace('S/. ', '')}
          </p>
          <p className="text-xs text-muted-foreground">
            {product.variants.length} variante{product.variants.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </Link>
  );
}
