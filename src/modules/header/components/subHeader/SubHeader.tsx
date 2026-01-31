import { type FC, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation, generatePath } from 'react-router-dom';
import { path } from '@utils/constants/constants';
import { Typography } from '@ui/index';
import { useEdu } from '@modules/educationModule/api/useEdu';
import type { TLang } from '@utils/types/Types';
import { getEduTitle } from '@utils/helpers/getEduTitle';
import type { TEduItem } from '@modules/educationModule/types/Types';
import { IconDropdown } from '@assets/icons';
import { subHeaderData, subHeaderDropdowns as staticDropdowns, type DropdownGroup } from '@utils/constants/constants';
import { isMastersItem } from '@utils/helpers/eduUtils';
import { type TSubProps } from '../Types';
import styles from './SubHeader.module.scss';

export const SubHeader:FC<TSubProps> = ({mode = 'desktop'}) => {
  const location = useLocation();
  const { t } = useTranslation();
  const isMobile = mode === 'mobile';
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const { eduData, fetchRequest } = useEdu();

  useEffect (() => {
    if (!eduData?.length) void fetchRequest();
  }, [eduData?.length, fetchRequest]);

  const lang = ((): TLang => {
    try {
      return (localStorage.getItem('language') ?? 'ru') as TLang;
    } catch {
      return 'ru' as TLang;
    }
  })();

  const eduItemsApi = useMemo(() => {
    const list = Array.isArray(eduData) ? eduData : [];
    return list.map((i: TEduItem) => ({
      key: String(i.id),
      label: getEduTitle(i.title, lang),
      path: isMastersItem(i)
        ? path.masters
        : generatePath(path.openEdu, {id: String(i.id) }),
    }));
  }, [eduData, lang]);

  const dropdowns: DropdownGroup[] = useMemo(() => {
    return staticDropdowns.map((grp) =>
      grp.key !== 'education'
        ? grp
        : {
            ...grp,
            items: eduItemsApi.length ? eduItemsApi : grp.items,
          },
    );
  }, [eduItemsApi]);
  
  const toggle = (key: string) => setActiveDropdown(prev => (prev === key ? null : key));
  const labelOf = (x: { titleKey?: string; label?: string }) => (x.titleKey ? t(x.titleKey) : (x.label ?? ''));

  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);


  return (
    <nav className={`${styles.navbar} ${isMobile ? styles.mobileMenuActive : ''}`}>
      <div className={styles.linksWrapper}>

        {subHeaderData.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
          >
            {({ isActive }) => (
              <Typography
                variant='body1'
                weight='regular'
                color={isActive ? 'blue' : 'black'}
              >
                {t(item.titleKey)}
              </Typography>
            )}

          </NavLink>
        ))}

        {dropdowns.map((drop) => {
          const isOpen = activeDropdown === drop.key;

          return (
            <div
              key={drop.key}
              className={styles.dropdownTrigger}
            >
              <span className={styles.iconInline}>
                <NavLink
                  to={drop.root.path}
                  className={styles.dropdownLink}
                >
                  {({isActive}) => (
                    <Typography
                      variant='body1'
                      weight='regular'
                      color={isActive ? 'blue' : 'black'}
                    >
                      {labelOf(drop.root)}
                    </Typography>
                  )}
                </NavLink>
                <button
                  type='button'
                  className={`${styles.iconD} ${isOpen ? styles.iconOpen : ''}`}
                  onClick={(e) => {
                    // e.preventDefault();
                    e.stopPropagation();
                    toggle(drop.key);
                  }}
                  aria-expanded={isOpen}
                  aria-label={`Раскрыть меню ${labelOf(drop.root)}`}
                >
                  <IconDropdown />
                </button>
              </span>

              {isOpen && (
                <div className={styles.dropdownMenu}>
                  {drop.items.map((item, idx) => (
                    <NavLink
                      to={item.path}
                      key={`${item.path}-${idx}`} 
                      onClick={() => setActiveDropdown(null)}
                    >
                      {({isActive}) => (
                        <Typography
                          variant='body1'
                          weight='regular'
                          color={isActive ? 'blue' : 'black'}
                        >
                          {labelOf(item)}
                        </Typography>
                      )}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          )
        })}

      </div>
    </nav>
  );
};