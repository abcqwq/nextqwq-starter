import clsx from 'clsx';
import type React from 'react';
import styles from './Badge.module.css';

export type BadgeProps = React.ComponentProps<'span'> & {
  tone?: 'neutral' | 'accent';
};

export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[tone], className)} {...props} />
  );
}
