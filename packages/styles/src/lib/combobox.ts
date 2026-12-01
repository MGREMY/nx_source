import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgCombobox` */
export const combobox = cva(
  [
    'mg:group/combobox mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:inline-flex mg:w-full mg:items-center',
    'mg:justify-between mg:px-2 mg:py-2 mg:rounded-lg mg:border',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
        primary: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
        info: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
        danger: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
          'mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
      },
    },
  }
);

/** Recipe of `mgComboboxInput` */
export const comboboxInput = cva(
  [
    'mg:group/combobox-input mg:h-full mg:w-full mg:border-none mg:outline-none mg:bg-transparent',
    'mg:[&:only-child]:pr-2',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-black mg:dark:text-white',
        primary: 'mg:text-sky-800 mg:dark:text-sky-200',
        accent: 'mg:text-emerald-800 mg:dark:text-emerald-200',
        info: 'mg:text-blue-800 mg:dark:text-blue-200',
        success: 'mg:text-green-800 mg:dark:text-green-200',
        warning: 'mg:text-yellow-800 mg:dark:text-yellow-200',
        danger: 'mg:text-red-800 mg:dark:text-red-200',
      },
    },
  }
);

/** Recipe of `mgComboboxButton` */
export const comboboxButton = cva(
  [
    'mg:group/combobox-button mg:inline-flex mg:items-center mg:justify-between mg:h-full',
    'mg:bg-transparent mg:border-none mg:outline-none mg:[&:only-child]:w-full mg:[&:only-child]:pl-2',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-black mg:dark:text-white',
        primary: 'mg:text-sky-800 mg:dark:text-sky-200',
        accent: 'mg:text-emerald-800 mg:dark:text-emerald-200',
        info: 'mg:text-blue-800 mg:dark:text-blue-200',
        success: 'mg:text-green-800 mg:dark:text-green-200',
        warning: 'mg:text-yellow-800 mg:dark:text-yellow-200',
        danger: 'mg:text-red-800 mg:dark:text-red-200',
      },
    },
  }
);

/** Recipe of `mgComboboxDropdown` */
export const comboboxDropdown = cva(
  [
    'mg:group/combobox-dropdown mg:absolute mg:overflow-y-auto mg:z-1001 mg:box-border mg:p-1 mg:mt-1',
    'mg:w-(--ngp-combobox-width) mg:min-w-fit mg:max-h-60 mg:rounded-lg mg:border mg:shadow-lg',
    'mg:data-enter:animate-show mg:data-enter:[--mg-show-y:--spacing(-2)]',
    'mg:data-enter:[--mg-show-scale:0.9] mg:data-exit:animate-hide',
    'mg:data-exit:[--mg-show-y:--spacing(-2)] mg:data-exit:[--mg-show-scale:0.9]',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        primary: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        info: ['mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800'],
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        danger: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
      },
    },
  }
);

/** Recipe of `mgComboboxOption` */
export const comboboxOption = cva(
  [
    'mg:group/combobox-option mg:flex mg:items-center mg:gap-2 mg:w-full mg:h-9 mg:px-3 mg:py-1.5',
    'mg:box-border mg:rounded-lg mg:text-sm',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-black mg:dark:text-white mg:data-hover:bg-gray-400/50 mg:data-active:bg-gray-400/50',
          'mg:data-disabled:opacity-50',
        ],
        primary: [
          'mg:text-sky-800 mg:dark:text-sky-200 mg:data-hover:bg-sky-300/50',
          'mg:dark:data-hover:bg-sky-800/50 mg:data-active:bg-sky-300/50 mg:dark:data-active:bg-sky-800/50',
          'mg:data-disabled:opacity-50',
        ],
        accent: [
          'mg:text-emerald-800 mg:dark:text-emerald-200 mg:data-hover:bg-emerald-300/50',
          'mg:dark:data-hover:bg-emerald-800/50 mg:data-active:bg-emerald-300/50',
          'mg:dark:data-active:bg-emerald-800/50 mg:data-disabled:opacity-50',
        ],
        info: [
          'mg:text-blue-800 mg:dark:text-blue-200 mg:data-hover:bg-blue-300/50',
          'mg:dark:data-hover:bg-blue-800/50 mg:data-active:bg-blue-300/50',
          'mg:dark:data-active:bg-blue-800/50 mg:data-disabled:opacity-50',
        ],
        success: [
          'mg:text-green-800 mg:dark:text-green-200 mg:data-hover:bg-green-300/50',
          'mg:dark:data-hover:bg-green-800/50 mg:data-active:bg-green-300/50',
          'mg:dark:data-active:bg-green-800/50 mg:data-disabled:opacity-50',
        ],
        warning: [
          'mg:text-yellow-800 mg:dark:text-yellow-200 mg:data-hover:bg-yellow-300/50',
          'mg:dark:data-hover:bg-yellow-800/50 mg:data-active:bg-yellow-300/50',
          'mg:dark:data-active:bg-yellow-800/50 mg:data-disabled:opacity-50',
        ],
        danger: [
          'mg:text-red-800 mg:dark:text-red-200 mg:data-hover:bg-red-300/50',
          'mg:dark:data-hover:bg-red-800/50 mg:data-active:bg-red-300/50 mg:dark:data-active:bg-red-800/50',
          'mg:data-disabled:opacity-50',
        ],
      },
    },
  }
);

export type ComboboxVariants = VariantProps<typeof combobox>;
export type ComboboxVariant = NonNullable<ComboboxVariants['variant']>;
