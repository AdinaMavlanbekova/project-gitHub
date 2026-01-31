import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { OpenNewsState, TNewsItem } from '../types/Types';


export const useOpenNewsStore = create<OpenNewsState>((set) => ({
  item: null,
  isLoading: false,
  error: null,

  fetchById: async(id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await requester.get<TNewsItem>(`/api/v1/content/news/${id}/`)
      set({ item: response.data, isLoading: false })
    } catch (error) {
      console.error('Error fetching house designs:', error)
      set({ error: 'Не удалось загрузить', isLoading: false });
    }
},
}))