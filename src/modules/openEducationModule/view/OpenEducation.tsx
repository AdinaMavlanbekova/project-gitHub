import { MultiContainer, Typography } from '@ui/index';
import { useParams } from 'react-router-dom';
import { type FC, useEffect } from 'react';
import { useOpenEdu } from '../api/useOpenEdu';
import styles from './OpenEducation.module.scss';


export const OpenEducationModule:FC = () => {

  const { id } = useParams<{ id: string }>();
  const { item, isLoading, error, fetchById } = useOpenEdu();

  useEffect(() => {
    if (id) void fetchById(id);
  }, [id, fetchById]);

  if (isLoading) return <section className={styles.center}><div>Загрузка…</div></section>;
  if (error)     return <section className={styles.center}><div>Ошибка: {error}</div></section>;
  if (!item)     return <section className={styles.center}><div>Нет данных</div></section>;


  return (
    <section>
      <div>
        <div className={styles.start}>
          <div className={styles.mainImage}>
            <img
              src={item.image}
              alt={item.title}
            />
          </div>
          <Typography
            variant='h3'
            weight='semibold'
            color='white'
            className={styles.title}
          >
            {item.title}
          </Typography>
        </div>
        <MultiContainer>
          <div className={styles.text}>
            <Typography
              variant='h5'
              weight='bold'
            >
              О программе
            </Typography>
            <Typography
              variant='body1'
              weight='regular'
            >
              {item.content}
            </Typography>
          </div>
        
          <div className={styles.imgs}>
            <div className={styles.img}>
              <img
                src={item.image}
                alt={item.title}
              />
            </div>
          </div>
        </MultiContainer>
      </div>
    </section>
  )
}