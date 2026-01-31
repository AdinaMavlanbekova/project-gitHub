export type TLang = 'ru' | 'ky' | 'en';

export type TLocalizedObject = {
  [key: string]: string | undefined | number;
};

export type ErrorResponse = { message?: string; [k: string]: unknown };