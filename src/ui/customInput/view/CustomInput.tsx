import { type FC, useRef } from 'react';
import { IconSearch, IconX } from '@assets/icons';
import type { ICustomInputProps } from '../types/CustomInputProps';
import styles from './CustomInput.module.scss';

export const CustomInput: FC<ICustomInputProps> = ({
  placeholder = '',
  value,
  onChange,
  type = '',
  label,
  id = '',
  onClick,
  onKeyDown,
  onClear,
}) => {
  const showClear = !!value && String(value).length > 0;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    if (onClear) onClear();
    else if (onChange) {
      onChange({target: {value:''}} as unknown as React.ChangeEvent<HTMLInputElement>);
    }
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape' && showClear) {
      e.preventDefault();
      handleClear();
      return;
    }
    onKeyDown?.(e);
  };

  return (
    <div className={styles.customInput}>
      {label && <label htmlFor={id}>{label}</label>}

      <div className={`${styles.inputWithIcon} ${styles.leftIcon}`}>
        <IconSearch className={styles.inputIcon} />
        <input
          ref={inputRef}
          placeholder={placeholder}
          type={type}
          value={value}
          onChange={onChange}
          id={id}
          name={id}
          onClick={onClick}
          onKeyDown={handleKeyDown}
        />

        {showClear && (
          <button
            type='button'
            className={styles.clearButton}
            aria-label='Очистить поле'
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleClear}
          >
            <IconX />
          </button>
        )}
      </div>
    </div>
  );
};
