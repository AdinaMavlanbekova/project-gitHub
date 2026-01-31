import { type ReactNode, type FC,  Fragment, type ElementType } from 'react';
import styles from './Typography.module.scss';
import type { TVariant } from '../types/TypesTypography';
import type { TTruncateOption } from '../types/TypesTypography';
import type { ITypographyProps } from '../types/TypesTypography';

export const Typography: FC<ITypographyProps> = (props) => {
    const {
        variant = 'h4',
        weight = 'regular',
        children,
        className = '',
        color = 'black',
        truncate = false,
        lineHeight = 'lineL'
    } = props;

    const Tags: Record<TVariant, ElementType> = {
        h1: 'h1',
        h2: 'h2',
        h3: 'h3',
        h4: 'h4',
        h5: 'h5',
        h6: 'h6',
        span: 'span',
        body1: 'p',
        body2: 'p',
        body3: 'p',
        body4: 'p',
        body5: 'p'
    };
    
     const classNamedGenerated = [
        styles.text,
        styles[variant],
        styles[weight],
        styles[color],
        styles[lineHeight],
        className,
  ].join(' ').trim();

   const truncateString = (str: ReactNode, options: TTruncateOption): ReactNode => {
    if (typeof str !== 'string') return str;

    if (typeof options === 'number') {
      return str.length <= options ? str : str.slice(0, options) + '...';
    }

    if (typeof options === 'object' && 'words' in options) {
      const words = str.trim().split(/\s+/);
      return words.length <= options.words
        ? str
        : words.slice(0, options.words).join(' ') + '...';
    }

    return str;
  };

    const convertNewlinesToBreaks = (text: ReactNode): ReactNode => {
    if (typeof text === 'string') {
      return text
        .split('\r\n')
        .map((line, index) => <Fragment key={index}>{line}</Fragment>);
    }
    return text;
  };

  const TagName = Tags[variant];

  return (
    <TagName className={classNamedGenerated}>
      {!truncate
        ? convertNewlinesToBreaks(children)
        : truncateString(children, truncate)}
    </TagName>
  );

};