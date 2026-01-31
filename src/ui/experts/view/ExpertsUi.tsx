import { CustomButton, CustomInput, ExpertCard, MultiContainer, Typography, } from '@ui/index';
import { useTranslation } from 'react-i18next';
import { type FC, useState } from 'react';
import { Link } from 'react-router-dom';
import type { IProps } from '../types/ExpertsUiTypes';
import styles from './ExpertsUi.module.scss';


export const ExpertsUi:FC<IProps> = ({
  cards, 
  buttonData, 
}) => {

  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const filteredCards = cards.filter((card) => {
    const queryWords = searchQuery.toLowerCase().trim().split(/\s+/);
    const cardText = `${card.name} ${card.profession} ${card.text}`.toLowerCase();
    return queryWords.every((word) => cardText.includes(word));
  });

  return (
    <MultiContainer>
      <div className={styles.pageContent}>

        <div className={styles.search}>
          <CustomInput
            placeholder={t('input.searchName')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            searchMode
            visible={isSearchActive}
            onClick={() => setIsSearchActive(true)}
            alwaysVisible
          />
        </div>

        <div className={styles.buttonContent}>
          {
            buttonData.map((t, i) => (
              <Link
                to={t.path}
                key={i}
              >
                <CustomButton 
                  className={t.variant}
                >
                  <Typography
                    variant='body1'
                    weight='regular'
                    color={t.variant === 'expertButtonActive' ? 'white' : 'black'}
                  >
                    {t.text}
                  </Typography>
                </CustomButton>
              </Link>
            ))
          }
        </div>
        
        <div className={styles.cardContent}>
          {filteredCards.length > 0 ? (
            filteredCards.map((t, i) => (
              <div key={i}>
                <ExpertCard 
                  image={t.img}
                  name={t.name}
                  profession={t.profession}
                  text={t.text}
                />
              </div>
            ))
          ) : (
            <Typography
              variant='body1'
              color='gray'
            >
              {t('general.none')}
            </Typography>
          )}
        </div>
      </div>
    </MultiContainer>
  )
}
