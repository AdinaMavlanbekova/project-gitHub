import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { Partner, PartnersState } from '../types/Types';

export const usePartners = create<PartnersState>((set) => ({
  partnerData: [],
  isLoading: false,
  error: null,

  fetchRequest: async () => {
    set({ isLoading: true, error: null });

    try {
      const { data } = await requester.get<Partner[]>('/api/v1/about/partners/');
      const safe = Array.isArray(data) ? data : [];
      set({ partnerData: safe, isLoading: false });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      set({ error: msg, isLoading: false });
    }
  },
}));
