import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgNumberField` */
export const numberField = cva(
  [
    'mg:group/number-field mg:flex mg:h-8 mg:w-full mg:items-stretch mg:overflow-hidden mg:rounded-lg mg:border',
    'mg:border-neutral-200 mg:text-sm mg:transition-colors mg:focus-within:ring-3 mg:dark:border-white/15',
    'mg:bg-white mg:dark:bg-neutral-900',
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

/** Recipe of `mgNumberFieldInput` */
export const numberFieldInput = cva(
  [
    'mg:group/number-field-input mg:w-full mg:min-w-0 mg:flex-1 mg:bg-transparent mg:px-2.5 mg:text-center mg:outline-none',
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

/** Recipe of `mgNumberFieldIncrement` */
export const numberFieldIncrement = cva(
  [
    'mg:group/number-field-increment mg:flex mg:w-8 mg:shrink-0 mg:cursor-pointer mg:items-center mg:justify-center mg:transition-colors',
    'mg:outline-none mg:select-none mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-500 mg:data-hover:bg-neutral-100 mg:data-hover:text-neutral-900 mg:data-press:bg-neutral-200',
          'mg:dark:text-neutral-400 mg:dark:data-hover:bg-neutral-800 mg:dark:data-hover:text-neutral-100',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:data-press:bg-sky-500/20',
          'mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:data-press:bg-emerald-500/20',
          'mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:data-press:bg-blue-500/20',
          'mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:data-press:bg-green-500/20',
          'mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:data-press:bg-yellow-500/20',
          'mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:data-press:bg-red-500/20',
          'mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgNumberFieldDecrement` */
export const numberFieldDecrement = cva(
  [
    'mg:group/number-field-decrement mg:flex mg:w-8 mg:shrink-0 mg:cursor-pointer mg:items-center mg:justify-center mg:transition-colors',
    'mg:outline-none mg:select-none mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-500 mg:data-hover:bg-neutral-100 mg:data-hover:text-neutral-900 mg:data-press:bg-neutral-200',
          'mg:dark:text-neutral-400 mg:dark:data-hover:bg-neutral-800 mg:dark:data-hover:text-neutral-100',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:data-press:bg-sky-500/20',
          'mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:data-press:bg-emerald-500/20',
          'mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:data-press:bg-blue-500/20',
          'mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:data-press:bg-green-500/20',
          'mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:data-press:bg-yellow-500/20',
          'mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:data-press:bg-red-500/20',
          'mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
        ],
      },
    },
  }
);

export type NumberFieldVariants = VariantProps<typeof numberField>;
export type NumberFieldVariant = NonNullable<NumberFieldVariants['variant']>;
