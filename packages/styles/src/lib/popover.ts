import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgPopover` */
export const popover = cva(
  [
    'mg:group/popover mg:absolute mg:w-72 mg:max-w-[calc(100vw-2rem)] mg:rounded-lg mg:p-2.5 mg:text-sm mg:shadow-md mg:ring-1',
    'mg:bg-white mg:text-neutral-900 mg:dark:bg-neutral-900 mg:dark:text-neutral-100',
    'mg:origin-(--ngp-popover-transform-origin) mg:data-enter:animate-show',
    'mg:data-enter:[--mg-show-scale:0.95] mg:data-enter:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:[--mg-show-scale:0.95]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:ring-black/10 mg:dark:ring-white/10',
        primary: ['mg:ring-sky-500/30'],
        accent: ['mg:ring-emerald-500/30'],
        info: ['mg:ring-blue-500/30'],
        success: ['mg:ring-green-500/30'],
        warning: ['mg:ring-yellow-500/30'],
        danger: ['mg:ring-red-500/30'],
      },
    },
  }
);

/** Recipe of `mgPopoverArrow` */
export const popoverArrow = cva(
  [
    'mg:group/popover-arrow mg:pointer-events-none mg:absolute mg:h-2 mg:w-2 mg:rotate-45',
    'mg:rounded-[2px] mg:bg-white mg:data-[placement=top]:top-[calc(100%-5px)] mg:dark:bg-neutral-900',
    'mg:data-[placement=bottom]:bottom-[calc(100%-5px)]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:shadow-[1px_1px_0_0] mg:shadow-black/10 mg:dark:shadow-white/10',
        primary: ['mg:shadow-[1px_1px_0_0] mg:shadow-sky-500/30'],
        accent: ['mg:shadow-[1px_1px_0_0] mg:shadow-emerald-500/30'],
        info: ['mg:shadow-[1px_1px_0_0] mg:shadow-blue-500/30'],
        success: ['mg:shadow-[1px_1px_0_0] mg:shadow-green-500/30'],
        warning: ['mg:shadow-[1px_1px_0_0] mg:shadow-yellow-500/30'],
        danger: ['mg:shadow-[1px_1px_0_0] mg:shadow-red-500/30'],
      },
    },
  }
);

export type PopoverVariants = VariantProps<typeof popover>;
export type PopoverVariant = NonNullable<PopoverVariants['variant']>;
