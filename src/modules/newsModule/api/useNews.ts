import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { AxiosError } from 'axios';
import type { TNewsCard, TNewsState, TPaged, Categoryish } from '../types/Types';


const norm = (v: unknown) => String(v ?? '').trim();
const eq = (a: unknown, b: unknown) => norm(a).toLowerCase() === norm(b).toLowerCase();
export const getCat = (n: Categoryish): string => {
  const raw = n.category_slug ?? n.categoryName ?? n.category ?? n.category_id ?? '';
  return norm(raw);
};

export const useNews = create<TNewsState>((set, get) => ({
  allCards: [],
  cards: [],
  isLoading: false,
  error: null,

  page: 1,
  pageSize: 6,
  total: 0,

  filter: 'Все',
  categories: ['Все'],

  fetchOnce: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await requester.get<TPaged<TNewsCard>>('/api/v1/content/news/', {
        headers: { 'Accept-Language': localStorage.getItem('language') || 'ru' },
      });

      const all = Array.isArray(res.data?.results) ? res.data.results : [];

      const uniq = Array.from(
        new Set(all.map((x) => norm(getCat(x))).filter(Boolean))
      );
      const categories = ['Все', ...uniq];

      const { page, pageSize, filter } = get();

      const base = filter === 'Все'
        ? all
        : all.filter((c) => eq(getCat(c), filter));

      const total = base.length;
      const start = (page - 1) * pageSize;

      set({
        allCards: all,
        categories,
        cards: base.slice(start, start + pageSize),
        total,
        isLoading: false,
      });
    } catch (e) {
      const err = e as AxiosError<unknown>;
      const msg = err.response?.status
        ? `HTTP ${err.response.status} ${err.response.statusText || ''}`.trim()
        : err.message || 'Unknown error';
      set({ error: msg, isLoading: false });
    }
  },

  setFilter: (cat: string) => {
    const filter = cat || 'Все';
    const { allCards, pageSize } = get();

    const base = filter === 'Все'
      ? allCards
      : allCards.filter((c) => eq(getCat(c), filter));

    set({
      filter,
      page: 1,
      total: base.length,
      cards: base.slice(0, pageSize),
    });
  },

  setPage: (p: number) => {
    const page = Math.max(1, p);
    const { allCards, pageSize, filter } = get();

    const base = filter === 'Все'
      ? allCards
      : allCards.filter((c) => eq(getCat(c), filter));

    const total = base.length;
    const maxPage = Math.max(1, Math.ceil(total / pageSize));
    const safe = Math.min(page, maxPage);
    const start = (safe - 1) * pageSize;

    set({
      page: safe,
      total,
      cards: base.slice(start, start + pageSize),
    });
  },
}));
