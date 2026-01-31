import { type FC } from 'react';
import { KeydirectionUi, PartnerSwiper } from '@ui/index';
import { keyD } from '@utils/constants/constants';
import { Experts } from './components/experts/Experts';
import { HeroBlock } from './components/heroBlock/HeroBlock';
import { NewsSection } from './components/newsSection/NewsSection';
import { AboutUsCard } from './components/aboutUsCard/AboutUsCard';
import { SingleSwiper } from './components/singleSwiper/SingleSwiper';

export const HomeModule: FC = () => {

    return (
      <>
        <HeroBlock /> 
        <AboutUsCard />
        <SingleSwiper />
        <NewsSection />
        <Experts/>
        <KeydirectionUi 
          data={keyD}
          variant='blue'
        />
        <PartnerSwiper />
      </>
    );
};
