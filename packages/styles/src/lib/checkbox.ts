import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgCheckbox` (states: `data-checked`, `data-indeterminate`, `data-invalid`... from ng-primitives) */
export const checkbox = cva(
  [
    'mg:group/checkbox mg:flex mg:shrink-0 mg:cursor-pointer mg:items-center mg:justify-center mg:rounded-[4px]',
    'mg:border mg:border-neutral-200 mg:bg-white mg:transition-colors mg:outline-none mg:dark:border-white/15 mg:dark:bg-neutral-900',
    'mg:focus-visible:ring-3 mg:data-disabled:opacity-50 mg:data-focus-visible:ring-3',
    'mg:not-data-pristine:data-invalid:border-red-500 mg:not-data-pristine:data-invalid:ring-red-500/20',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-50 mg:dark:text-neutral-900',
          'mg:data-checked:border-neutral-900 mg:data-checked:bg-neutral-900',
          'mg:data-indeterminate:border-neutral-900 mg:data-indeterminate:bg-neutral-900',
          'mg:dark:data-checked:border-neutral-100 mg:dark:data-checked:bg-neutral-100',
          'mg:dark:data-indeterminate:border-neutral-100 mg:dark:data-indeterminate:bg-neutral-100',
          'mg:focus-visible:border-neutral-400 mg:focus-visible:ring-neutral-400/50',
          'mg:data-focus-visible:border-neutral-400 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-white mg:data-checked:border-sky-500 mg:data-checked:bg-sky-500',
          'mg:data-indeterminate:border-sky-500 mg:data-indeterminate:bg-sky-500',
          'mg:focus-visible:border-sky-500/40 mg:focus-visible:ring-sky-500/20',
          'mg:data-focus-visible:border-sky-500/40 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-white mg:data-checked:border-emerald-500 mg:data-checked:bg-emerald-500',
          'mg:data-indeterminate:border-emerald-500 mg:data-indeterminate:bg-emerald-500',
          'mg:focus-visible:border-emerald-500/40 mg:focus-visible:ring-emerald-500/20',
          'mg:data-focus-visible:border-emerald-500/40 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-white mg:data-checked:border-blue-500 mg:data-checked:bg-blue-500',
          'mg:data-indeterminate:border-blue-500 mg:data-indeterminate:bg-blue-500',
          'mg:focus-visible:border-blue-500/40 mg:focus-visible:ring-blue-500/20',
          'mg:data-focus-visible:border-blue-500/40 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-white mg:data-checked:border-green-500 mg:data-checked:bg-green-500',
          'mg:data-indeterminate:border-green-500 mg:data-indeterminate:bg-green-500',
          'mg:focus-visible:border-green-500/40 mg:focus-visible:ring-green-500/20',
          'mg:data-focus-visible:border-green-500/40 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-white mg:data-checked:border-yellow-500 mg:data-checked:bg-yellow-500',
          'mg:data-indeterminate:border-yellow-500 mg:data-indeterminate:bg-yellow-500',
          'mg:focus-visible:border-yellow-500/40 mg:focus-visible:ring-yellow-500/20',
          'mg:data-focus-visible:border-yellow-500/40 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-white mg:data-checked:border-red-500 mg:data-checked:bg-red-500',
          'mg:data-indeterminate:border-red-500 mg:data-indeterminate:bg-red-500',
          'mg:focus-visible:border-red-500/40 mg:focus-visible:ring-red-500/20',
          'mg:data-focus-visible:border-red-500/40 mg:data-focus-visible:ring-red-500/20',
        ],
      },
      size: {
        sm: 'mg:size-3.5',
        md: 'mg:size-4',
        lg: 'mg:size-5',
      },
    },
  }
);

export type CheckboxVariants = VariantProps<typeof checkbox>;
export type CheckboxVariant = NonNullable<CheckboxVariants['variant']>;
export type CheckboxSize = NonNullable<CheckboxVariants['size']>;
