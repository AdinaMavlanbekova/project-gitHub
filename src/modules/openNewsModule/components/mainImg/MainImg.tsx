import { type FC, useState } from 'react';
import { MultiContainer, Typography } from '@ui/index';
import { IconShare, IconBCopy, IconBWhatsapp, IconBFB, IconBTG } from '@assets/icons';
import styles from './MainImg.module.scss';
import type { TMainImgProps } from '../../types/Types';

export const MainImg: FC<TMainImgProps> = ({ data }) => {
  const { image, date, title } = data;
  const [isShareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = window.location.href;
  
  const shareData = [
    {
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareUrl)}`,
      icon: <IconBWhatsapp />,
      name: 'Whats App'
    },
    {
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}`,
      icon: <IconBTG />,
      name: 'Telegram'
    },
    {
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      icon: <IconBFB />,
      name: 'Facebook'
    }
  ]


  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Не удалось скопировать');
    }
  };

  return (
    <>
      <div className={styles.imgTitle}>
        <div className={styles.img}>
          <img
            src={image}
            alt={title}
          />
        </div>
        <MultiContainer className={styles.title}> 
          <Typography
            variant='h2'
            weight='semibold'
            color='white'
          >
            {title}
          </Typography>
          <Typography
            variant='body2'
            weight='regular'
            color='white'
          >{date}</Typography>
        </MultiContainer>
      </div>

      <MultiContainer
        onClick={() => setShareOpen(!isShareOpen)}
        className={styles.share}
      >
        <Typography
          variant='body2'
          weight='regular'
          color='blue'
          className={styles.shareTrigger}
        >
          <span className={styles.icon}><IconShare /></span>
          Поделиться
        </Typography>

        {isShareOpen && (
          <div className={styles.sharePopover}>
            {shareData.map((item, index) => (
              <a 
                key={index}
                href={item.href}
                target='_blank'
                rel='noopener noreferrer'
                className={styles.shareBtn}
              >
                {item.icon}
                <Typography
                  variant='body4'
                  weight='regular'
                >{item.name}</Typography>
              </a>
            ))}
    
            <button
              onClick={(e) => {e.stopPropagation(); handleCopy()}}
              className={styles.shareBtn}
            >
              <IconBCopy />
              <Typography
                variant='body4'
                weight='regular'
              >Скопировать</Typography>
            </button>
            {copied && (
              <div className={styles.copyPopover}>Ссылка скопирована!</div>
            )}
          </div>
        )}
      </MultiContainer>  
    </>
  );
};
