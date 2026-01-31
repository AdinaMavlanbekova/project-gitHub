export type SearchCategory = 'Все' | string;

export interface ISearchItem {
  title?: string;
  image?: string;
  date?: string;
  category?: string;
  description?: string;
  profession?: string;
  name?: string;
  text?: string;
  subTitle?: string;
  subText?: string;
  content?: string;
  type?: 'Новости' | 'Эксперты' | 'Проекты';
}

export type CardType = ISearchItem;

export type SearchData = {
  [key: string]: CardType[];
};

export interface IGlobalSearchProps {
  data: SearchData;
}

export interface ISearchResultsProps {
  data: SearchData;
  query: string;
  selectedCategory: string;
}

export interface ICategoryFilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export interface ISearchInputProps {
  value: string;
  onSearch: (query: string) => void;
}