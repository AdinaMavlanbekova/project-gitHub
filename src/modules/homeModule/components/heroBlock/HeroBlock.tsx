import { Typography } from '@ui/typography/view/Typography';
import { useTranslation } from 'react-i18next';
import { type FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { path } from '@utils/constants/constants';
import { CustomButton } from '@ui/customButton/view/CustomButton';
// import { AllModal } from '@modules/modal';
import { MultiContainer } from '@ui/multiContainer/view/MultiContainer';
import type { IHeroBlockProps } from '../Types';
import styles from './HeroBlock.module.scss';


const heroConfigData = {
    image: 'https://kubantoday.ru/wp-content/uploads/2020/09/7f4bb708a59be5683c24b4db8e41ed18.jpg',
    heroTitle: 'Честность — наш выбор. Прозрачность — наша миссия.',
    heroDescription: 'Объединяем усилия общества, государства и бизнеса для борьбы с коррупцией.',
};


export const HeroBlock: FC<IHeroBlockProps> = () => {
  const { t } = useTranslation();

  // const [isSubModalOpen, setDonIsModalOpen] = useState(false);
  // const openSubModal = () => setDonIsModalOpen(true);
  // const closeSubModal = () => setDonIsModalOpen(false);
  const [heroConfig, ] = useState(heroConfigData);

  
  const { image, heroTitle, heroDescription } = heroConfig;

    return (
      <section>
        <div className={styles.heroContent}>
          {image && (
          <div className={styles.heroImage}>
            <img
              src={image}
              alt={heroTitle}
            />
          </div>
          )}
          <MultiContainer>
            <div className={styles.innerContent}>
              {heroTitle && (
              <div className={styles.heroTitle}>
                <Typography
                  variant='h5'
                  weight='semi-bold'
                  color='white'
                >
                  {heroConfig.heroTitle}
                </Typography>
              </div>
              )}

              {heroDescription && (
              <div className={styles.heroDesc}>
                <Typography
                  variant='body2'
                  weight='regular'
                  color='white'
                >
                  {heroConfig. heroDescription}
                </Typography>
              </div>
              )}

              <div className={styles.buttonGroup}>
                {/* <div>
                  <CustomButton 
                    className='heroButton'
                    onClick={openSubModal} 
                  >
                    <Typography
                      weight='semi-bold'
                      color='white'
                      variant='body2'
                    >
                      Оставить заявку
                    </Typography>
                  </CustomButton>
                  <AllModal
                    type='sub'
                    isOpen={isSubModalOpen}
                    onClose={closeSubModal}
                  />
                </div> */}
                <div>
                  <Link to={path.about}>
                    <CustomButton 
                      className='heroButtonWhite'
                    >
                      <Typography
                        weight='semi-bold'
                        color='black'
                        variant='body2'
                      >
                        {t('btn.more')}
                      </Typography>
                    </CustomButton>
                  </Link>
                </div>
                
              </div>
            </div>
          </MultiContainer>
        </div>
      </section>
    );
};