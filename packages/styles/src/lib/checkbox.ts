import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgCheckbox` (states: `data-checked`, `data-indeterminate`, `data-invalid`... from ng-primitives) */
export const checkbox = cva(
  [
    'mg:group/checkbox mg:flex mg:flex-none mg:cursor-pointer mg:items-center mg:justify-center mg:border mg:text-base',
    'mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline mg:data-focus:outline mg:data-focus-visible:outline',
    'mg:not-data-pristine:data-invalid:border-red-300 mg:dark:not-data-pristine:data-invalid:border-red-800',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:text-stone-50 mg:dark:border-stone-800 mg:dark:text-stone-900',
          'mg:data-checked:bg-gray-400 mg:data-indeterminate:bg-gray-400/25',
        ],
        primary: [
          'mg:border-sky-300 mg:text-sky-800 mg:dark:border-sky-800 mg:dark:text-sky-200',
          'mg:data-checked:bg-sky-300 mg:data-indeterminate:bg-sky-300/50',
          'mg:dark:data-checked:bg-sky-800 mg:dark:data-indeterminate:bg-sky-800/50',
        ],
        accent: [
          'mg:border-emerald-300 mg:text-emerald-800 mg:dark:border-emerald-800 mg:dark:text-emerald-200',
          'mg:data-checked:bg-emerald-300 mg:data-indeterminate:bg-emerald-300/50',
          'mg:dark:data-checked:bg-emerald-800 mg:dark:data-indeterminate:bg-emerald-800/50',
        ],
        info: [
          'mg:border-blue-300 mg:text-blue-800 mg:dark:border-blue-800 mg:dark:text-blue-200',
          'mg:data-checked:bg-blue-300 mg:data-indeterminate:bg-blue-300/50',
          'mg:dark:data-checked:bg-blue-800 mg:dark:data-indeterminate:bg-blue-800/50',
        ],
        success: [
          'mg:border-green-300 mg:text-green-800 mg:dark:border-green-800 mg:dark:text-green-200',
          'mg:data-checked:bg-green-300 mg:data-indeterminate:bg-green-300/50',
          'mg:dark:data-checked:bg-green-800 mg:dark:data-indeterminate:bg-green-800/50',
        ],
        warning: [
          'mg:border-yellow-300 mg:text-yellow-800 mg:dark:border-yellow-800 mg:dark:text-yellow-200',
          'mg:data-checked:bg-yellow-300 mg:data-indeterminate:bg-yellow-300/50',
          'mg:dark:data-checked:bg-yellow-800 mg:dark:data-indeterminate:bg-yellow-800/50',
        ],
        danger: [
          'mg:border-red-300 mg:text-red-800 mg:dark:border-red-800 mg:dark:text-red-200',
          'mg:data-checked:bg-red-300 mg:data-indeterminate:bg-red-300/50',
          'mg:dark:data-checked:bg-red-800 mg:dark:data-indeterminate:bg-red-800/50',
        ],
      },
      size: {
        xs: 'mg:size-3 mg:rounded-sm',
        sm: 'mg:size-4 mg:rounded-sm',
        md: 'mg:size-5 mg:rounded-md',
        lg: 'mg:size-6 mg:rounded-lg',
        xl: 'mg:size-7 mg:rounded-lg',
      },
    },
  }
);

export type CheckboxVariants = VariantProps<typeof checkbox>;
export type CheckboxVariant = NonNullable<CheckboxVariants['variant']>;
export type CheckboxSize = NonNullable<CheckboxVariants['size']>;
