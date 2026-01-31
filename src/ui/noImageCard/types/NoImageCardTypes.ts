import { type ReactElement } from 'react';

export interface INoImageCardProps {
  noImage: {
    title: string;
    text: string;
    buttons?: ReactElement[];
  };
  style?: React.CSSProperties;
  variant?: 'grey' | 'blue';
}