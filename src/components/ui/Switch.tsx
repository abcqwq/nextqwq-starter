'use client';

import { Switch as BaseSwitch } from '@base-ui/react/switch';
import clsx from 'clsx';
import { motion } from 'motion/react';
import type React from 'react';
import styles from './Switch.module.css';

export type SwitchProps = React.ComponentProps<typeof BaseSwitch.Root>;

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root className={clsx(styles.root, className)} {...props}>
      <BaseSwitch.Thumb
        render={
          <motion.span
            layout
            transition={{ type: 'spring', bounce: 0, duration: 0.25 }}
          />
        }
        className={styles.thumb}
      />
    </BaseSwitch.Root>
  );
}
