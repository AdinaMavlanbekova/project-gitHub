import { type ReactNode } from 'react';

export type TLanguageKey = 'ru' | 'en' | 'ky';

export type TLanguage = {
  flag: ReactNode;
  label: string;
  fullLabel: string;
};

export interface ILangProps {
  currentLang: TLanguageKey;  
  setCurrentLang: (lang: TLanguageKey) => void;
}

export interface ISubHeaderTypes {
  title: 'string',
  path: 'string'
}

export type TSubProps = { mode?: 'desktop' | 'mobile' };
