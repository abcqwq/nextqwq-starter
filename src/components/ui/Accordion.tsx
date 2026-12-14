'use client';

import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import type React from 'react';
import styles from './Accordion.module.css';

export type AccordionItemData = {
  value: string;
  title: React.ReactNode;
  content: React.ReactNode;
};

export function Accordion({
  items,
  defaultValue,
  multiple = false,
  className
}: {
  items: AccordionItemData[];
  defaultValue?: string[];
  multiple?: boolean;
  className?: string;
}) {
  return (
    <BaseAccordion.Root
      defaultValue={defaultValue}
      multiple={multiple}
      className={clsx(styles.root, className)}
    >
      {items.map((item) => (
        <BaseAccordion.Item
          key={item.value}
          value={item.value}
          className={styles.item}
        >
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className={styles.trigger}>
              <span>{item.title}</span>
              <ChevronDown className={styles.chevron} size={16} />
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className={styles.panel}>
            <div className={styles.panelInner}>{item.content}</div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}
