export type JournalImage = {
    asset?: {
      _ref?: string;
    };
    alt?: string;
  };
  
  export type JournalListItem = {
    _id: string;
    title: string;
    slug: {
      current: string;
    };
    excerpt: string;
    author: string | null;
    publishedAt: string;
    coverImage: JournalImage | null;
  };
  
  export type Journal = JournalListItem & {
    body: unknown[];
  };
  
  export type JournalPagination = {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasPrevious: boolean;
    hasNext: boolean;
  };