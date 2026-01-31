import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type { TEduItem } from '@modules/educationModule/types/Types'
import { type OpenEduState } from '../types/Types';


export const useOpenEdu = create<OpenEduState>((set) => ({
  item: null,
  isLoading: false,
  error: null,

  fetchById: async(id) => {
    set({isLoading: true, error: null});
    try {
      const response = await requester.get<TEduItem>(
        `/api/v1/education/other/${id}/`
      );
      set({item: response.data, isLoading: false});
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Не удалось загрузить';
      set({ error: msg, isLoading: false });
    }
  },
}))