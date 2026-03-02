import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { featuredProducts } from '@/lib/mock-data';
import { ProductCard } from '@/components/catalog/ProductCard';

export function ProductHighlights() {
  const highlights = featuredProducts.slice(0, 4);

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Productos Destacados</h2>
            <p className="text-muted-foreground mt-1">Los más solicitados por nuestros clientes</p>
          </div>
          <Link
            href="/catalog"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#0d9488] hover:underline"
          >
            Ver catálogo completo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#0d9488] hover:underline"
          >
            Ver catálogo completo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
