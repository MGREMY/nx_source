import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgButton` (states: `data-hover`, `data-press`, `data-focus-visible`, `data-disabled` from ng-primitives) */
export const button = cva(
  [
    'mg:group/button mg:inline-flex mg:items-center mg:justify-center mg:rounded-md mg:select-none',
    'mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline mg:data-focus-visible:outline',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:text-black mg:dark:bg-stone-900 mg:dark:text-white',
          'mg:data-hover:bg-stone-100 mg:dark:data-hover:bg-stone-800',
          'mg:data-press:bg-stone-200 mg:dark:data-press:bg-stone-700',
        ],
        ghost: [
          'mg:data-hover:bg-stone-100 mg:dark:data-hover:bg-stone-800',
          'mg:data-press:bg-stone-200 mg:dark:data-press:bg-stone-700',
        ],
        primary: [
          'mg:bg-sky-300 mg:text-sky-800 mg:data-hover:bg-sky-200 mg:data-press:bg-sky-400',
          'mg:dark:bg-sky-800 mg:dark:text-sky-200 mg:dark:data-hover:bg-sky-700 mg:dark:data-press:bg-sky-900',
        ],
        accent: [
          'mg:bg-emerald-300 mg:text-emerald-800 mg:data-hover:bg-emerald-200 mg:data-press:bg-emerald-400',
          'mg:dark:bg-emerald-800 mg:dark:text-emerald-200 mg:dark:data-hover:bg-emerald-700 mg:dark:data-press:bg-emerald-900',
        ],
        info: [
          'mg:bg-blue-300 mg:text-blue-800 mg:data-hover:bg-blue-200 mg:data-press:bg-blue-400',
          'mg:dark:bg-blue-800 mg:dark:text-blue-200 mg:dark:data-hover:bg-blue-700 mg:dark:data-press:bg-blue-900',
        ],
        success: [
          'mg:bg-green-300 mg:text-green-800 mg:data-hover:bg-green-200 mg:data-press:bg-green-400',
          'mg:dark:bg-green-800 mg:dark:text-green-200 mg:dark:data-hover:bg-green-700 mg:dark:data-press:bg-green-900',
        ],
        warning: [
          'mg:bg-yellow-300 mg:text-yellow-800 mg:data-hover:bg-yellow-200 mg:data-press:bg-yellow-400',
          'mg:dark:bg-yellow-800 mg:dark:text-yellow-200 mg:dark:data-hover:bg-yellow-700 mg:dark:data-press:bg-yellow-900',
        ],
        danger: [
          'mg:bg-red-300 mg:text-red-800 mg:data-hover:bg-red-200 mg:data-press:bg-red-400',
          'mg:dark:bg-red-800 mg:dark:text-red-200 mg:dark:data-hover:bg-red-700 mg:dark:data-press:bg-red-900',
        ],
      },
      size: {
        xs: 'mg:px-2 mg:py-0.5 mg:text-xs',
        sm: 'mg:px-2.5 mg:py-1 mg:text-sm',
        md: 'mg:px-3 mg:py-1.5 mg:text-base',
        lg: 'mg:px-4 mg:py-2 mg:text-lg mg:font-semibold',
        xl: 'mg:px-5 mg:py-3 mg:text-xl mg:font-semibold',
      },
    },
  }
);

export type ButtonVariants = VariantProps<typeof button>;
export type ButtonVariant = NonNullable<ButtonVariants['variant']>;
export type ButtonSize = NonNullable<ButtonVariants['size']>;
