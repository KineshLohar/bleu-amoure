import { BestsellersGrid } from "@/features/home/components/BestsellersGrid";
import { CategoryRail } from "@/features/home/components/CategoryRail";
import { CollectionPreview } from "@/features/home/components/CollectionPreview";
import { CraftStory } from "@/features/home/components/CraftStory";
import { HeroCarousel } from "@/features/home/components/HeroCarousel";
import { NewsletterSection } from "@/features/home/components/NewsletterSection";
import { Testimonials } from "@/features/home/components/Testimonials";
import { getBestsellingProducts } from "@/features/product/product-card.service";

export default async function Home() {

  const bestsellingProducts = await getBestsellingProducts(8);

  return (
    <>
      <HeroCarousel />
      <CategoryRail />
      <BestsellersGrid products={bestsellingProducts} />
      <CraftStory />
      <CollectionPreview />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
