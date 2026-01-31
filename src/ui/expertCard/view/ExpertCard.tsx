import { type FC } from 'react';
import { Typography } from '@ui/typography/view/Typography';
import styles from './ExpertCard.module.scss';
import type { IExpertCardProps } from '../type/ExpertCardTypes';

export const ExpertCard:FC<IExpertCardProps> = ({ 
    image, name, profession, text
}) => {

    return (
      <div className={styles.cardContent}>
        <div className={styles.topInfo}>
          <div className={styles.image}>
            <img
              src={image}
              alt={name}
            />
          </div>
          <div className={styles.personalInfo}>
            <div className={styles.name}>
              {name && 
                <Typography
                  variant='h3'
                  weight='bold'
                >
                  {name}
                </Typography>
              }
              {profession && 
              <Typography
                variant='h6'
                weight='semibold'
              >
                {profession}
              </Typography>
              }
            </div>
            {text && <div className={styles.text}>
              <Typography
                variant='body1'
                weight='regular'
              >
                {text}
              </Typography>
            </div>}
          </div>
        </div>
      </div>
    )
}