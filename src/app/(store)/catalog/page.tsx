import { Suspense } from 'react';
import { CatalogContent } from './catalog-content';

export const metadata = {
  title: 'Catálogo',
  description: 'Explora nuestra colección completa de envases de vidrio y plástico.',
};

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Cargando catálogo...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
