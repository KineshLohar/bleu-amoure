import {
    CuratedGiftsPage,
  } from "@/features/gifting/components/CuratedGiftsPage";
  
  import {
    getGiftBoxes,
  } from "@/features/gifting/gift.service";
  
  export default async function GiftingPage() {
    const gifts =
      await getGiftBoxes();
  
    return (
      <CuratedGiftsPage
        gifts={gifts}
      />
    );
  }