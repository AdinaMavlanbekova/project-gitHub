import { type FC, useMemo } from 'react';
import { MultiContainer, Typography } from '@ui/index';
import { splitBySentencesHalf } from '@utils/helpers/splitText';
import styles from './Info.module.scss';
import type { TInfoProps } from '../../types/Types';

export const Info: FC<TInfoProps> = ({data}) => {

  const { description, image } = data;
  
  const [topText, sideText] = useMemo(
    () => splitBySentencesHalf(description ?? ''),
    [description]
  );

  return (
    <section>
      <MultiContainer className={styles.content}>
        <section className={styles.desc}>
          <Typography
            variant='body1'
            weight='regular'
          >{topText}</Typography>
        </section>

        <div className={styles.imgInfo}>
          <div className={styles.img}>
            <img
              src={image}
              alt=''
            />
          </div>
          {sideText && (
            <div className={styles.info}>
              <Typography
                variant='body1'
                weight='regular'
                className={styles.preserve}
              >
                {sideText}
              </Typography>
            </div>
          )}
        </div>
      </MultiContainer>
    </section>
  );
};
