'use client';

import { useState } from 'react';
import { Product } from '@/lib/types';
import { Breadcrumb } from '@/components/catalog/Breadcrumb';
import { ProductImageGallery } from '@/components/product/ProductImageGallery';
import { ProductInfo } from '@/components/product/ProductInfo';
import { CapacityVariants } from '@/components/product/CapacityVariants';
import { AddToCartButton } from '@/components/product/AddToCartButton';
import { ProductTabs } from '@/components/product/ProductTabs';
import { RelatedProducts } from '@/components/product/RelatedProducts';
import { Separator } from '@/components/ui/separator';
import { getRelatedProducts } from '@/lib/mock-data';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const related = getRelatedProducts(product, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb
        items={[
          { label: 'Catálogo', href: '/catalog' },
          { label: product.category.name, href: `/catalog?category=${product.category.slug}` },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <ProductImageGallery images={product.images} productName={product.name} />

        {/* Info */}
        <div className="flex flex-col gap-6">
          <ProductInfo product={product} selectedVariant={selectedVariant} />
          <Separator />
          <CapacityVariants
            variants={product.variants}
            selectedVariant={selectedVariant}
            onSelect={setSelectedVariant}
          />
          <AddToCartButton product={product} variant={selectedVariant} />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <ProductTabs product={product} />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <>
          <Separator className="mt-12" />
          <RelatedProducts products={related} />
        </>
      )}
    </div>
  );
}
