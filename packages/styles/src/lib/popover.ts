import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgPopover` */
export const popover = cva(
  [
    'mg:group/popover mg:absolute mg:max-w-64 mg:px-3 mg:py-3 mg:rounded-lg mg:border mg:text-xs',
    'mg:origin-(--ngp-popover-transform-origin) mg:data-enter:animate-show',
    'mg:data-enter:[--mg-show-y:--spacing(-2)] mg:data-enter:[--mg-show-scale:0.9]',
    'mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:[--mg-show-scale:0.9]',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        primary: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-sky-300 mg:dark:border-sky-800',
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-emerald-300 mg:dark:border-emerald-800',
        ],
        info: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-blue-300 mg:dark:border-blue-800',
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-green-300 mg:dark:border-green-800',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-yellow-300 mg:dark:border-yellow-800',
        ],
        danger: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

/** Recipe of `mgPopoverArrow` */
export const popoverArrow = cva(
  [
    'mg:group/popover-arrow mg:absolute mg:rotate-45 mg:pointer-events-none mg:h-2 mg:w-2',
    'mg:rounded-xs mg:border mg:data-[placement=top]:top-[calc(100%-5px)]',
    'mg:data-[placement=bottom]:bottom-[calc(100%-5px)]',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        primary: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-sky-300 mg:dark:border-sky-800',
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-emerald-300 mg:dark:border-emerald-800',
        ],
        info: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-blue-300 mg:dark:border-blue-800',
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-green-300 mg:dark:border-green-800',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-yellow-300 mg:dark:border-yellow-800',
        ],
        danger: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

export type PopoverVariants = VariantProps<typeof popover>;
export type PopoverVariant = NonNullable<PopoverVariants['variant']>;
