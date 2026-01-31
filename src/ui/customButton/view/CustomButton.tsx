import type { FC, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography } from '@ui/typography/view/Typography';
import styles from './CustomButton.module.scss';
import type { IButtonProps } from '../types/CustomButtonTypes';

export const CustomButton: FC<IButtonProps> = ({
  to,
  onClick,
  variant = '',
  children,
  disabled = false,
  className = '',
  actionType = 'button',
  style,
}) => {
  const navigate = useNavigate();

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (to) {
      if (to.startsWith('http')) {
        window.open(to, '_blank');
      } else if (to.includes('#')) {
        const [path] = to.split('#');
        navigate(path);
      } else {
        navigate(to);
      }
    }

    if (onClick) {
      onClick(e);
    }
  };

  const combinedClassName = [
    styles.button,
    styles[variant],
    disabled && styles.disabled,
    styles[className] || className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      onClick={handleClick}
      type={actionType}
      className={combinedClassName}
      disabled={disabled}
      style={style} 
    >
      <Typography
        variant='body1'
        weight='regular'
        className={styles.typography}
      >
        {children}
      </Typography>
    </button>
  );
};
