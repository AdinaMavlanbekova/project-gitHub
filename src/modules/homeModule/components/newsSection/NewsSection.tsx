import { NewsCard, Typography, CustomButton, MultiContainer, } from '@ui/index';
import { useTranslation } from 'react-i18next';
import { type FC, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { formatDate, path } from '@utils/constants/constants';
import { useNews } from '@modules/newsModule/api/useNews';
import { getCat } from '@modules/newsModule/api/useNews';
import type { TNewsCard } from '@modules/newsModule/types/Types';
import styles from './NewsSection.module.scss';

export const NewsSection:FC = () => {
  const { t } = useTranslation();
  const { allCards, isLoading, error, fetchOnce } = useNews();

  useEffect(() => {
    if (!allCards.length) {
      void fetchOnce?.();
    }
  }, [allCards?.length, fetchOnce]);

  const homeCards = useMemo(() => {
    if (!allCards || !allCards.length) return [];

    const latestByCategory = new Map<string, TNewsCard>();

    for (const item of allCards) {
      const cat = getCat(item);
      if (!cat) continue;

      const prev = latestByCategory.get(cat);

      if (!prev) {
        latestByCategory.set(cat, item);
        continue;
      }
      const dNew = new Date(item.date).getTime();
      const dPrev = new Date(prev.date).getTime();

      if (dNew > dPrev) {
        latestByCategory.set(cat, item);
      }
    }
    return Array.from(latestByCategory.values())
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 3);
  }, [allCards]);


  return (
    <section className={styles.bgc}>
      <MultiContainer>
        <div className={styles.title}>
          <Typography
            variant='h3'
            weight='bold'
            color='blue'
          >
            {t('hero.news')}
          </Typography>
        </div>

        <div className={styles.newsContent}>
          {isLoading && (
            <Typography
              variant='h6'
              weight='semibold'
              color='black'
            >
              Загрузка новостей...
            </Typography>
          )}
          {error && !isLoading && (
            <Typography 
              variant='h6'
              weight='semibold'
              color='black'
            >
              Ошибка: {error}
            </Typography>
          )}

          {!isLoading && !error && (
            <>
              {homeCards.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${encodeURIComponent(String(item.id))}`}
                  state={{ crumb: item.title }}
                >
                  <NewsCard 
                    key={item.id}
                    configData={{
                      img: item.image,
                      text: item.description,
                      category: item.category,
                      date: formatDate(item.date),
                    }}
                  />
                </Link>  
              ))}
            </>
          )}

        </div>
        <Link to={path.news} >
          <CustomButton
            variant='corrupBtn'
          >
            <Typography
              variant='h6'
              weight='semibold'
              color='white'
            >
              {t('btn.allNews')}
            </Typography>
          </CustomButton>
        </Link>
      </MultiContainer>
    </section>
  );
};