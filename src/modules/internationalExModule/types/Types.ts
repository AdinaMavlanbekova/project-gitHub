export interface Expert {
  id: number;
  name: string;
  bio_short: string;
  bio_full: string;
  image: string;    
  is_international: boolean;
}

export interface PagedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type InterExState = {
  all: Expert[];        
  list: Expert[];     
  isLoading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  total: number;
  setPage: (p: number) => void;
  fetchOnce: () => Promise<void>;
};