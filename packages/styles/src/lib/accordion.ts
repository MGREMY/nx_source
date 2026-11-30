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
    'mg:group/accordion mg:rounded-lg mg:border mg:shadow-sm',
    'mg:data-[orientation=vertical]:block mg:data-[orientation=vertical]:w-full mg:data-[orientation=vertical]:max-w-96',
    'mg:data-[orientation=horizontal]:flex mg:data-[orientation=horizontal]:h-full mg:data-[orientation=horizontal]:max-h-96',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-stone-200 mg:bg-stone-50 mg:dark:border-stone-800 mg:dark:bg-stone-900',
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
    'mg:group/accordion-trigger mg:flex mg:items-center mg:justify-between mg:text-base mg:font-medium',
    'mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline mg:data-focus-visible:outline',
    'mg:[&_ng-icon]:motion-safe:transition-transform mg:data-open:[&_ng-icon]:rotate-180',
    'mg:data-[orientation=vertical]:h-11 mg:data-[orientation=vertical]:w-full mg:data-[orientation=vertical]:px-4',
    'mg:data-[orientation=vertical]:not-group-last/accordion-item:border-b',
    'mg:data-[orientation=horizontal]:h-full mg:data-[orientation=horizontal]:w-11 mg:data-[orientation=horizontal]:py-4',
    'mg:data-[orientation=horizontal]:[writing-mode:sideways-lr] mg:data-[orientation=horizontal]:[text-orientation:sideways]',
    'mg:data-[orientation=horizontal]:not-group-last/accordion-item:border-r',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-stone-200 mg:text-black mg:dark:border-stone-800 mg:dark:text-white',
      },
    },
  }
);

/** Recipe of `mgAccordionContent`: opens and closes with the size measured by ng-primitives */
export const accordionContent = cva(
  [
    'mg:group/accordion-content mg:overflow-hidden mg:motion-reduce:animate-none',
    'mg:[--mg-collapse-height:var(--ngp-accordion-content-height)] mg:[--mg-collapse-width:var(--ngp-accordion-content-width)]',
    'mg:data-[orientation=vertical]:data-open:animate-collapse-open-vertical',
    'mg:data-[orientation=vertical]:data-closed:animate-collapse-close-vertical',
    'mg:data-[orientation=horizontal]:data-open:animate-collapse-open-horizontal',
    'mg:data-[orientation=horizontal]:data-closed:animate-collapse-close-horizontal',
  ],
  {
    variants: {
      variant: {
        default: '',
      },
    },
  }
);

export type AccordionVariants = VariantProps<typeof accordion>;
export type AccordionVariant = NonNullable<AccordionVariants['variant']>;
