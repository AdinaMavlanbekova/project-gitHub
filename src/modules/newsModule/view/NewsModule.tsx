import { type FC, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CustomButton, MultiContainer, NewsCard, Pagination, Typography } from '@ui/index';
import { formatDate } from '@utils/constants/constants';
import { useNews } from '../api/useNews';
import styles from './NewsModule.module.scss';


export const NewsModule: FC = () => {
  const {
    cards, 
    isLoading, 
    error,
    page, 
    pageSize, 
    total,
    filter, 
    categories,
    fetchOnce, setFilter, setPage,
  } = useNews();

  useEffect(() => { void fetchOnce?.(); }, [fetchOnce]);

  const cats: string[] = categories ?? [];           
  const applyFilter = (cat: string) => setFilter?.(cat);

  const safeTotal = total ?? 0;
  const safePageSize = pageSize ?? 6;
  const safePage = page ?? 1;

  const onPageChange = (next: number) => { if (setPage) setPage(next); };

  if (isLoading) return <section className={styles.newsSection}><MultiContainer><div>Загрузка…</div></MultiContainer></section>;
  if (error)     return <section className={styles.newsSection}><MultiContainer><div>Ошибка: {error}</div></MultiContainer></section>;

  return (
    <section className={styles.newsSection}>
      <MultiContainer>
        <Typography
          variant='h3'
          weight='bold'
          className={styles.title}
        >
          Новости и события
        </Typography>

        <div className={styles.filters}>
          {cats.map((cat) => (
            <div key={cat}>
              <CustomButton
                variant='newsButton'
                onClick={() => applyFilter(cat)}
                className={filter === cat ? 'newsButtonActive' : ''}
              >
                <Typography
                  variant='body2'
                  weight='semibold'
                  color={filter === cat ? 'white' : 'newsTc'}
                >
                  {cat}
                </Typography>
              </CustomButton>
            </div>
          ))}
        </div>

        <div className={styles.newsGrid}>
          {cards.map((n) => (
            <Link 
              key={n.id} 
              to={`/news/${encodeURIComponent(String(n.id))}`}
              state={{ crumb: n.title }}
            >
              <NewsCard
                configData={{
                  img: n.image,
                  text: n.description,     
                  category: n.category,
                  date: formatDate(n.date),
                }}
              />
            </Link>
          ))}
        </div>

        {safeTotal > safePageSize && (
          <Pagination
            totalItemsCount={safeTotal}            
            activePage={safePage}                  
            itemsPerPage={safePageSize}           
            onChange={onPageChange}                 
          />
        )}
      </MultiContainer>
    </section>
  );
};
