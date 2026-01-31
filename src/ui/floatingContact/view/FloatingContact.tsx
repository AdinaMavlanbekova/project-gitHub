import { useState } from 'react';
import { type FC } from 'react';
import { IconFloatingContact } from '@assets/icons/index';
import { IconEMail } from '@assets/icons/index';
import { IconWhatsApp } from '@assets/icons/index';
import { contactData } from '@utils/constants/constants'
import styles from './FloatingContact.module.scss';
// import type { IFloatingContactProps } from '../type/FloatingContactType';

export const FloatingContact:FC = () => {

    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    return (
      <div className={styles.floatingContent}>
        {isOpen && ( 
        <div className={styles.menu}>
          <a 
            href={`https://wa.me/${contactData.whatsapp}`}
            target='_blank'
            rel='noopener noreferrer'
            className={styles.menuItem}
            aria-label='Написать в WhatsApp'
          >
            <IconWhatsApp />
          </a>

          <a
            href={`mailto:${contactData.email}`}
            className={styles.menuItem}
            aria-label='Написать на почту'
          >
            <IconEMail />
          </a>
        </div>
        )}

        <button
          className={`${styles.mainButton} ${isOpen ? styles.open : ''}`}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label='Контактные способы связи'
        >
          <div className={styles.iconContainer}>
            <div className={`${styles.iconContainer} ${isOpen ? styles.rotate : ''}`}>
              <div className={styles.icon}><IconFloatingContact  /></div>
              <div className={styles.closeIcon} />
            </div>
          </div>
        </button>
      </div>
    );
};