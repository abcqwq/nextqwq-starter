import clsx from 'clsx';
import type React from 'react';
import styles from './Input.module.css';

export type InputProps = React.ComponentProps<'input'>;

export function Input({ className, ...props }: InputProps) {
  return <input className={clsx(styles.input, className)} {...props} />;
}
