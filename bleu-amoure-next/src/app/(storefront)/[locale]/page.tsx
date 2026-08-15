import { BestsellersGrid } from "@/features/home/components/BestsellersGrid";
import { CategoryRail } from "@/features/home/components/CategoryRail";
import { HeroCarousel } from "@/features/home/components/HeroCarousel";
import { getBestsellingProducts } from "@/features/product/product-card.service";

export default async function Home() {
  const bestsellingProducts = await getBestsellingProducts(8);
  return (
    <>
      <HeroCarousel />
      <CategoryRail />
      <BestsellersGrid products={bestsellingProducts} />
    </>
  );
}
