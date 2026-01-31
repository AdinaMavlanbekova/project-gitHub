import { type ReactNode } from 'react';

export type TVariant = 
| 'h1'
| 'h2'
| 'h3'
| 'h4'
| 'h5'
| 'h6'
| 'span'
| 'body1'
| 'body2'
| 'body3'
| 'body4'
| 'body5';

export type TWeight = 'regular' | 'medium' | 'bold' | 'light' | string;
export type TColor = 'black' | 'white' | 'error' | string;
export type TLineHeight = 'lineS' | 'lineM' | 'lineL' | 'lineXL' | string;
export type TTruncateOption = boolean | number | {words: number};

export interface ITypographyProps {
    variant?: TVariant;
    weight?: TWeight;
    color?: TColor;
    children?: ReactNode;
    className?: string;
    truncate?: TTruncateOption;
    lineHeight?: TLineHeight; 
}