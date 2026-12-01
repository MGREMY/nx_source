import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgDatePicker` */
export const datePicker = cva(
  'mg:group/date-picker mg:inline-block mg:w-fit mg:rounded-lg mg:p-3 mg:text-sm mg:ring-1',
  {
    variants: {
      variant: {
        default:
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        primary: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        ],
        accent: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        ],
        info: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        ],
        success: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        ],
        warning: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        ],
        danger: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
        ],
      },
    },
  }
);

/** Recipe of `mgDateRangePicker` */
export const dateRangePicker = cva(
  'mg:group/date-range-picker mg:inline-block mg:w-fit mg:rounded-lg mg:p-3 mg:text-sm mg:ring-1',
  {
    variants: {
      variant: {
        default:
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
      },
    },
  }
);

/** Recipe of `mgDatePickerHeader` */
export const datePickerHeader = cva(
  'mg:group/date-picker-header mg:mb-2 mg:flex mg:h-7 mg:items-center mg:justify-between mg:gap-2',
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
export const datePickerLabel = cva('mg:group/date-picker-label mg:text-sm mg:font-medium', {
  variants: {
    variant: {
      default: '',
      primary: ['mg:text-sky-700 mg:dark:text-sky-300'],
      accent: ['mg:text-emerald-700 mg:dark:text-emerald-300'],
      info: ['mg:text-blue-700 mg:dark:text-blue-300'],
      success: ['mg:text-green-700 mg:dark:text-green-300'],
      warning: ['mg:text-yellow-700 mg:dark:text-yellow-300'],
      danger: ['mg:text-red-700 mg:dark:text-red-300'],
    },
  },
});

/** Recipe of `mgDatePickerPreviousMonth` */
export const datePickerPreviousMonth = cva(
  [
    'mg:group/date-picker-previous-month mg:inline-flex mg:size-7 mg:items-center mg:justify-center mg:rounded-md mg:transition-colors',
    'mg:outline-none mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-disabled:pointer-events-none',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:data-hover:bg-neutral-100 mg:data-press:bg-neutral-200 mg:dark:data-hover:bg-neutral-800',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgDatePickerNextMonth` */
