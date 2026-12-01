import { cva, type VariantProps } from 'class-variance-authority';

/*
 * Recipes of the accordion parts. Each part is a named group (`mg:group/accordion-*`).
 *
 * The orientation is not a variant: ng-primitives sets `data-orientation` on every part, as well as `data-open` /
 * `data-closed` on the item, the trigger and the content.
 */

/** Recipe of `mgAccordion` */
export const accordion = cva(
  [
    'mg:group/accordion mg:rounded-lg mg:text-sm mg:ring-1',
    'mg:data-[orientation=vertical]:block mg:data-[orientation=vertical]:w-full mg:data-[orientation=vertical]:max-w-96',
    'mg:data-[orientation=horizontal]:flex mg:data-[orientation=horizontal]:h-full mg:data-[orientation=horizontal]:max-h-96',
  ],
  {
    variants: {
      variant: {
        default:
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
      },
    },
  }
);

/** Recipe of `mgAccordionItem`: a group, so that the trigger knows whether its item is the last one */
export const accordionItem = cva(
  [
    'mg:group/accordion-item mg:flex',
    'mg:data-[orientation=vertical]:flex-col mg:data-[orientation=horizontal]:flex-row',
    'mg:[&_:is(h1,h2,h3,h4,h5,h6)]:m-0',
  ],
  {
    variants: {
      variant: {
        default: '',
      },
    },
  }
);

/** Recipe of `mgAccordionTrigger`: the `ng-icon` it contains turns over when the item is open */
export const accordionTrigger = cva(
  [
    'mg:group/accordion-trigger mg:flex mg:items-center mg:justify-between mg:gap-2 mg:rounded-lg mg:text-start',
    'mg:text-sm mg:font-medium mg:transition-all mg:outline-none mg:hover:underline',
    'mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
    'mg:[&_ng-icon]:shrink-0 mg:[&_ng-icon]:[--ng-icon__color:var(--mg-color-neutral-500)] mg:[&_ng-icon]:motion-safe:transition-transform',
    'mg:data-open:[&_ng-icon]:rotate-180',
    'mg:data-[orientation=vertical]:h-10 mg:data-[orientation=vertical]:w-full mg:data-[orientation=vertical]:px-3',
    'mg:data-[orientation=vertical]:not-group-last/accordion-item:border-b',
    'mg:data-[orientation=horizontal]:h-full mg:data-[orientation=horizontal]:w-10 mg:data-[orientation=horizontal]:py-3',
    'mg:data-[orientation=horizontal]:[writing-mode:sideways-lr] mg:data-[orientation=horizontal]:[text-orientation:sideways]',
    'mg:data-[orientation=horizontal]:not-group-last/accordion-item:border-r',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:dark:border-white/10 mg:dark:[&_ng-icon]:[--ng-icon__color:var(--mg-color-neutral-400)]',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
      },
    },
  }
);

/** Recipe of `mgAccordionContent`: opens and closes with the size measured by ng-primitives */
export const accordionContent = cva(
  [
    'mg:group/accordion-content mg:overflow-hidden mg:text-sm mg:motion-reduce:animate-none',
    'mg:data-open:animate-collapse-open mg:data-closed:animate-collapse-close',
    'mg:data-[orientation=vertical]:[--mg-collapse-closed-height:0px]',
    'mg:data-[orientation=vertical]:[--mg-collapse-height:var(--ngp-accordion-content-height)]',
    'mg:data-[orientation=horizontal]:[--mg-collapse-closed-width:0px]',
    'mg:data-[orientation=horizontal]:[--mg-collapse-width:var(--ngp-accordion-content-width)]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-600 mg:dark:text-neutral-400',
      },
    },
  }
);

export type AccordionVariants = VariantProps<typeof accordion>;
export type AccordionVariant = NonNullable<AccordionVariants['variant']>;
