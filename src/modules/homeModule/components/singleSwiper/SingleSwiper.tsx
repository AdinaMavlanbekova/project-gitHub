import { type FC, useState } from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { MultiContainer } from '@ui/index';
import styles from './SingleSwiper.module.scss';

export const SingleSwiper:FC = () => {

   const [activeIndex, setActiveIndex] = useState(0);

    const cards = [
        { singleImg: 'https://static.vecteezy.com/system/resources/thumbnails/049/855/347/small_2x/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-photo.jpg', title: 'подписан меморандум', desc: 'wefef'},
        { singleImg: 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D', title: 'подписан меморандум', desc: 'jbgvfvffff'},
        { singleImg: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYqoKTu_o3Zns2yExbst2Co84Gpc2Q1RJbA&s', title: 'подписан меморандум', desc: 'kkkkkkkkkkkk'},
        { singleImg: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc9APxkj0xClmrU3PpMZglHQkx446nQPG6lA&s', title: 'подписан меморандум', desc: ';;;;;;;;;;'},
        { singleImg: 'https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg', title: 'подписан меморандум', desc: 'dddddddddddd'},
    ];

    return (
      <section className={styles.shadow}>
        <MultiContainer className={styles.swiperContent}>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1.2}
            initialSlide={0}
            spaceBetween={82}
            pagination={{
              clickable: true,
              el: `.${styles.customPagination}`,
            }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            loop={true}
            navigation
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className={styles.swiperWrapper}
            style={{ paddingBottom: '46px', width: '100%' }}
            breakpoints={{
            0: {
              slidesPerView: 1,
              slidesOffsetAfter: 0,
            },
            767: {
              slidesPerView: 1.1,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 1.2,
              spaceBetween: 82,
            }
          }}
          >
            {cards.map((card, i) => (
              <SwiperSlide 
                className={styles.swiperCard}
                key={i}
              >
                <div className={styles.slideInner}>
                  <img
                    src={card.singleImg}
                    alt={card.title}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div  
            className={styles.customPagination} 
          />
          <div className={styles.description}>
            <div>{cards[activeIndex].title}</div>
            <div>{cards[activeIndex].desc}</div>
          </div> 
        </MultiContainer>
      </section>
    )
}