export const datePickerNextMonth = cva(
  [
    'mg:group/date-picker-next-month mg:inline-flex mg:size-7 mg:items-center mg:justify-center mg:rounded-md mg:transition-colors',
    'mg:outline-none mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-disabled:pointer-events-none',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:data-hover:bg-neutral-100 mg:data-press:bg-neutral-200 mg:dark:data-hover:bg-neutral-800',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgDatePickerGrid` */
export const datePickerGrid = cva(
  'mg:group/date-picker-grid mg:w-full mg:table-auto mg:border-collapse mg:[&_th]:pb-1 mg:[&_th]:text-[0.8rem] mg:[&_th]:font-normal mg:[&_th]:text-neutral-500',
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
export const datePickerCell = cva('mg:group/date-picker-cell mg:p-0 mg:text-center', {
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
    'mg:group/date-picker-date-button mg:flex mg:size-8 mg:items-center mg:justify-center mg:rounded-md mg:text-sm',
    'mg:transition-colors mg:outline-none mg:focus-visible:ring-3 mg:data-focus-visible:ring-3',
    'mg:data-outside-month:text-neutral-400 mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
    'mg:data-range-start:rounded-r-none mg:data-range-end:rounded-l-none mg:data-range-between:rounded-none',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:not-data-selected:data-hover:bg-neutral-100 mg:not-data-selected:data-today:bg-neutral-100 mg:not-data-selected:data-today:font-medium',
          'mg:dark:not-data-selected:data-hover:bg-neutral-800 mg:dark:not-data-selected:data-today:bg-neutral-800',
          'mg:data-selected:bg-neutral-900 mg:data-selected:text-neutral-50',
          'mg:dark:data-selected:bg-neutral-100 mg:dark:data-selected:text-neutral-900',
          'mg:data-range-between:bg-neutral-100 mg:data-range-between:text-neutral-900',
          'mg:dark:data-range-between:bg-neutral-800 mg:dark:data-range-between:text-neutral-100',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:not-data-selected:data-hover:bg-sky-500/10 mg:not-data-selected:data-today:font-medium mg:not-data-selected:data-today:text-sky-700 mg:dark:not-data-selected:data-hover:bg-sky-500/20',
          'mg:dark:not-data-selected:data-today:text-sky-300 mg:data-selected:bg-sky-500 mg:data-selected:text-white',
          'mg:data-range-between:bg-sky-500/10 mg:data-range-between:text-sky-700 mg:dark:data-range-between:bg-sky-500/20',
          'mg:dark:data-range-between:text-sky-300 mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:not-data-selected:data-hover:bg-emerald-500/10 mg:not-data-selected:data-today:font-medium mg:not-data-selected:data-today:text-emerald-700 mg:dark:not-data-selected:data-hover:bg-emerald-500/20',
          'mg:dark:not-data-selected:data-today:text-emerald-300 mg:data-selected:bg-emerald-500 mg:data-selected:text-white',
          'mg:data-range-between:bg-emerald-500/10 mg:data-range-between:text-emerald-700 mg:dark:data-range-between:bg-emerald-500/20',
          'mg:dark:data-range-between:text-emerald-300 mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:not-data-selected:data-hover:bg-blue-500/10 mg:not-data-selected:data-today:font-medium mg:not-data-selected:data-today:text-blue-700 mg:dark:not-data-selected:data-hover:bg-blue-500/20',
          'mg:dark:not-data-selected:data-today:text-blue-300 mg:data-selected:bg-blue-500 mg:data-selected:text-white',
          'mg:data-range-between:bg-blue-500/10 mg:data-range-between:text-blue-700 mg:dark:data-range-between:bg-blue-500/20',
          'mg:dark:data-range-between:text-blue-300 mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:not-data-selected:data-hover:bg-green-500/10 mg:not-data-selected:data-today:font-medium mg:not-data-selected:data-today:text-green-700 mg:dark:not-data-selected:data-hover:bg-green-500/20',
          'mg:dark:not-data-selected:data-today:text-green-300 mg:data-selected:bg-green-500 mg:data-selected:text-white',
          'mg:data-range-between:bg-green-500/10 mg:data-range-between:text-green-700 mg:dark:data-range-between:bg-green-500/20',
          'mg:dark:data-range-between:text-green-300 mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:not-data-selected:data-hover:bg-yellow-500/10 mg:not-data-selected:data-today:font-medium mg:not-data-selected:data-today:text-yellow-700 mg:dark:not-data-selected:data-hover:bg-yellow-500/20',
          'mg:dark:not-data-selected:data-today:text-yellow-300 mg:data-selected:bg-yellow-500 mg:data-selected:text-white',
          'mg:data-range-between:bg-yellow-500/10 mg:data-range-between:text-yellow-700 mg:dark:data-range-between:bg-yellow-500/20',
          'mg:dark:data-range-between:text-yellow-300 mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:not-data-selected:data-hover:bg-red-500/10 mg:not-data-selected:data-today:font-medium mg:not-data-selected:data-today:text-red-700 mg:dark:not-data-selected:data-hover:bg-red-500/20',
          'mg:dark:not-data-selected:data-today:text-red-300 mg:data-selected:bg-red-500 mg:data-selected:text-white',
          'mg:data-range-between:bg-red-500/10 mg:data-range-between:text-red-700 mg:dark:data-range-between:bg-red-500/20',
          'mg:dark:data-range-between:text-red-300 mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

export type DatePickerVariants = VariantProps<typeof datePicker>;
export type DatePickerVariant = NonNullable<DatePickerVariants['variant']>;
export type DateRangePickerVariants = VariantProps<typeof dateRangePicker>;
export type DateRangePickerVariant = NonNullable<DateRangePickerVariants['variant']>;
