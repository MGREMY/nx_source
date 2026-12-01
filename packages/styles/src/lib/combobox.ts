import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgCombobox` */
export const combobox = cva(
  [
    'mg:group/combobox mg:inline-flex mg:h-8 mg:w-full mg:items-center mg:justify-between mg:gap-1.5 mg:rounded-lg',
    'mg:border mg:bg-transparent mg:px-2.5 mg:text-sm mg:transition-colors mg:focus-within:ring-3',
    'mg:border-neutral-200 mg:dark:border-white/15 mg:dark:bg-white/5',
    'mg:not-data-pristine:data-invalid:border-red-500 mg:not-data-pristine:data-invalid:ring-red-500/20',
  ],
  {
    variants: {
      variant: {
        default: ['mg:focus-within:border-neutral-400 mg:focus-within:ring-neutral-400/50'],
        primary: ['mg:focus-within:border-sky-500/40 mg:focus-within:ring-sky-500/20'],
        accent: ['mg:focus-within:border-emerald-500/40 mg:focus-within:ring-emerald-500/20'],
        info: ['mg:focus-within:border-blue-500/40 mg:focus-within:ring-blue-500/20'],
        success: ['mg:focus-within:border-green-500/40 mg:focus-within:ring-green-500/20'],
        warning: ['mg:focus-within:border-yellow-500/40 mg:focus-within:ring-yellow-500/20'],
        danger: ['mg:focus-within:border-red-500/40 mg:focus-within:ring-red-500/20'],
      },
    },
  }
);

/** Recipe of `mgComboboxInput` */
export const comboboxInput = cva(
  [
    'mg:group/combobox-input mg:h-full mg:w-full mg:min-w-0 mg:border-none mg:bg-transparent mg:outline-none',
    'mg:placeholder:text-neutral-500',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-900 mg:dark:text-neutral-100',
        primary: ['mg:text-sky-700 mg:dark:text-sky-300'],
        accent: ['mg:text-emerald-700 mg:dark:text-emerald-300'],
        info: ['mg:text-blue-700 mg:dark:text-blue-300'],
        success: ['mg:text-green-700 mg:dark:text-green-300'],
        warning: ['mg:text-yellow-700 mg:dark:text-yellow-300'],
        danger: ['mg:text-red-700 mg:dark:text-red-300'],
      },
    },
  }
);

/** Recipe of `mgComboboxButton` */
export const comboboxButton = cva(
  [
    'mg:group/combobox-button mg:inline-flex mg:h-full mg:items-center mg:justify-between mg:gap-1.5 mg:border-none',
    'mg:bg-transparent mg:outline-none mg:[&:only-child]:w-full mg:[&_ng-icon]:[--ng-icon__color:var(--mg-color-neutral-500)]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-900 mg:dark:text-neutral-100',
        primary: ['mg:text-sky-700 mg:dark:text-sky-300'],
        accent: ['mg:text-emerald-700 mg:dark:text-emerald-300'],
        info: ['mg:text-blue-700 mg:dark:text-blue-300'],
        success: ['mg:text-green-700 mg:dark:text-green-300'],
        warning: ['mg:text-yellow-700 mg:dark:text-yellow-300'],
        danger: ['mg:text-red-700 mg:dark:text-red-300'],
      },
    },
  }
);

/** Recipe of `mgComboboxDropdown` */
export const comboboxDropdown = cva(
  [
    'mg:group/combobox-dropdown mg:absolute mg:z-1001 mg:mt-1 mg:box-border mg:max-h-60 mg:w-(--ngp-combobox-width)',
    'mg:min-w-fit mg:overflow-y-auto mg:rounded-lg mg:p-1 mg:text-sm mg:shadow-md mg:ring-1',
    'mg:bg-white mg:text-neutral-900 mg:dark:bg-neutral-900 mg:dark:text-neutral-100',
    'mg:data-enter:animate-show mg:data-enter:[--mg-show-y:--spacing(-2)] mg:data-enter:[--mg-show-scale:0.95]',
    'mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)] mg:data-exit:[--mg-show-scale:0.95]',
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

/** Recipe of `mgComboboxOption` */
export const comboboxOption = cva(
  [
    'mg:group/combobox-option mg:flex mg:w-full mg:cursor-default mg:items-center mg:gap-1.5 mg:rounded-md mg:px-1.5',
    'mg:py-1 mg:text-sm mg:outline-none mg:select-none mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:data-hover:bg-neutral-100 mg:data-active:bg-neutral-100 mg:data-selected:font-medium',
          'mg:dark:data-hover:bg-neutral-800 mg:dark:data-active:bg-neutral-800',
        ],
        primary: [
          'mg:data-hover:bg-sky-500/10 mg:data-active:bg-sky-500/10 mg:data-selected:font-medium',
          'mg:data-selected:text-sky-700 mg:dark:data-hover:bg-sky-500/20 mg:dark:data-active:bg-sky-500/20',
          'mg:dark:data-selected:text-sky-300',
        ],
        accent: [
          'mg:data-hover:bg-emerald-500/10 mg:data-active:bg-emerald-500/10 mg:data-selected:font-medium',
          'mg:data-selected:text-emerald-700 mg:dark:data-hover:bg-emerald-500/20 mg:dark:data-active:bg-emerald-500/20',
          'mg:dark:data-selected:text-emerald-300',
        ],
        info: [
          'mg:data-hover:bg-blue-500/10 mg:data-active:bg-blue-500/10 mg:data-selected:font-medium',
          'mg:data-selected:text-blue-700 mg:dark:data-hover:bg-blue-500/20 mg:dark:data-active:bg-blue-500/20',
          'mg:dark:data-selected:text-blue-300',
        ],
        success: [
          'mg:data-hover:bg-green-500/10 mg:data-active:bg-green-500/10 mg:data-selected:font-medium',
          'mg:data-selected:text-green-700 mg:dark:data-hover:bg-green-500/20 mg:dark:data-active:bg-green-500/20',
          'mg:dark:data-selected:text-green-300',
        ],
        warning: [
          'mg:data-hover:bg-yellow-500/10 mg:data-active:bg-yellow-500/10 mg:data-selected:font-medium',
          'mg:data-selected:text-yellow-700 mg:dark:data-hover:bg-yellow-500/20 mg:dark:data-active:bg-yellow-500/20',
          'mg:dark:data-selected:text-yellow-300',
        ],
        danger: [
          'mg:data-hover:bg-red-500/10 mg:data-active:bg-red-500/10 mg:data-selected:font-medium',
          'mg:data-selected:text-red-700 mg:dark:data-hover:bg-red-500/20 mg:dark:data-active:bg-red-500/20',
          'mg:dark:data-selected:text-red-300',
        ],
      },
    },
  }
);

export type ComboboxVariants = VariantProps<typeof combobox>;
export type ComboboxVariant = NonNullable<ComboboxVariants['variant']>;
