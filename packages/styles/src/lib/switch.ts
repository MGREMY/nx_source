import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgSwitch` (states: `data-checked`, `data-disabled`... from ng-primitives) */
export const switchRoot = cva(
  [
    'mg:group/switch mg:relative mg:h-6 mg:w-10 mg:cursor-pointer mg:rounded-full mg:border mg:p-0',
    'mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline mg:data-focus:outline mg:data-focus-visible:outline',
    'mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-stone-200 mg:bg-gray-400/25 mg:data-checked:bg-gray-400 mg:dark:border-stone-800',
        ],
        primary: [
          'mg:border-sky-300 mg:bg-sky-300/25 mg:data-checked:bg-sky-300',
          'mg:dark:border-sky-800 mg:dark:bg-sky-800/25 mg:dark:data-checked:bg-sky-800',
        ],
        accent: [
          'mg:border-emerald-300 mg:bg-emerald-300/25 mg:data-checked:bg-emerald-300',
          'mg:dark:border-emerald-800 mg:dark:bg-emerald-800/25 mg:dark:data-checked:bg-emerald-800',
        ],
        info: [
          'mg:border-blue-300 mg:bg-blue-300/25 mg:data-checked:bg-blue-300',
          'mg:dark:border-blue-800 mg:dark:bg-blue-800/25 mg:dark:data-checked:bg-blue-800',
        ],
        success: [
          'mg:border-green-300 mg:bg-green-300/25 mg:data-checked:bg-green-300',
          'mg:dark:border-green-800 mg:dark:bg-green-800/25 mg:dark:data-checked:bg-green-800',
        ],
        warning: [
          'mg:border-yellow-300 mg:bg-yellow-300/25 mg:data-checked:bg-yellow-300',
          'mg:dark:border-yellow-800 mg:dark:bg-yellow-800/25 mg:dark:data-checked:bg-yellow-800',
        ],
        danger: [
          'mg:border-red-300 mg:bg-red-300/25 mg:data-checked:bg-red-300',
          'mg:dark:border-red-800 mg:dark:bg-red-800/25 mg:dark:data-checked:bg-red-800',
        ],
      },
    },
  }
);

/** Recipe of `mgSwitchThumb`: follows the variant of its switch */
export const switchThumb = cva(
  [
    'mg:group/switch-thumb mg:ml-1 mg:block mg:size-4 mg:rounded-full mg:shadow-md',
    'mg:bg-stone-50 mg:dark:bg-stone-900',
    'mg:motion-safe:transition-transform mg:data-checked:translate-x-4',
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

export type SwitchVariants = VariantProps<typeof switchRoot>;
export type SwitchVariant = NonNullable<SwitchVariants['variant']>;
