import { NewsCard, Typography, MultiContainer, } from '@ui/index';
import { type FC } from 'react';
import styles from './OtherNews.module.scss';

export const OtherNews:FC = () => {

  const newsData = [
  {
    id: 1,
    category: 'Новости',
    date: '17.01.2025',
    title: 'Антикоррупционная политика.Управление антикоррупционными программами и проектами',
    image: 'https://eltr.kg/wp-content/uploads/2024/11/prezident-podpisanie.jpg',
  },
  {
    id: 2,
    category: 'Аннонс',
    date: '04.01.2025',
    title: 'Набор на магистерскую программу!',
    image: 'https://eltr.kg/wp-content/uploads/2024/12/hd-1733379262531.jpeg'
  },
  {
    id: 3,
    category: 'Образование',
    date: '24.01.2025',
    title: '«Теория и механизмы современного государственного и муниципального управления»',
    image: 'https://luxcaralmaty.kz/wp-content/uploads/2023/11/lx570-3.png.webp',
  },
];

  const sortedNews = [...newsData].sort((a, b) => {
    const dateA = new Date(a.date.split('.').reverse().join('-'));
    const dateB = new Date(b.date.split('.').reverse().join('-'));
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <section className={styles.bgc}>
      <MultiContainer>
        <div className={styles.title}>
          <Typography
            variant='h3'
            weight='bold'
          >
            Другие новости
          </Typography>
        </div>

        <div className={styles.newsContent}>
          <div className={styles.newsCards}>
            {sortedNews.map((item) => (
              <NewsCard
                key={item.id}
                configData={{
                  img: item.image,
                  text: item.title,
                  category: item.category,
                  date: item.date,
                }}
              />
            ))}
          </div>
        </div>
      </MultiContainer>
    </section>
  );
};