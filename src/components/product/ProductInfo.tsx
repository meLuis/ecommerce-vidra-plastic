import { Badge } from '@/components/ui/badge';
import { Product, ProductVariant } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { CheckCircle, AlertCircle } from 'lucide-react';

const BADGE_LABELS: Record<string, string> = {
  NEW_ARRIVAL: 'Nuevo',
  BEST_SELLER: 'Más vendido',
  ON_SALE: 'Oferta',
  LOW_STOCK: 'Últimas unidades',
};

interface ProductInfoProps {
  product: Product;
  selectedVariant: ProductVariant;
}

export function ProductInfo({ product, selectedVariant }: ProductInfoProps) {
  return (
    <div className="space-y-4">
      {/* Category + Badge */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-[#0d9488] font-medium">{product.category.name}</span>
        {product.badge && (
          <Badge variant="secondary" className="text-xs">
            {BADGE_LABELS[product.badge]}
          </Badge>
        )}
      </div>

      {/* Name */}
      <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">{product.name}</h1>

      {/* Price */}
      <div>
        <p className="text-3xl font-bold text-[#1e3a5f] dark:text-white">
          {formatPrice(selectedVariant.price)}
        </p>
        <p className="text-xs text-muted-foreground mt-1">SKU: {selectedVariant.sku}</p>
      </div>

      {/* Stock */}
      <div className="flex items-center gap-2">
        {selectedVariant.stock > 0 ? (
          <>
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">En stock</span>
            <span className="text-xs text-muted-foreground">({selectedVariant.stock} unidades)</span>
          </>
        ) : (
          <>
            <AlertCircle className="h-4 w-4 text-destructive" />
            <span className="text-sm text-destructive font-medium">Sin stock</span>
          </>
        )}
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed">{product.description}</p>

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
