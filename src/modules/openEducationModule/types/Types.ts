import type { TEduItem } from '@modules/educationModule/types/Types';

export type OpenEduState = {
  item: TEduItem | null;
  isLoading: boolean;
  error: string | null;
  fetchById: (id: number | string) => Promise<void>;
};