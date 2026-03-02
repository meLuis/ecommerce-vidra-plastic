import { HeroBanner } from '@/components/home/HeroBanner';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { ProductHighlights } from '@/components/home/ProductHighlights';
import { PromoSection } from '@/components/home/PromoSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCategories />
      <ProductHighlights />
      <PromoSection />
      <NewsletterSection />
    </>
  );
}
