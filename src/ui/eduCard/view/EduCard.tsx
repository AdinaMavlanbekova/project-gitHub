import { type FC, memo } from 'react';
import { Link } from 'react-router-dom';
import { Typography } from '@ui/typography/view/Typography';
import type { TEduCardProps } from '../type/Types';
import styles from './EduCard.module.scss';


export const EduCard: FC<TEduCardProps> = memo(({ to, state, title, description }) => {
  return (
    <div className={styles.cardContent}>
      <Typography
        variant='h4'
        weight='bold'
        className={styles.title}
      >
        {title}
      </Typography>

      <Typography
        variant='body1'
        weight='regular'
        className={styles.description}
      >
        {description}
      </Typography>

      <Link
        to={to}
        state={state}
        className={styles.button}
      >
        <Typography
          variant='body1'
          weight='regular'
          color='eduButton'
        >
          подробнее
        </Typography>
        <span className={styles.arrows}>&gt;&gt;</span>
      </Link>
    </div>
  );
});