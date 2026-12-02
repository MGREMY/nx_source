import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgButton` (states: `data-hover`, `data-press`, `data-focus-visible`, `data-disabled` from ng-primitives) */
export const button = cva(
  [
    'mg:group/button mg:inline-flex mg:shrink-0 mg:items-center mg:justify-center mg:rounded-lg mg:border',
    'mg:border-transparent mg:bg-clip-padding mg:font-medium mg:whitespace-nowrap mg:transition-all mg:select-none',
    'mg:outline-none mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-press:translate-y-px',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-neutral-100 mg:text-neutral-900 mg:data-hover:bg-neutral-200 mg:data-press:bg-neutral-300',
          'mg:dark:bg-neutral-800 mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-700',
          'mg:dark:data-press:bg-neutral-600',
          'mg:focus-visible:border-neutral-400 mg:focus-visible:ring-neutral-400/50',
          'mg:data-focus-visible:border-neutral-400 mg:data-focus-visible:ring-neutral-400/50',
        ],
        ghost: [
          'mg:text-neutral-900 mg:data-hover:bg-neutral-100 mg:data-press:bg-neutral-200',
          'mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-800/50 mg:dark:data-press:bg-neutral-800',
          'mg:focus-visible:border-neutral-400 mg:focus-visible:ring-neutral-400/50',
          'mg:data-focus-visible:border-neutral-400 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:bg-sky-500/10 mg:text-sky-700 mg:data-hover:bg-sky-500/20 mg:data-press:bg-sky-500/30',
          'mg:dark:bg-sky-500/20 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/30',
          'mg:dark:data-press:bg-sky-500/40',
          'mg:focus-visible:border-sky-500/40 mg:focus-visible:ring-sky-500/20 mg:dark:focus-visible:ring-sky-500/40',
          'mg:data-focus-visible:border-sky-500/40 mg:data-focus-visible:ring-sky-500/20',
          'mg:dark:data-focus-visible:ring-sky-500/40',
        ],
        accent: [
          'mg:bg-emerald-500/10 mg:text-emerald-700 mg:data-hover:bg-emerald-500/20 mg:data-press:bg-emerald-500/30',
          'mg:dark:bg-emerald-500/20 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/30',
          'mg:dark:data-press:bg-emerald-500/40',
          'mg:focus-visible:border-emerald-500/40 mg:focus-visible:ring-emerald-500/20 mg:dark:focus-visible:ring-emerald-500/40',
          'mg:data-focus-visible:border-emerald-500/40 mg:data-focus-visible:ring-emerald-500/20',
          'mg:dark:data-focus-visible:ring-emerald-500/40',
        ],
        info: [
          'mg:bg-blue-500/10 mg:text-blue-700 mg:data-hover:bg-blue-500/20 mg:data-press:bg-blue-500/30',
          'mg:dark:bg-blue-500/20 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/30',
          'mg:dark:data-press:bg-blue-500/40',
          'mg:focus-visible:border-blue-500/40 mg:focus-visible:ring-blue-500/20 mg:dark:focus-visible:ring-blue-500/40',
          'mg:data-focus-visible:border-blue-500/40 mg:data-focus-visible:ring-blue-500/20',
          'mg:dark:data-focus-visible:ring-blue-500/40',
        ],
        success: [
          'mg:bg-green-500/10 mg:text-green-700 mg:data-hover:bg-green-500/20 mg:data-press:bg-green-500/30',
          'mg:dark:bg-green-500/20 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/30',
          'mg:dark:data-press:bg-green-500/40',
          'mg:focus-visible:border-green-500/40 mg:focus-visible:ring-green-500/20 mg:dark:focus-visible:ring-green-500/40',
          'mg:data-focus-visible:border-green-500/40 mg:data-focus-visible:ring-green-500/20',
          'mg:dark:data-focus-visible:ring-green-500/40',
        ],
        warning: [
          'mg:bg-yellow-500/10 mg:text-yellow-700 mg:data-hover:bg-yellow-500/20 mg:data-press:bg-yellow-500/30',
          'mg:dark:bg-yellow-500/20 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/30',
          'mg:dark:data-press:bg-yellow-500/40',
          'mg:focus-visible:border-yellow-500/40 mg:focus-visible:ring-yellow-500/20 mg:dark:focus-visible:ring-yellow-500/40',
          'mg:data-focus-visible:border-yellow-500/40 mg:data-focus-visible:ring-yellow-500/20',
          'mg:dark:data-focus-visible:ring-yellow-500/40',
        ],
        danger: [
          'mg:bg-red-500/10 mg:text-red-700 mg:data-hover:bg-red-500/20 mg:data-press:bg-red-500/30',
          'mg:dark:bg-red-500/20 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/30',
          'mg:dark:data-press:bg-red-500/40',
          'mg:focus-visible:border-red-500/40 mg:focus-visible:ring-red-500/20 mg:dark:focus-visible:ring-red-500/40',
          'mg:data-focus-visible:border-red-500/40 mg:data-focus-visible:ring-red-500/20',
          'mg:dark:data-focus-visible:ring-red-500/40',
        ],
      },
      size: {
        sm: 'mg:h-7 mg:gap-1 mg:rounded-md mg:px-2.5 mg:text-[0.8rem]',
        md: 'mg:h-8 mg:gap-1.5 mg:px-2.5 mg:text-sm',
        lg: 'mg:h-9 mg:gap-1.5 mg:px-3 mg:text-sm',
      },
    },
  }
);

export type ButtonVariants = VariantProps<typeof button>;
export type ButtonVariant = NonNullable<ButtonVariants['variant']>;
export type ButtonSize = NonNullable<ButtonVariants['size']>;
