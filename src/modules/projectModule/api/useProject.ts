import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { AxiosError } from 'axios';
import type { PagedResponse, Project, TProjectState } from '../types/ProjectArea';

export const useProject = create<TProjectState>((set, get) => ({
  all: [],
  list: [],
  isLoading: false,
  error: null,

  page: 1,
  pageSize: 9,                 
  total: 0,

  setPage: (p) => {
    const { total, pageSize, all } = get();
    const next = Math.min(Math.max(1, p), Math.max(1, total));
    const start = (next - 1) * pageSize;
    set({
      page: next,
      list: all.slice(start, start + pageSize),  
    });
  },

  fetchPage: async () => {

    set({ isLoading: true, error: null });
    try {
      const { data } = await requester.get<PagedResponse<Project>>(
        '/api/v1/content/project-list/',
      );

   const all = Array.isArray(data?.results) ? data.results : [];
      const total = all.length;
      const { pageSize } = get();
      set({
        all,
        total,
        page: 1,
        list: all.slice(0, pageSize),        
        isLoading: false,
      });
      } catch (e: unknown) {
      const err = e as AxiosError;
      const msg = err.response?.status
        ? `HTTP ${err.response.status} ${err.response.statusText || ''}`.trim()
        : err.message || 'Не удалось загрузить';
      set({ error: msg, isLoading: false });
    }
  },
}));
