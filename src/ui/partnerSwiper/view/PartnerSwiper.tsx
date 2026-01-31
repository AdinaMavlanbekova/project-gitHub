import { type FC, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {Swiper, SwiperSlide} from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { MultiContainer, Typography } from '@ui/index';
import { Autoplay } from 'swiper/modules';
import { usePartners } from '../api/usePartnerSwiper';
import styles from './PartnerSwiper.module.scss'


const withProtocol = (url?: string) => {
  if (!url) return '';
  const s = url.trim();
  if (/^(https?:|data:|blob:|\/)/i.test(s)) return s;
  return `https://${s}`;
};
const MIN_SLIDES = 8;


export const PartnerSwiper:FC = () => {
  const { t } = useTranslation();

  const { partnerData, isLoading, error, fetchRequest } = usePartners();

  useEffect(() => { void fetchRequest(); }, [fetchRequest]);

  const renderData = useMemo(() => {
    if (!partnerData?.length) return [];
    let arr = [...partnerData];
    while (arr.length < MIN_SLIDES) arr = arr.concat(partnerData);
    return arr.slice(0, Math.max(arr.length, MIN_SLIDES));
  }, [partnerData]);


    return (
      <MultiContainer>
        <div className={styles.title}>
          <Typography
            variant='h3'
            weight='semibold'
          >
            {t('hero.partners')}
          </Typography>
        </div>
        <div className={styles.slideContent}>

          {isLoading && <div className={styles.loader}>Загрузка…</div>}
          {error && <div className={styles.error}>Ошибка: {error}</div>}
          {!isLoading && !error && partnerData.length === 0 && (
            <div className={styles.empty}>Пока нет партнеров</div>
          )}

          {!isLoading && !error && renderData.length > 0 && (
          <Swiper
            modules={[Autoplay, Pagination]}
            centeredSlides={true}
            loop={true}
            slideToClickedSlide={true}
            className={styles.customSwiper}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: `.${styles.customPagination}`,
            }}
            breakpoints={{
              1024: {
                slidesPerView: 5,
              },
              767: {
                slidesPerView: 3,
              },
              0: {
                slidesPerView: 1.5,
              },
            }}
          >
            {renderData.map((p) => {
              const key = String(p.id ?? p.name ?? Math.random());
              const logo = withProtocol(p.logo);
              const href = withProtocol(p.website);
              const content = (
                <img
                  src={logo}
                  alt={p.name}
                  loading='lazy'
                />
              );
              return (
                <SwiperSlide key={key}>
                  <div className={styles.card}>
                    {href
                      ? (
                        <a 
                          href={href} 
                          target='_blank' 
                          rel='noopener noreferrer' 
                          aria-label={p.name}
                        >
                          {content}
                        </a>
                        )
                      : content
                    }
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
          )}
          <div
            className={styles.customPagination}
            slot='pagination'
          />
        </div>
      </MultiContainer>
    )
  }