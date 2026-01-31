import { type FC } from 'react';
import { NewsCard } from '@ui/index';
import type { SearchData, ISearchResultsProps, ISearchItem } from '../../types/types';
import styles from './SearchResults.module.scss';

export const SearchResults: FC<ISearchResultsProps> = ({ data, query, selectedCategory }) => {
  if (!query) return null;

  const filterByQuery = (items: ISearchItem[]) =>
  items.filter((item) =>
    item.title?.toLowerCase().includes(query.toLowerCase())
  );


  const filteredData = selectedCategory === 'Все'
    ? Object.entries(data).reduce((acc, [key, items]) => {
        acc[key] = filterByQuery(items);
        return acc;
      }, {} as SearchData)
    : { [selectedCategory]: filterByQuery(data[selectedCategory] || []) };

  return (
    <>
      {Object.entries(filteredData).map(([section, items]) => (
        <section key={section}>
          <h2>{section}</h2>
          <div className={styles.grid}>
            {items.map((item, i) => {
              if (section === 'Новости') {
                return (
                  <NewsCard
                    key={i}
                    configData={{
                      img: item.image ?? '',
                      text: item.title ?? '',
                      date: item.date ?? '',
                      category: item.category ?? '',
                    }}
                  />
                );
              }
              return null;
            })}
          </div>
        </section>
      ))}
    </>
  );
};
