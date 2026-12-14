import clsx from 'clsx';
import type React from 'react';
import styles from './Card.module.css';

export type CardProps = React.ComponentProps<'div'> & {
  surface?: '1' | '2' | '3';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  padding?: 'none' | 'sm' | 'md' | 'lg';
};

export function Card({
  surface = '2',
  shadow = 'sm',
  padding = 'md',
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        styles.card,
        styles[`surface-${surface}`],
        styles[`shadow-${shadow}`],
        styles[`pad-${padding}`],
        className
      )}
      {...props}
    />
  );
}
