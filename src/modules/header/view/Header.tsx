import { type FC, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOutsideClick, useMediaQuery } from '@utils/hooks/index';
import { MultiContainer, } from '@ui/index';
import { LogoImage } from '@assets/images';
import { Link } from 'react-router-dom';
import { path } from '@utils/constants/constants';
import { IconBurger, IconSearch, IconX } from '@assets/icons';
import styles from './Header.module.scss';
import { LanguageChanges } from '../components/languagesChanges/LanguageChanges';
import type { TLanguageKey } from '../components/Types';
import { SubHeader } from '../components/subHeader/SubHeader';

export const Header: FC = () => {
  const [currentLanguage, setCurrentLanguage] = useState<TLanguageKey>('ru');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLDivElement | null>(null);
  useOutsideClick(inputRef, () => setIsSearchActive(false), isSearchActive);

  useEffect(() => {
    if (isBurgerOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  }, [isBurgerOpen]);

  return (
    <header>
      <MultiContainer>
        <div className={styles.headerDispley}>
          <Link to={path.home}>
            <div className={styles.logo}>
              <img
                src={LogoImage}
                alt='Логотип'
              />
            </div>
          </Link>

          <div className={styles.rightSide}>
            <div 
              ref={inputRef} 
              onClick={() => navigate(path.globalSearch)}
              className={styles.iconSearch}
              aria-label='Поиск'
            >
              <IconSearch />
            </div>

            {isMobile ? (
              <button
                className={styles.burgerBtn}
                onClick={() => setIsBurgerOpen(true)}
                aria-label='Открыть меню'
              >
                <IconBurger />
              </button>
            ) : (
              <LanguageChanges
                currentLang={currentLanguage}
                setCurrentLang={setCurrentLanguage}
              />
            )}
          </div>
        </div>
      </MultiContainer>

      <hr className={styles.hr} />

      {!isMobile && (
        <MultiContainer>
          <SubHeader />
        </MultiContainer>
      )}

      {isMobile && (
        <>
          <div
            className={`${styles.mobileOverlay} ${isBurgerOpen ? styles.open : ''} `}
            onClick={() => setIsBurgerOpen(false)}
          />
          <aside
            className={`${styles.mobileDrawer} ${isBurgerOpen ? styles.open : ''} `}
            role='dialog'
            aria-modal='true'
          >
            <div className={styles.drawerHeader}>
              <button
                className={styles.closeBtn}
                onClick={() => setIsBurgerOpen(false)}
                aria-label='Закрыть меню'
              >
                {/* × */}
                <IconX />
              </button>
            </div>

            <div className={styles.langInDrawer}>
              <LanguageChanges
                currentLang={currentLanguage}
                setCurrentLang={setCurrentLanguage}
              />
            </div>

            <nav className={styles.navInDrawer}>
              <SubHeader mode='mobile'/>
            </nav>
          </aside>
        </>
      )}
    </header>
  );
};