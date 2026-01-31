import { type FC } from 'react';
import { Typography } from '@ui/typography/view/Typography';
import type { INewsCardProps } from '../types/NewsCardTypes';
import styles from './NewsCard.module.scss';


export const NewsCard:FC<INewsCardProps> = ({configData}) => {

  return (
    <div className={styles.newsContent}>
      <div className={styles.newsImage}>
        <img
          src={configData.img}
          alt={configData.text}
        />
      </div>

      <div className={styles.bottomContent}>
        <div className={styles.categoryDate}>
          <div className={styles.category}>
            <Typography
              variant='body2'
              weight='regular'
            >
              {configData.category}
            </Typography>
          </div>
          <div>
            <Typography
              variant='body2'
              weight='regular'
            >
              {configData.date}
            </Typography>
          </div>
        </div>
        <div className={styles.text}>
          <Typography
            variant='h6'
            weight='semibold'
          >
            {configData.text}
          </Typography>
        </div>
      </div>
    </div>
  );
};