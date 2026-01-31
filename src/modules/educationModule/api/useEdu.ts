import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { TEduState, TEduItem } from '../types/Types';

export const useEdu = create<TEduState>((set) => ({
  eduData: [],
  isLoading: false,
  error: null,

  fetchRequest: async () => {
    set({isLoading: true, error: null});

    try {
      const [mastersRes, othersRes] = await Promise.all([
        requester.get<TEduItem[]>('/api/v1/education/master/'),
        requester.get<TEduItem[]>('/api/v1/education/other/'),
      ]);

      set({
        eduData: [...mastersRes.data, ...othersRes.data],
        isLoading: false,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      set({error: msg, isLoading: false});
    }
  }

  // fetchRequest: async () => {
  //   set({ isLoading: true, error: null });

  //   try {
  //     const response = await requester.get<TEduItem[]>('/api/v1/education/');
  //     set({ eduData: response.data, isLoading: false });
  //   } catch (err) {
  //     const msg = err instanceof Error ? err.message : 'Unknown error';
  //     set({ error: msg, isLoading: false });
  //   }
  // },
}));
