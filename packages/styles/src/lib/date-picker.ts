import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgDatePicker` */
export const datePicker = cva(
  ['mg:group/date-picker mg:inline-block mg:w-full mg:rounded-lg mg:shadow-sm mg:p-3'],
  {
    variants: {
      variant: {
        default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        primary: '',
        accent: '',
        info: '',
        success: '',
        warning: '',
        danger: '',
      },
    },
  }
);

/** Recipe of `mgDateRangePicker` */
export const dateRangePicker = cva(
  ['mg:group/date-range-picker mg:inline-block mg:w-full mg:rounded-lg mg:shadow-sm mg:p-3'],
  {
    variants: {
      variant: {
        default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
      },
    },
  }
);

/** Recipe of `mgDatePickerHeader` */
export const datePickerHeader = cva(
  ['mg:group/date-picker-header mg:flex mg:items-center mg:justify-between mg:mb-4 mg:h-9'],
  {
    variants: {
      variant: {
        default: '',
        primary: '',
        accent: '',
        info: '',
        success: '',
        warning: '',
        danger: '',
      },
    },
  }
);

/** Recipe of `mgDatePickerLabel` */
export const datePickerLabel = cva('mg:group/date-picker-label mg:font-semibold', {
  variants: {
    variant: {
      default: 'mg:text-black mg:dark:text-white',
      primary: '',
      accent: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
  },
});

/** Recipe of `mgDatePickerPreviousMonth` */
export const datePickerPreviousMonth = cva(
  [
    'mg:group/date-picker-previous-month mg:-outline-offset-1 mg:outline-blue-400',
    'mg:focus-visible:outline mg:data-focus-visible:outline mg:data-focus:outline mg:bg-stone-50',
    'mg:dark:bg-stone-900 mg:flex mg:size-8 mg:items-center mg:justify-center mg:rounded-md mg:border',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:dark:border-stone-800 mg:data-hover:bg-gray-400/25',
          'mg:data-press:bg-gray-400/50 mg:data-disabled:opacity-50',
        ],
        primary: '',
        accent: '',
        info: '',
        success: '',
        warning: '',
        danger: '',
      },
    },
  }
);

/** Recipe of `mgDatePickerNextMonth` */
export const datePickerNextMonth = cva(
  [
    'mg:group/date-picker-next-month mg:-outline-offset-1 mg:outline-blue-400',
    'mg:focus-visible:outline mg:data-focus-visible:outline mg:data-focus:outline mg:bg-stone-50',
    'mg:dark:bg-stone-900 mg:flex mg:size-8 mg:items-center mg:justify-center mg:rounded-md mg:border',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:dark:border-stone-800 mg:data-hover:bg-gray-400/25',
          'mg:data-press:bg-gray-400/50 mg:data-disabled:opacity-50',
        ],
        primary: '',
        accent: '',
        info: '',
        success: '',
        warning: '',
        danger: '',
      },
    },
  }
);

/** Recipe of `mgDatePickerGrid` */
export const datePickerGrid = cva(
  'mg:group/date-picker-grid mg:motion-safe:transition mg:w-full mg:table-auto',
  {
    variants: {
      variant: {
        default: '',
        primary: '',
        accent: '',
        info: '',
        success: '',
        warning: '',
        danger: '',
      },
    },
  }
);

/** Recipe of `mgDatePickerCell` */
export const datePickerCell = cva('mg:group/date-picker-cell', {
  variants: {
    variant: {
      default: '',
      primary: '',
      accent: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
  },
});

/** Recipe of `mgDatePickerDateButton` */
export const datePickerDateButton = cva(
  [
    'mg:group/date-picker-date-button mg:-outline-offset-1 mg:outline-blue-400',
    'mg:focus-visible:outline mg:data-focus-visible:outline mg:data-focus:outline mg:flex',
    'mg:size-full mg:items-center mg:justify-center mg:rounded-md',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-black/75 mg:dark:text-white/75 mg:data-today:text-black mg:dark:data-today:text-white',
          'mg:data-hover:text-black mg:dark:data-hover:text-white mg:data-hover:bg-gray-400/50',
          'mg:data-press:text-black mg:dark:data-press:text-white mg:data-press:bg-gray-400/75',
          'mg:data-selected:text-black mg:dark:data-selected:text-white mg:data-selected:bg-gray-400',
          'mg:data-disabled:text-gray-400 mg:data-outside-month:text-gray-400',
          'mg:data-range-end:rounded-l-none mg:data-range-end:rounded-r-md mg:data-range-start:rounded-l-md',
          'mg:data-range-start:rounded-r-none mg:data-range-between:rounded-none',
          'mg:data-range-between:bg-gray-400/25',
        ],
        primary: '',
        accent: '',
        info: '',
        success: '',
        warning: '',
        danger: '',
      },
    },
  }
);

export type DatePickerVariants = VariantProps<typeof datePicker>;
export type DatePickerVariant = NonNullable<DatePickerVariants['variant']>;
export type DateRangePickerVariants = VariantProps<typeof dateRangePicker>;
export type DateRangePickerVariant = NonNullable<DateRangePickerVariants['variant']>;
