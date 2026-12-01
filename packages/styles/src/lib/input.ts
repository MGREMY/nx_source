import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgInput` (states: `data-focus`, `data-focus-visible`, `data-disabled`, `data-invalid` from ng-primitives) */
export const input = cva(
  [
    'mg:group/input mg:block mg:h-8 mg:w-full mg:min-w-0 mg:rounded-lg mg:border mg:bg-transparent mg:px-2.5',
    'mg:py-1 mg:text-sm mg:transition-colors mg:outline-none mg:placeholder:text-neutral-500',
    'mg:focus-visible:ring-3 mg:data-focus:ring-3 mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:text-neutral-900 mg:dark:border-white/15 mg:dark:bg-white/5 mg:dark:text-neutral-100',
          'mg:focus-visible:border-neutral-400 mg:focus-visible:ring-neutral-400/50',
          'mg:data-focus:border-neutral-400 mg:data-focus:ring-neutral-400/50',
          'mg:not-data-pristine:data-invalid:border-red-500 mg:not-data-pristine:data-invalid:ring-red-500/20',
          'mg:dark:not-data-pristine:data-invalid:border-red-500/50 mg:dark:not-data-pristine:data-invalid:ring-red-500/40',
        ],
      },
    },
  }
);

export type InputVariants = VariantProps<typeof input>;
export type InputVariant = NonNullable<InputVariants['variant']>;
