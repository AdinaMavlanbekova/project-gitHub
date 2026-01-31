import i18n from 'i18next';
import { useState, useEffect, useRef, type FC } from 'react';
import { useOutsideClick } from '@utils/hooks/useOutsideClick';
import { IconKgFlag, IconRuFlag, IconEnFlag } from '@assets/icons/index';
import { Typography } from '@ui/index';
import styles from './LanguageChanges.module.scss';
import type { TLanguage, ILangProps, TLanguageKey } from '../Types';


const languages: Record<TLanguageKey, TLanguage> = {
  ru: { flag: <IconRuFlag />, label: 'Ru', fullLabel: 'Русский' },
  en: { flag: <IconEnFlag />, label: 'En', fullLabel: 'English' },
  ky: { flag: <IconKgFlag />, label: 'Kg', fullLabel: 'Кыргызча' }, 
};

const normalizeLang = (lang: string): TLanguageKey => {
  const short = lang.split('-')[0].toLowerCase();

  const alias = short === 'kg' ? 'ky' : short;

  return (['ru', 'en', 'ky'] as const).includes(alias as TLanguageKey)
    ? (alias as TLanguageKey)
    : 'ru';
};

export const LanguageChanges: FC<ILangProps> = () => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState<TLanguageKey>(
    normalizeLang(i18n.language)
  );
  const langRef = useRef<HTMLDivElement | null>(null);

  useOutsideClick(langRef, () => setShowLangMenu(false), showLangMenu);

  const toggleLangMenu = () => setShowLangMenu(prev => !prev);

  const handleLangSelect = (lang: TLanguageKey) => {

    if (lang === currentLang) {
      setShowLangMenu(false);
      return; 
    }

    i18n.changeLanguage(lang);
    setCurrentLang(lang);
    setShowLangMenu(false);

    setTimeout(() => {
      window.location.reload();
    }, 120);
  };

  useEffect(() => {
    const onLangChange = (lng: string) => setCurrentLang(normalizeLang(lng));
    i18n.on('languageChanged', onLangChange);
    return () => i18n.off('languageChanged', onLangChange);
  }, []);

  return (
    <div
      className={styles.langSelector}
      ref={langRef}
    >
      <button
        className={styles.currentLangButton}
        onClick={toggleLangMenu}
        aria-haspopup='true'
        aria-expanded={showLangMenu}
        aria-label='Выбор языка'
      >
        {languages[currentLang].flag}
        <span>
          <Typography
            variant='body1'
            weight='regular'
          >
            {languages[currentLang].label}
          </Typography>
        </span>
      </button>

      {showLangMenu && (
        <ul className={styles.langMenu}>
          {Object.entries(languages).map(([key, { flag, fullLabel }]) =>
            key !== currentLang ? (
              <li key={key}>
                <button
                  className={styles.langOption}
                  onClick={() => handleLangSelect(key as TLanguageKey)}
                >
                  {flag}
                  <span>
                    <Typography
                      variant='body1'
                      weight='regular'
                    >
                      {fullLabel}
                    </Typography>
                  </span>
                </button>
              </li>
            ) : null
          )}
        </ul>
      )}
    </div>
  );
};
