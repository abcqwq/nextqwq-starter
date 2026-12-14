import clsx from 'clsx';
import type React from 'react';
import styles from './Avatar.module.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type AvatarProps = Omit<React.ComponentProps<'img'>, 'size'> & {
  size?: AvatarSize;
};

export function Avatar({
  size = 'md',
  alt = '',
  className,
  ...props
}: AvatarProps) {
  return (
    <div className={clsx(styles.avatar, styles[size], className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.img} alt={alt} {...props} />
    </div>
  );
}
