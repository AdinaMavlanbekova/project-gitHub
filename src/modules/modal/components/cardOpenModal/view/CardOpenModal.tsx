import { type FC } from 'react';
import { Typography } from '@ui/index';
import type { ICardOpenProps } from '../types/CardOpenModalType';
import style from './CardOpenModal.module.scss';

export const CardOpenModal:FC<ICardOpenProps> = ({image, title, text}) => {
    return (
      <section className={style.cardOpenContainer}>
        <div className={style.cardOpenContent}>
          <div className={style.info}>
            <div className={style.title}>
              <Typography
                variant='h5'
                weight='medium'
              >
                {title}
              </Typography>
            </div>
            <div className={style.text}>
              <Typography
                variant='body3'
                weight='medium'
              >
                {text}
              </Typography>
            </div>
          </div>

          <div className={style.image}>
            <img
              src={image}
              alt={title}
            />
          </div>
        </div>
      </section>
    );
};