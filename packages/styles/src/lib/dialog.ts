import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgDialogOverlay` */
export const dialogOverlay = cva(
  [
    'mg:group/dialog-overlay mg:fixed mg:inset-0 mg:z-9999 mg:flex mg:bg-black/10 mg:backdrop-blur-xs',
  ],
  {
    variants: {
      mode: {
        modal: 'mg:animate-show mg:items-center mg:justify-center mg:data-exit:animate-hide',
        drawer: 'mg:animate-show mg:data-exit:animate-hide',
      },
      variant: {
        default: '',
      },
      position: {
        start: '',
        end: '',
      },
    },
    compoundVariants: [
      { mode: 'drawer', position: 'start', class: 'mg:justify-start' },
      { mode: 'drawer', position: 'end', class: 'mg:justify-end' },
    ],
  }
);

/** Recipe of `mgDialog` */
export const dialog = cva(
  'mg:group/dialog mg:flex mg:flex-col mg:gap-4 mg:p-4 mg:text-sm mg:shadow-lg mg:ring-1',
  {
    variants: {
      variant: {
        default:
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
      },
      mode: {
        modal: [
          'mg:max-h-[calc(100%-2rem)] mg:w-full mg:max-w-[calc(100%-2rem)] mg:rounded-xl mg:sm:max-w-sm',
          'mg:data-enter:animate-show mg:data-enter:[--mg-show-scale:0.95] mg:data-exit:animate-hide',
          'mg:data-exit:[--mg-show-scale:0.95]',
        ],
        drawer:
          'mg:h-full mg:w-3/4 mg:data-enter:animate-show mg:data-exit:animate-hide mg:sm:max-w-sm',
      },
      position: {
        start: '',
        end: '',
      },
    },
    // A drawer slides in from its side
    compoundVariants: [
      {
        mode: 'drawer',
        position: 'start',
        class: 'mg:data-enter:[--mg-show-x:--spacing(-4)] mg:data-exit:[--mg-show-x:--spacing(-4)]',
      },
      {
        mode: 'drawer',
        position: 'end',
        class: 'mg:data-enter:[--mg-show-x:--spacing(4)] mg:data-exit:[--mg-show-x:--spacing(4)]',
      },
    ],
  }
);

/** Recipe of `mgDialogTitle` */
export const dialogTitle = cva(
  'mg:group/dialog-title mg:m-0 mg:text-base mg:leading-none mg:font-medium',
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-900 mg:dark:text-neutral-100',
      },
      mode: {
        modal: '',
        drawer: '',
      },
      position: {
        start: '',
        end: '',
      },
    },
  }
);

/** Recipe of `mgDialogDescription` */
export const dialogDescription = cva('mg:group/dialog-description mg:m-0 mg:text-sm', {
  variants: {
    variant: {
      default: 'mg:text-neutral-500 mg:dark:text-neutral-400',
    },
    mode: {
      modal: '',
      drawer: '',
    },
    position: {
      start: '',
      end: '',
    },
  },
});

export type DialogOverlayVariants = VariantProps<typeof dialogOverlay>;
export type DialogOverlayMode = NonNullable<DialogOverlayVariants['mode']>;
export type DialogOverlayVariant = NonNullable<DialogOverlayVariants['variant']>;
export type DialogOverlayPosition = NonNullable<DialogOverlayVariants['position']>;
