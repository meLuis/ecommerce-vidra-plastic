import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/lib/mock-data';

export function FeaturedCategories() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Categorías</h2>
          <p className="text-muted-foreground mt-1">Encuentra el envase ideal para tu producto</p>
        </div>
        <Link
          href="/catalog"
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#0d9488] hover:underline"
        >
          Ver todo <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/catalog?category=${cat.slug}`}
            className="group rounded-xl overflow-hidden border bg-card hover:shadow-md transition-all duration-200 hover:border-[#0d9488]/50 flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <Image
                src={cat.imageUrl}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
            </div>
            <div className="p-3 flex-1 flex flex-col justify-between">
              <p className="text-sm font-semibold leading-tight text-foreground group-hover:text-[#0d9488] transition-colors">
                {cat.name}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{cat.productCount} productos</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
