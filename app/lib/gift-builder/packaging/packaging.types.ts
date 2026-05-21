export interface GiftPackaging {
    id: string;
    handle: string;
  
    name: string;
    slug: string;
    description: string;
  
    price: number;
  
    featured: boolean;
    available: boolean;
  
    material: string | null;
    includes: string[];
  
    image: {
      id: string;
      url: string;
      altText: string | null;
      width: number | null;
      height: number | null;
    } | null;
  
    sortOrder: number;
  }