import type { TLang } from '@utils/types/Types';

export const getEduTitle = (
  title: string | Record<TLang, string> | undefined,
  lang: TLang,
): string => {
  if (!title) return '';
  if (typeof title === 'string') return title;
  return title[lang] ?? title.ru ?? Object.values(title)[0] ?? '';
};