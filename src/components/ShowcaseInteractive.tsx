'use client';

import {
  Accordion,
  type AccordionItemData,
  Button,
  DialogClose,
  DialogContent,
  DialogRoot,
  DialogTrigger,
  PopoverClose,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger
} from '@/components/ui';
import styles from '@/app/page.module.css';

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
      'Accessible focus management, keyboard navigation, and built-in data-starting-style / --transform-origin hooks for crisp CSS transitions.'
  },
  {
    value: 'motion',
    title: 'How is motion tuned?',
    content:
      'Fast ease-out curves under 300ms, scale(0.97) press feedback, transform-origin-aware popovers, and reduced-motion support.'
  }
];

export function ShowcaseInteractive() {
  return (
    <>
      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Overlays &amp; Feedback</h2>
        <TooltipProvider>
          <div className={styles.row}>
            <DialogRoot>
              <DialogTrigger render={<Button variant="primary" />}>
                Open Dialog
              </DialogTrigger>
              <DialogContent
                title="Base UI Dialog"
                description="Focus-trapped, Escape-dismissible, and animated with CSS @starting-style."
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
                  No manual exit-delay timers or hand-rolled portal hacks.
                  Keyboard and screen-reader behavior come out of the box.
                </p>
              </DialogContent>
            </DialogRoot>

            <PopoverRoot>
              <PopoverTrigger render={<Button variant="secondary" />}>
                Open Popover
              </PopoverTrigger>
              <PopoverContent>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.625rem'
                  }}
                >
                  <p style={{ fontSize: '0.875rem' }}>
                    Scales from <code>var(--transform-origin)</code> so it
                    emerges directly from its trigger.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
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
