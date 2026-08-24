export type NavigationItem = {
  label: string;
  href: string;
};

export const collectionNavigation: NavigationItem[] = [
  { label: "Kundan", href: "/collections/kundan" },
  { label: "Polki", href: "/collections/polki" },
  { label: "Temple", href: "/collections/temple" },
  { label: "Navratna", href: "/collections/navratne" },
  { label: "Silver", href: "/collections/silver" },
  { label: "Modern", href: "/collections/modern" },
  { label: "Ethnic Bridal", href: "/collections/ethnic-bridal" },
  { label: "Rajasthani", href: "/collections/rajasthani" },
];

export const primaryNavigation: NavigationItem[] = [
  { label: "New Arrivals", href: "/collections/all?sort=newest" },
  { label: "Gifting", href: "/gifting" },
  { label: "Journals", href: "/journals" },
  { label: "About", href: "/about" },
];
