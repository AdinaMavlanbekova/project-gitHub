export type TNews = {
  id: number;
  category: string;
  text: string;
  date: string;
  img: string;
};

export type TNewsCategory = string;

export interface INewsItem {
  id: number;
  title: string;
  description: string;
  image: string;         
  category: TNewsCategory;
  date: string;         
  created_at: string;
  updated_at: string;
}

export interface TNewsCard {
  id: number | string;
  title: string;
  description: string;
  image: string;        
  category: string;    
  date: string;        
}

export type TFetchOpts = {
  page?: number;
  pageSize?: number;
  category?: string | null;
};

export type TNewsState = {
  allCards: TNewsCard[];
  cards: TNewsCard[];
  isLoading: boolean;
  error: string | null;

  page: number;
  pageSize: number;
  total: number;

  filter: string;    
  categories: string[];

  fetchOnce?: () => Promise<void>;
  setFilter?: (cat: string) => void;
  setPage?: (p: number) => void;
};

export type TPaged<T> = { 
  count: number;
  next: string | null;
  previous: string | null;
  results: T[] 
};

export type Categoryish = Pick<TNewsCard, 'category'> & {
  category_slug?: string | null;
  categoryName?: string | null;
  category_id?: string | number | null;
};