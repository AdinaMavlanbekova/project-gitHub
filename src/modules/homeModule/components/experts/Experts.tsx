import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { CustomButton, MultiContainer, Typography } from '@ui/index';
import { IconCheckMark } from '@assets/icons';
import { Link } from 'react-router-dom';
import { path } from '@utils/constants/constants';
import style from './Experts.module.scss';


export const Experts: FC = () => {
  const { t } = useTranslation();

  const textConstants = [
    {
      title: t('nav.nationalEx'),
      text: 'С нами работают признанные кыргызстанские эксперты — исследователи, юристы, преподаватели и активисты, которые знают местный контекст и работают над устойчивыми решениями.',
      path: path.nationalEx
    },
    {
      title: t('nav.internationalEx'),
      text: 'Институт сотрудничает с ведущими специалистами в сфере антикоррупционной политики из разных стран. Их опыт помогает адаптировать лучшие международные практики для Кыргызстана.',
      path: path.internationalEx
    },
  ];

  return (
    <MultiContainer>
      <section className={style.experts}>
        <Typography
          variant='h2'
          className={style.title}
        >
          {t('nav.experts')}
        </Typography>
        <div className={style.card}>
          {textConstants.map((item, index) => (
            <div
              key={index}
              className={style.cardItem}
            >
              <div className={style.cardPar}>
                <Typography
                  variant='h4'
                  className={style.cardTitle}
                >
                  <IconCheckMark className={style.cardIcon}/> {item.title}
                </Typography>
                <Typography
                  variant='body2'
                  className={style.cardText}
                >
                  {item.text}
                </Typography>
                <CustomButton
                  className={style.cardBtn}
                  variant='whiteLarge'
                >
                  <Link to={item.path}>
                    <Typography variant='body2'>{t('btn.more')}</Typography>
                  </Link>
                </CustomButton>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MultiContainer>
  );
};
