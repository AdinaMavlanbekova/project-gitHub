import { type FC } from 'react';
import { Typography } from '@ui/index';
import type { INoImageCardProps } from '../types/NoImageCardTypes';
import styles from './NoImageCard.module.scss';


export const NoImageCard:FC<INoImageCardProps> = ({noImage, style, variant}) => {
 
  return (
    <div
      className={`${styles.noImageContent} ${variant === 'grey' ? styles.grey : ''} ${variant === 'blue' ? styles.blue : ''}`}
      style={style}
    >
      <Typography
        variant='h6'
        weight='semibold'
        className={styles.title}
      >
        {noImage.title}
      </Typography>
      <Typography
        variant='body2'
        weight='regular'
        className={styles.text}
      >
        {noImage.text}
      </Typography>

      {/* <div className={styles.buttons}> */}
      {noImage.buttons?.map((btn, i) => (
        <div
          className={styles.buttons}
          key={i}
        >{btn}</div>
        ))}
      {/* </div> */}
    </div>
  )
}