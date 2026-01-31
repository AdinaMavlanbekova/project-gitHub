import { type FC } from 'react';
// import { AllModal } from '@modules/modal';
import { MultiContainer, Typography } from '@ui/index';
import styles from './LeaveRequest.module.scss';

export const LeaveRequest: FC = () => {
  // const [isSubModalOpen, setSubIsModalOpen] = useState(false);
  // const openSubModal = () => setSubIsModalOpen(true);
  // const closeSubModal = () => setSubIsModalOpen(false);

  return (
    <section>
      <MultiContainer>
        <div className={styles.content}>
          <div className={styles.title}>
            <Typography
              variant='h3'
              weight='bold'
            >
              Сеть по превенции коррупции Кыргызстана
            </Typography>
          </div>
      

          <div className={styles.image}>
            <img
              src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXEcE75-bcRjGyl0cytaeO-wBIGizyfH5dow&s'
              alt=''
            />
          </div>

          <div className={styles.description}>
            <Typography
              variant='body1'
              weight='regular'
            >
              Если хотите стать партнером/волонтером института, зарегистрируйтесь по кнопке ниже
            </Typography>
          </div>

          {/* <div className={styles.buttonWrapper}>
            <CustomButton
              className={styles.KorrupBut}
              onClick={openSubModal}
              variant='corrupBtn'
            >
              <Typography
                variant='h6'
                weight='semibold'
                color='white'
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
        </div>
      </MultiContainer>
    </section>
  );
};