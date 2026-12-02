import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgSwitch` (states: `data-checked`, `data-disabled`... from ng-primitives) */
export const switchRoot = cva(
  [
    'mg:group/switch mg:relative mg:inline-flex mg:h-[18.4px] mg:w-8 mg:shrink-0 mg:cursor-pointer mg:items-center',
    'mg:rounded-full mg:border mg:border-transparent mg:p-0 mg:transition-all mg:outline-none',
    'mg:bg-neutral-200 mg:dark:bg-white/15',
    'mg:focus-visible:ring-3 mg:data-disabled:opacity-50 mg:data-focus-visible:ring-3',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:data-checked:bg-neutral-900 mg:dark:data-checked:bg-neutral-100',
          'mg:focus-visible:border-neutral-400 mg:focus-visible:ring-neutral-400/50',
          'mg:data-focus-visible:border-neutral-400 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:data-checked:bg-sky-500 mg:dark:data-checked:bg-sky-500',
          'mg:focus-visible:border-sky-500/40 mg:focus-visible:ring-sky-500/20',
          'mg:data-focus-visible:border-sky-500/40 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:data-checked:bg-emerald-500 mg:dark:data-checked:bg-emerald-500',
          'mg:focus-visible:border-emerald-500/40 mg:focus-visible:ring-emerald-500/20',
          'mg:data-focus-visible:border-emerald-500/40 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:data-checked:bg-blue-500 mg:dark:data-checked:bg-blue-500',
          'mg:focus-visible:border-blue-500/40 mg:focus-visible:ring-blue-500/20',
          'mg:data-focus-visible:border-blue-500/40 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:data-checked:bg-green-500 mg:dark:data-checked:bg-green-500',
          'mg:focus-visible:border-green-500/40 mg:focus-visible:ring-green-500/20',
          'mg:data-focus-visible:border-green-500/40 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:data-checked:bg-yellow-500 mg:dark:data-checked:bg-yellow-500',
          'mg:focus-visible:border-yellow-500/40 mg:focus-visible:ring-yellow-500/20',
          'mg:data-focus-visible:border-yellow-500/40 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:data-checked:bg-red-500 mg:dark:data-checked:bg-red-500',
          'mg:focus-visible:border-red-500/40 mg:focus-visible:ring-red-500/20',
          'mg:data-focus-visible:border-red-500/40 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgSwitchThumb`: follows the variant of its switch */
export const switchThumb = cva(
  [
    'mg:group/switch-thumb mg:pointer-events-none mg:block mg:size-4 mg:rounded-full mg:bg-white',
    'mg:transition-transform mg:data-checked:translate-x-[calc(100%-2px)]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:dark:bg-neutral-100 mg:dark:data-checked:bg-neutral-900',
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
