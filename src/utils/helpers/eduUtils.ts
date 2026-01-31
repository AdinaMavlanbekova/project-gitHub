import { MASTER_TYPE_ID, MASTER_TYPE_NAMES } from '@utils/constants/constants';
import type { TEduItem } from '@modules/educationModule/types/Types';

export const norm = (s?: string) =>
  (s ?? '').toLowerCase().normalize('NFKD').replace(/\s+/g, ' ').trim();

export const isMastersItem = (item: TEduItem): boolean => {
  const t = item?.type;
  if (!t) return false;

  if (typeof MASTER_TYPE_ID === 'number' && t.id === MASTER_TYPE_ID) return true;

  const name = norm(t.name);
  return MASTER_TYPE_NAMES.includes(name) || name.includes('магистерск');
};
