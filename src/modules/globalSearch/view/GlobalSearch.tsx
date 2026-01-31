import { useEffect, useState } from 'react';
import { MultiContainer } from '@ui/index';
import { SearchInput } from '../components/searchInput/SearchInput';
import { CategoryFilter } from '../components/categoryFilter/CategoryFilter';
import { SearchResults } from '../components/searchResults/SearchResults';
import type { SearchCategory, SearchData } from '../types/types';
import styles from './GlobalSearch.module.scss';

export const GlobalSearchModule = () => {
  const [data, setData] = useState<SearchData>({});
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const initialQuery = new URLSearchParams(location.search).get('query') || '';
  const [query, setQuery] = useState(initialQuery);

  const handleSearch = (input: string) => setQuery(input);

  useEffect(() => {
    const mockData: SearchData = {
      'Новости': [
        {
          title: 'Антикоррупционная инициатива 2025',
          image: '/img/news1.jpg',
          date: '01.08.2025',
          category: 'Политика'
        }
      ],
      'Эксперты': [
        {
          title: 'Аруке Мавланбекова',
          profession: 'Аллерголог, преподаватель',
          description: 'Эксперт по клинической иммунологии',
          image: '/img/expert1.jpg',
          subTitle: 'Стаж',
          subText: '10 лет',
        }
      ],
      'Проекты': [
        {
          title: 'Прозрачность в госзакупках',
          description: 'Проект по мониторингу закупок в КР',
          // imageSrc: '/img/project1.jpg'
        }
      ]
    };
    setTimeout(() => {
      setData(mockData);
    }, 500);
  }, []);

  const categories: SearchCategory[] = ['Все', ...Object.keys(data)];

  return (
    <section>
      <MultiContainer className={styles.page}>
        <SearchInput
          value={query}
          onSearch={handleSearch}
        />
        {Object.keys(data).length > 0 && (
          <>
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <SearchResults
              data={data}
              query={query}
              selectedCategory={selectedCategory}
            />
          </>
        )}
      </MultiContainer>
    </section>
  );
};
