import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgDialogOverlay` */
export const dialogOverlay = cva(
  ['mg:group/dialog-overlay mg:flex mg:fixed mg:z-9999 mg:backdrop-blur-sm mg:inset-0'],
  {
    variants: {
      mode: {
        modal: 'mg:animate-show mg:data-exit:animate-hide mg:items-center mg:justify-center',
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
export const dialog = cva('mg:group/dialog mg:p-6 mg:shadow-md', {
  variants: {
    variant: {
      default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
    },
    mode: {
      modal: [
        'mg:max-h-8/12 mg:max-w-8/12 mg:rounded-md mg:data-enter:animate-show mg:data-exit:animate-hide',
      ],
      drawer: [
        'mg:h-full mg:max-w-8/12 mg:data-enter:animate-show mg:data-enter:[--mg-show-x:--spacing(-2)]',
        'mg:data-enter:[--mg-show-scale:0.9] mg:data-exit:animate-hide',
        'mg:data-exit:[--mg-show-x:--spacing(-2)] mg:data-exit:[--mg-show-scale:0.9]',
      ],
    },
    position: {
      start: '',
      end: '',
    },
  },
});

/** Recipe of `mgDialogTitle` */
export const dialogTitle = cva('mg:group/dialog-title mg:my-1 mg:text-base', {
  variants: {
    variant: {
      default: 'mg:text-black mg:dark:text-white',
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

/** Recipe of `mgDialogDescription` */
export const dialogDescription = cva('mg:group/dialog-description mg:m-0 mg:text-base', {
  variants: {
    variant: {
      default: 'mg:text-gray-400',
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
