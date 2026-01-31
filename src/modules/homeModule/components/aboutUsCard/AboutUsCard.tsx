import { Typography, NoImageCard, CustomButton, MultiContainer } from '@ui/index';
import { useTranslation } from 'react-i18next';
import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { path } from '@utils/constants/constants';
import styles from './AboutUsCard.module.scss';


export const AboutUsCard:FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const data = [
    {
      type: 'mainImage',
      url: 'https://dolon.kg/wp-content/uploads/2024/12/56c43e0d2a91937970b5972de3b02999.jpg'
    },
    {
      type: 'card',
      title: t('hero.mission'),
      content: 'The black-and-white duo—a male named Bao Li and a female called Qing Bao—landed this morning at Dulles International Airport before being transported by truck to their new home. According to a statement from the zoo, “The animal care team reported that [the pandas] exited their crates and began exploring their new indoor enclosures, in which keepers placed ample bamboo for the bears to eat.”',
      hash: '#mission',
    },
    {
      type: 'card',
      title: t('hero.team'),
      content: 'Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений... Развитие долгосрочных отношений...',
      hash: '#team',
    },
    {
      type: 'card',
      title: t('hero.about'),
      content: 'Развитие долгосрочных отношений...',
      hash: '#about'
    },
  ];

  const mainImage = data.find((item) => item.type === 'mainImage');
  const cards = data.filter((item) => item.type === 'card');
  const buttonVariant = 'primary';
  

    return (
      <section >
        <MultiContainer className={styles.moduleContent}>
          <div className={styles.title}>
          
            <Typography
              variant='h3'
              weight='bold'
            > 
              {t('nav.aboutUs')}
            </Typography>
          </div>
          {mainImage && (
          <div className={styles.mainImage}>
            <img
              src={mainImage.url}
              alt='main'
            />
          </div>
        )}
        
          <div className={styles.cardsContent}>
            {cards.map((card, i) => (
              <div
                className={styles.cards}
                key={i}
              >
                <NoImageCard
                  variant='grey'
                  noImage={{
                  title: card.title || '',
                  text: card.content || '',
                  buttons: [
                    <CustomButton 
                      key='btn'
                      variant='primary'
                      onClick={() => navigate(`${path.about}${card.hash ?? ''}`)}
                    >
                      <Typography
                        variant='body1'
                        weight='regular'
                        color={buttonVariant === 'primary' ? 'white' : 'black'}
                      >
                        {t('btn.more') }
                      </Typography>
                    </CustomButton>]
                }}
                />
              </div>
          ))}
          </div>         
        </MultiContainer>
      </section>
    )
}