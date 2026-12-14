'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import clsx from 'clsx';
import type React from 'react';
import styles from './Tabs.module.css';

export type TabItem = {
  value: string;
  label: React.ReactNode;
  content: React.ReactNode;
};

export function Tabs({
  items,
  defaultValue,
  className
}: {
  items: TabItem[];
  defaultValue?: string;
  className?: string;
}) {
  return (
    <BaseTabs.Root
      defaultValue={defaultValue ?? items[0]?.value}
      className={className}
    >
      <BaseTabs.List className={styles.list}>
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.value}
            value={item.value}
            className={styles.tab}
          >
            {item.label}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className={styles.indicator} />
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel
          key={item.value}
          value={item.value}
          className={clsx(styles.panel)}
        >
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}
