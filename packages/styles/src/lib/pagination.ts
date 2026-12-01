import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgPagination` */
export const pagination = cva(
  'mg:group/pagination mg:[&_ul]:flex mg:[&_ul]:items-center mg:[&_ul]:gap-1',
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

/** Recipe of `mgPaginationButton` */
export const paginationButton = cva(
  [
    'mg:group/pagination-button mg:inline-flex mg:size-8 mg:cursor-pointer mg:items-center mg:justify-center mg:rounded-lg',
    'mg:border mg:border-transparent mg:text-sm mg:font-medium mg:transition-all mg:outline-none mg:select-none',
    'mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-press:translate-y-px',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-900 mg:data-hover:bg-neutral-100 mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-800',
          'mg:data-selected:border-neutral-200 mg:data-selected:bg-white mg:dark:data-selected:border-white/15',
          'mg:dark:data-selected:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:data-selected:bg-sky-500/10 mg:dark:data-selected:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:data-selected:bg-emerald-500/10 mg:dark:data-selected:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:data-selected:bg-blue-500/10 mg:dark:data-selected:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:data-selected:bg-green-500/10 mg:dark:data-selected:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:data-selected:bg-yellow-500/10 mg:dark:data-selected:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:data-selected:bg-red-500/10 mg:dark:data-selected:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationFirst` */
export const paginationFirst = cva(
  [
    'mg:group/pagination-first mg:inline-flex mg:size-8 mg:cursor-pointer mg:items-center mg:justify-center mg:rounded-lg',
    'mg:border mg:border-transparent mg:text-sm mg:font-medium mg:transition-all mg:outline-none mg:select-none',
    'mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-press:translate-y-px',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-900 mg:data-hover:bg-neutral-100 mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-800',
          'mg:data-selected:border-neutral-200 mg:data-selected:bg-white mg:dark:data-selected:border-white/15',
          'mg:dark:data-selected:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:data-selected:bg-sky-500/10 mg:dark:data-selected:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:data-selected:bg-emerald-500/10 mg:dark:data-selected:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:data-selected:bg-blue-500/10 mg:dark:data-selected:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:data-selected:bg-green-500/10 mg:dark:data-selected:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:data-selected:bg-yellow-500/10 mg:dark:data-selected:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:data-selected:bg-red-500/10 mg:dark:data-selected:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationPrevious` */
export const paginationPrevious = cva(
  [
    'mg:group/pagination-previous mg:inline-flex mg:size-8 mg:cursor-pointer mg:items-center mg:justify-center mg:rounded-lg',
    'mg:border mg:border-transparent mg:text-sm mg:font-medium mg:transition-all mg:outline-none mg:select-none',
    'mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-press:translate-y-px',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-900 mg:data-hover:bg-neutral-100 mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-800',
          'mg:data-selected:border-neutral-200 mg:data-selected:bg-white mg:dark:data-selected:border-white/15',
          'mg:dark:data-selected:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:data-selected:bg-sky-500/10 mg:dark:data-selected:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:data-selected:bg-emerald-500/10 mg:dark:data-selected:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:data-selected:bg-blue-500/10 mg:dark:data-selected:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:data-selected:bg-green-500/10 mg:dark:data-selected:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:data-selected:bg-yellow-500/10 mg:dark:data-selected:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:data-selected:bg-red-500/10 mg:dark:data-selected:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationNext` */
export const paginationNext = cva(
  [
    'mg:group/pagination-next mg:inline-flex mg:size-8 mg:cursor-pointer mg:items-center mg:justify-center mg:rounded-lg',
    'mg:border mg:border-transparent mg:text-sm mg:font-medium mg:transition-all mg:outline-none mg:select-none',
    'mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-press:translate-y-px',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-900 mg:data-hover:bg-neutral-100 mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-800',
          'mg:data-selected:border-neutral-200 mg:data-selected:bg-white mg:dark:data-selected:border-white/15',
          'mg:dark:data-selected:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:data-selected:bg-sky-500/10 mg:dark:data-selected:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:data-selected:bg-emerald-500/10 mg:dark:data-selected:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:data-selected:bg-blue-500/10 mg:dark:data-selected:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:data-selected:bg-green-500/10 mg:dark:data-selected:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:data-selected:bg-yellow-500/10 mg:dark:data-selected:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:data-selected:bg-red-500/10 mg:dark:data-selected:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationLast` */
export const paginationLast = cva(
  [
    'mg:group/pagination-last mg:inline-flex mg:size-8 mg:cursor-pointer mg:items-center mg:justify-center mg:rounded-lg',
    'mg:border mg:border-transparent mg:text-sm mg:font-medium mg:transition-all mg:outline-none mg:select-none',
    'mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:data-press:translate-y-px',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-900 mg:data-hover:bg-neutral-100 mg:dark:text-neutral-100 mg:dark:data-hover:bg-neutral-800',
          'mg:data-selected:border-neutral-200 mg:data-selected:bg-white mg:dark:data-selected:border-white/15',
          'mg:dark:data-selected:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:text-sky-700 mg:data-hover:bg-sky-500/10 mg:dark:text-sky-300 mg:dark:data-hover:bg-sky-500/20',
          'mg:data-selected:bg-sky-500/10 mg:dark:data-selected:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:text-emerald-700 mg:data-hover:bg-emerald-500/10 mg:dark:text-emerald-300 mg:dark:data-hover:bg-emerald-500/20',
          'mg:data-selected:bg-emerald-500/10 mg:dark:data-selected:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:text-blue-700 mg:data-hover:bg-blue-500/10 mg:dark:text-blue-300 mg:dark:data-hover:bg-blue-500/20',
          'mg:data-selected:bg-blue-500/10 mg:dark:data-selected:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:text-green-700 mg:data-hover:bg-green-500/10 mg:dark:text-green-300 mg:dark:data-hover:bg-green-500/20',
          'mg:data-selected:bg-green-500/10 mg:dark:data-selected:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:text-yellow-700 mg:data-hover:bg-yellow-500/10 mg:dark:text-yellow-300 mg:dark:data-hover:bg-yellow-500/20',
          'mg:data-selected:bg-yellow-500/10 mg:dark:data-selected:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:text-red-700 mg:data-hover:bg-red-500/10 mg:dark:text-red-300 mg:dark:data-hover:bg-red-500/20',
          'mg:data-selected:bg-red-500/10 mg:dark:data-selected:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

export type PaginationVariants = VariantProps<typeof pagination>;
export type PaginationVariant = NonNullable<PaginationVariants['variant']>;
