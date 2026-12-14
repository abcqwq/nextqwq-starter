import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';
import NextLink from 'next/link';
import type React from 'react';
import styles from './Link.module.css';

export type LinkProps = React.ComponentProps<typeof NextLink> & {
  external?: boolean;
};

export function Link({
  external = false,
  className,
  children,
  ...props
}: LinkProps) {
  return (
    <NextLink
      className={clsx(styles.link, className)}
      target={external ? '_blank' : props.target}
      rel={external ? 'noopener noreferrer' : props.rel}
      {...props}
    >
      {children}
      {external && <ArrowUpRight className={styles.icon} size={15} />}
    </NextLink>
  );
}
