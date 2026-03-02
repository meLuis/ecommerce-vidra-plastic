import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Product } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

interface ProductTabsProps {
  product: Product;
}

export function ProductTabs({ product }: ProductTabsProps) {
  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 mb-6">
        <TabsTrigger
          value="description"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0d9488] data-[state=active]:text-[#0d9488] bg-transparent pb-3"
        >
          Descripción
        </TabsTrigger>
        <TabsTrigger
          value="specs"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0d9488] data-[state=active]:text-[#0d9488] bg-transparent pb-3"
        >
          Especificaciones
        </TabsTrigger>
        <TabsTrigger
          value="reviews"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0d9488] data-[state=active]:text-[#0d9488] bg-transparent pb-3"
        >
          Reseñas
        </TabsTrigger>
      </TabsList>

      <TabsContent value="description">
        <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>
      </TabsContent>

      <TabsContent value="specs">
        <div className="space-y-3">
          {[
            { label: 'Material', value: product.material },
            { label: 'Categoría', value: product.category.name },
            {
              label: 'Capacidades disponibles',
              value: product.variants
                .map((v) => v.label)
                .join(', '),
            },
            { label: 'SKUs', value: product.variants.map((v) => v.sku).join(', ') },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="flex gap-4 py-2">
                <span className="text-sm font-medium text-foreground w-40 shrink-0">{label}</span>
                <span className="text-sm text-muted-foreground">{value}</span>
              </div>
              <Separator />
            </div>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="reviews">
        <div className="text-center py-8 text-muted-foreground">
          <p>Aún no hay reseñas para este producto.</p>
          <p className="text-sm mt-2">¡Sé el primero en opinar!</p>
        </div>
      </TabsContent>
    </Tabs>
  );
}
