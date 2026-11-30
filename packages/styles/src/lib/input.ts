import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgInput` (states: `data-focus`, `data-focus-visible`, `data-disabled`, `data-invalid` from ng-primitives) */
export const input = cva(
  [
    'mg:group/input mg:block mg:w-full mg:rounded-lg mg:border mg:px-4 mg:py-2 mg:placeholder:text-gray-400',
    'mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline mg:data-focus:outline mg:data-focus-visible:outline',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:bg-stone-50 mg:text-black mg:dark:border-stone-800 mg:dark:bg-stone-900 mg:dark:text-white',
          'mg:not-data-pristine:data-invalid:border-red-300 mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
      },
    },
  }
);

export type InputVariants = VariantProps<typeof input>;
export type InputVariant = NonNullable<InputVariants['variant']>;
