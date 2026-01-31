import type { TLang, TLocalizedObject } from '../types/Types';

export const getLocalized = (
  obj: TLocalizedObject | null | undefined,
  base: string,
  lang: TLang = 'ru'
): string => {
  if (!obj) return '';

  const value =
    obj[`${base}_${lang}`] ??
    obj[base] ??
    obj[`${base}_ru`];

  return typeof value === 'string'
    ? value
    : value != null
      ? String(value)
      : '';
};
