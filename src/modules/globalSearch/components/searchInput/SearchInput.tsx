import { type FC, useState } from 'react';
import type { ISearchInputProps } from '@modules/globalSearch/types/types';
import { CustomButton, CustomInput, Typography } from '@ui/index';
import styles from './SearchInput.module.scss';


export const SearchInput: FC<ISearchInputProps> = ({ value, onSearch }) => {
  const [input, setInput] = useState(value);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSearch(input);
  };

  return (
    <div className={styles.searchInput}>
      <CustomInput
        type='text'
        placeholder='Поиск...'
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        alwaysVisible
      />
      <CustomButton 
        onClick={() => onSearch(input)} 
        variant='newsButtonActive'
        className={styles.button}
      >
        <Typography 
          variant='body1' 
          weight='semibold' 
          color='white'
        > 
          Поиск
        </Typography> 
      </CustomButton>
    </div>
  );
};
