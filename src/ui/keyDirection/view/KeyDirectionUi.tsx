import { useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { CustomButton, MultiContainer, NoImageCard, Typography } from '@ui/index';
import { AllModal } from '@modules/modal/allModal/view/AllModal';
import styles from './KeyDirectionUi.module.scss';
import type { IProps, KeyDirectionData } from '../type/KeyDirectionUi';


export const KeydirectionUi:FC<IProps> = ({data, variant}) => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState<KeyDirectionData | null>(null);


  const openModal = ( modalContent: KeyDirectionData ) => {
    setModalData(modalContent)
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false);

  return (
    <MultiContainer>
      <section className={styles.direction}>
        <Typography
          variant='h3'
          weight='bold'
          className={styles.title}
        >
          {t('hero.keydir')}
        </Typography>

        <div className={styles.grid}>
          {data.map((card, index) => (
            <div
              key={index}
              className={styles.card}
            >
              <NoImageCard
                variant={variant}
                noImage={{
                  title: card.title || '',
                  text: card.content || '',
                  
                  buttons: [
                    <CustomButton 
                      key={`${card.title}-${index}`}
                      variant='whiteLarge'
                      onClick={() => openModal(card.modalContent)}
                    >
                      <Typography
                        variant='body1'
                        weight='regular'
                        color='black'
                      >
                        {t('btn.more') }
                      </Typography>
                    </CustomButton>]
                }}
              />
            </div>
          ))}
        </div>

        <AllModal
          type='cardOpen'
          isOpen={isModalOpen}
          onClose={closeModal}
          data={modalData || undefined}
        />
      </section>
    </MultiContainer>
  );
};
