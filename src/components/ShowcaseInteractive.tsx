'use client';

import {
  Accordion,
  type AccordionItemData,
  Button,
  Card,
  DialogClose,
  DialogContent,
  DialogRoot,
  DialogTrigger,
  Input,
  PopoverClose,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  Select,
  type SelectOption,
  Switch,
  type TabItem,
  Tabs,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger
} from '@/components/ui';
import styles from '@/app/page.module.css';

const selectOptions: SelectOption[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' }
];

const tabItems: TabItem[] = [
  {
    value: 'overview',
    label: 'Overview',
    content:
      'CSS Modules for zero-runtime styling, Base UI for accessible behavior, and Motion springs where physical weight matters.'
  },
  {
    value: 'tokens',
    label: 'Tokens',
    content:
      'Translucent hairlines, diffused shadows, frosted glass layers, and size-aware optical tracking.'
  },
  {
    value: 'motion',
    label: 'Motion',
    content:
      'Critically damped springs (bounce: 0) on dialogs, snappy ease-out transitions on popovers, and reduced-motion fallbacks.'
  }
];

const accordionItems: AccordionItemData[] = [
  {
    value: 'styling',
    title: 'Why CSS Modules + CSS Variables?',
    content:
      'Zero runtime overhead, native React Server Component support, and clean scoping without utility-class clutter.'
  },
  {
    value: 'primitives',
    title: 'Why Base UI for primitives?',
    content:
      'Accessible focus management, keyboard navigation, and built-in data-starting-style / --transform-origin hooks.'
  },
  {
    value: 'motion',
    title: 'Where does Motion fit?',
    content:
      'Used selectively for critically-damped springs where physical weight and interruptibility matter; simple hovers stay pure CSS.'
  }
];

export function ShowcaseInteractive() {
  return (
    <>
      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Controls</h2>
        <Card surface="2" shadow="sm" padding="lg">
          <div className={styles.controlsGrid}>
            <Input placeholder="Workspace name…" aria-label="Workspace name" />
            <Select options={selectOptions} defaultValue="system" />
            <label htmlFor="notifications-switch" className={styles.switchRow}>
              <span>Notifications</span>
              <Switch id="notifications-switch" defaultChecked />
            </label>
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Navigation</h2>
        <Tabs items={tabItems} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Overlays &amp; Feedback</h2>
        <TooltipProvider>
          <div className={styles.row}>
            <DialogRoot>
              <DialogTrigger render={<Button variant="primary" />}>
                Open Dialog
              </DialogTrigger>
              <DialogContent
                title="Base UI + Motion Spring"
                description="Frosted glass surface with a critically-damped spring (bounce: 0)."
                footer={
                  <>
                    <DialogClose render={<Button variant="ghost" />}>
                      Cancel
                    </DialogClose>
                    <DialogClose render={<Button variant="primary" />}>
                      Confirm
                    </DialogClose>
                  </>
                }
              >
                <p>
                  Keyboard focus trapping, Escape dismissal, and soft backdrop
                  blur come out of the box.
                </p>
              </DialogContent>
            </DialogRoot>

            <PopoverRoot>
              <PopoverTrigger render={<Button variant="secondary" />}>
                Open Popover
              </PopoverTrigger>
              <PopoverContent>
                <div className={styles.popoverBody}>
                  <p>
                    Scales from <code>var(--transform-origin)</code> with a
                    frosted glass surface.
                  </p>
                  <div className={styles.popoverFooter}>
                    <PopoverClose render={<Button size="sm" variant="ghost" />}>
                      Dismiss
                    </PopoverClose>
                  </div>
                </div>
              </PopoverContent>
            </PopoverRoot>

            <TooltipRoot>
              <TooltipTrigger render={<Button variant="ghost" />}>
                Hover for Tooltip
              </TooltipTrigger>
              <TooltipContent>
                Instant after first open (skip-delay)
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger render={<Button variant="ghost" />}>
                Second Tooltip
              </TooltipTrigger>
              <TooltipContent>Zero delay when moving across</TooltipContent>
            </TooltipRoot>
          </div>
        </TooltipProvider>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Accordion</h2>
        <Accordion items={accordionItems} defaultValue={['styling']} />
      </section>
    </>
  );
}
