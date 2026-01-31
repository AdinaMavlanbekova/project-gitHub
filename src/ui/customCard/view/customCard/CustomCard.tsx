import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography } from '@ui/typography/view/Typography';
import styles from './CustomCard.module.scss';
import type { CustomCardProps } from '../../types/CustomCardProps';

export const CustomCard:FC<CustomCardProps & { to?: string }> = ({
  imageSrc,
  title,
  content,
  actions, 
  style,
  className = '',
  to,
  buttons = [],
  button = ''
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) navigate(to);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (to && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <div
      className={`${styles.custom_card} ${className}`}
      style={style}
      onClick={handleClick}
      role={to ? 'link' : undefined}
      tabIndex={to ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      {imageSrc && (
        <div className={styles.inWrapper}>
          <img
            src={imageSrc}
            alt='card image'
            className={styles.image}
          />
        </div>
      )}

      <div className={styles.textContent}>
        {title && <Typography
          variant='h6'
          weight='semibold'
          className={styles.title}
                  >{title}</Typography>}
        {content && <Typography
          variant='body3'
          weight='regular'
          className={styles.content}
                    >{content}</Typography>}

        {(button || actions || buttons.length > 0) && (
          <div className={styles.footer}>
            {button && (
              <div className={styles.buttonWrapper}>
                {button}
              </div>
            )}
            {actions}
            {buttons.map((button, index) => (
              <div
                key={index}
                className={styles.buttonWrapper}
              >
                {button}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
