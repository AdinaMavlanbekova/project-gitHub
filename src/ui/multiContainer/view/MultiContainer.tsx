import { type FC } from 'react';
import { type IMultiContainerProps } from '../types/MultiContainerTypes';
import styles from './MultiContainer.module.scss';


export const MultiContainer: FC<IMultiContainerProps> = ({children,  className = '', ...rest}) => {
    return (
      <div
        className={`${styles.container} ${className}`}
        {...rest}
      >
        {children}
      </div>
    );
};