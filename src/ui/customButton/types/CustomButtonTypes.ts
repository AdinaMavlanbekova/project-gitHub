import type { ReactNode, MouseEvent } from 'react';

export interface IButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'noBG' | string;
  // mode?: 'button' | 'link';
  to?: string;
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  children: ReactNode;
  actionType?: 'button' | 'submit' | 'reset';
  iconPaint?: boolean;
  ariaLabel?: string;
  style?: React.CSSProperties;
}
