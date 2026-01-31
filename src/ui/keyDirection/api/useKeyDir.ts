import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { KeyDirectionDTO } from '../type/KeyDirectionUi';


export const usePartners = create((set) => ({
  partnerData: [],
  isLoading: false,
  error: null,

  fetchRequest: async () => {
    set({ isLoading: true, error: null });

    try {
      const { data } = await requester.get<KeyDirectionDTO>('/api/v1/home/key-directions/{id}/');
      const safe = Array.isArray(data) ? data : [];
      set({ partnerData: safe, isLoading: false });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      set({ error: msg, isLoading: false });
    }
  },
}));
