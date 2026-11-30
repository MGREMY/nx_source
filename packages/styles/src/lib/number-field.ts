import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgNumberField` */
export const numberField = cva(
  [
    'mg:group/number-field mg:flex mg:w-full mg:flex-row mg:rounded-lg mg:bg-stone-50',
    'mg:dark:bg-stone-900 mg:*:border-t mg:*:border-b mg:*:first:rounded-l-lg mg:*:first:border-l',
    'mg:*:last:rounded-r-lg mg:*:last:border-r',
  ],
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

/** Recipe of `mgNumberFieldInput` */
export const numberFieldInput = cva(
  [
    'mg:group/number-field-input mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:w-full mg:px-4 mg:py-2 mg:bg-transparent',
    'mg:text-black mg:dark:text-white',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-stone-200 mg:dark:border-stone-800',
        primary: 'mg:border-sky-300 mg:dark:border-sky-800',
        accent: 'mg:border-emerald-300 mg:dark:border-emerald-800',
        info: 'mg:border-blue-300 mg:dark:border-blue-800',
        success: 'mg:border-green-300 mg:dark:border-green-800',
        warning: 'mg:border-yellow-300 mg:dark:border-yellow-800',
        danger: 'mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

/** Recipe of `mgNumberFieldIncrement` */
export const numberFieldIncrement = cva(
  [
    'mg:group/number-field-increment mg:-outline-offset-1 mg:outline-blue-400',
    'mg:focus-visible:outline mg:data-focus-visible:outline mg:data-focus:outline mg:cursor-pointer',
    'mg:w-10 mg:px-4 mg:py-2 mg:bg-transparent mg:text-black mg:dark:text-white',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:dark:border-stone-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        primary: [
          'mg:border-sky-300 mg:dark:border-sky-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        accent: [
          'mg:border-emerald-300 mg:dark:border-emerald-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        info: [
          'mg:border-blue-300 mg:dark:border-blue-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        success: [
          'mg:border-green-300 mg:dark:border-green-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        warning: [
          'mg:border-yellow-300 mg:dark:border-yellow-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        danger: [
          'mg:border-red-300 mg:dark:border-red-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
      },
    },
  }
);

/** Recipe of `mgNumberFieldDecrement` */
export const numberFieldDecrement = cva(
  [
    'mg:group/number-field-decrement mg:-outline-offset-1 mg:outline-blue-400',
    'mg:focus-visible:outline mg:data-focus-visible:outline mg:data-focus:outline mg:cursor-pointer',
    'mg:w-10 mg:px-4 mg:py-2 mg:bg-transparent mg:text-black mg:dark:text-white',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:dark:border-stone-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        primary: [
          'mg:border-sky-300 mg:dark:border-sky-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        accent: [
          'mg:border-emerald-300 mg:dark:border-emerald-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        info: [
          'mg:border-blue-300 mg:dark:border-blue-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        success: [
          'mg:border-green-300 mg:dark:border-green-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        warning: [
          'mg:border-yellow-300 mg:dark:border-yellow-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
        danger: [
          'mg:border-red-300 mg:dark:border-red-800 mg:data-hover:bg-gray-400/30',
          'mg:data-press:bg-gray-400/50',
        ],
      },
    },
  }
);

export type NumberFieldVariants = VariantProps<typeof numberField>;
export type NumberFieldVariant = NonNullable<NumberFieldVariants['variant']>;
