'use client';

import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import clsx from 'clsx';
import type React from 'react';
import styles from './Tooltip.module.css';

export function TooltipProvider({
  children,
  delay = 400,
  closeDelay = 0
}: {
  children: React.ReactNode;
  delay?: number;
  closeDelay?: number;
}) {
  return (
    <BaseTooltip.Provider delay={delay} closeDelay={closeDelay}>
      {children}
    </BaseTooltip.Provider>
  );
}

export const TooltipRoot = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

export function TooltipContent({
  children,
  sideOffset = 6,
  side = 'top',
  className
}: {
  children: React.ReactNode;
  sideOffset?: number;
  side?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        sideOffset={sideOffset}
        side={side}
        className={styles.positioner}
      >
        <BaseTooltip.Popup className={clsx(styles.popup, className)}>
          {children}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}
