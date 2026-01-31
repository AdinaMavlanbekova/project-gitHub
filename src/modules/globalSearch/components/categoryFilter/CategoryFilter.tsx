import { type FC } from 'react';
import type { ICategoryFilterProps } from '@modules/globalSearch/types/types';
import { CustomButton, Typography } from '@ui/index';
import styles from './CategoryFilter.module.scss';


export const CategoryFilter:FC<ICategoryFilterProps> = ({ categories, selected, onSelect }) => (
  <div className={styles.filter}>
    {categories.map((cat) => (
      <CustomButton
        className={selected === cat ? 'newsButtonActive' : ''}
        variant='newsButton'
        key={cat}
        onClick={() => onSelect(cat)}
      >
        <Typography 
          variant='body2'
          weight='semibold'
          color={selected === cat ? 'white' : 'newsTc'}
        >
          {cat}
        </Typography>
      </CustomButton>
    ))}
  </div>
);
