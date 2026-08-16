export type NavigationItem = {
  label: string;
  href: string;
};

export const collectionNavigation: NavigationItem[] = [
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Rings", href: "/collections/rings" },
  { label: "Bracelets", href: "/collections/bracelets" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "Gift Sets", href: "/collections/gift-sets" },
];

export const primaryNavigation: NavigationItem[] = [
  { label: "New Arrivals", href: "/collections/all?sort=newest" },
  { label: "Gifting", href: "/gifting" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];
