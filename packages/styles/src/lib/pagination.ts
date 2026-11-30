import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgPagination` */
export const pagination = cva(
  'mg:group/pagination mg:[&_ul]:flex mg:[&_ul]:items-center mg:[&_ul]:gap-2',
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
    'mg:group/pagination-button mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:flex mg:items-center mg:justify-center',
    'mg:cursor-pointer mg:h-8 mg:w-8 mg:rounded-lg mg:text-sm mg:font-medium mg:shadow-md',
    'mg:data-disabled:opacity-50 mg:data-disabled:shadow-none mg:data-disabled:cursor-default',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:text-black mg:dark:text-white',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-gray-400/30',
          'mg:not-data-disabled:not-data-selected:data-press:bg-gray-400/50 mg:data-selected:bg-gray-400/50',
        ],
        primary: [
          'mg:bg-sky-300 mg:dark:bg-sky-800 mg:text-sky-800 mg:dark:text-sky-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-sky-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-sky-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-sky-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-sky-800/70',
          'mg:data-selected:bg-sky-300/70 mg:dark:data-selected:bg-sky-800/70',
        ],
        accent: [
          'mg:bg-emerald-300 mg:dark:bg-emerald-800 mg:text-emerald-800 mg:dark:text-emerald-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-emerald-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-emerald-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-emerald-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-emerald-800/70',
          'mg:data-selected:bg-emerald-300/70 mg:dark:data-selected:bg-emerald-800/70',
        ],
        info: [
          'mg:bg-blue-300 mg:dark:bg-blue-800 mg:text-blue-800 mg:dark:text-blue-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-blue-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-blue-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-blue-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-blue-800/70',
          'mg:data-selected:bg-blue-300/70 mg:dark:data-selected:bg-blue-800/70',
        ],
        success: [
          'mg:bg-green-300 mg:dark:bg-green-800 mg:text-green-800 mg:dark:text-green-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-green-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-green-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-green-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-green-800/70',
          'mg:data-selected:bg-green-300/70 mg:dark:data-selected:bg-green-800/70',
        ],
        warning: [
          'mg:bg-yellow-300 mg:dark:bg-yellow-800 mg:text-yellow-800 mg:dark:text-yellow-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-yellow-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-yellow-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-yellow-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-yellow-800/70',
          'mg:data-selected:bg-yellow-300/70 mg:dark:data-selected:bg-yellow-800/70',
        ],
        danger: [
          'mg:bg-red-300 mg:dark:bg-red-800 mg:text-red-800 mg:dark:text-red-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-red-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-red-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-red-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-red-800/70',
          'mg:data-selected:bg-red-300/70 mg:dark:data-selected:bg-red-800/70',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationFirst` */
export const paginationFirst = cva(
  [
    'mg:group/pagination-first mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:flex mg:items-center mg:justify-center',
    'mg:cursor-pointer mg:h-8 mg:w-8 mg:rounded-lg mg:text-sm mg:font-medium mg:shadow-md',
    'mg:data-disabled:opacity-50 mg:data-disabled:shadow-none mg:data-disabled:cursor-default',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:text-black mg:dark:text-white',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-gray-400/30',
          'mg:not-data-disabled:not-data-selected:data-press:bg-gray-400/50 mg:data-selected:bg-gray-400/50',
        ],
        primary: [
          'mg:bg-sky-300 mg:dark:bg-sky-800 mg:text-sky-800 mg:dark:text-sky-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-sky-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-sky-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-sky-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-sky-800/70',
          'mg:data-selected:bg-sky-300/70 mg:dark:data-selected:bg-sky-800/70',
        ],
        accent: [
          'mg:bg-emerald-300 mg:dark:bg-emerald-800 mg:text-emerald-800 mg:dark:text-emerald-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-emerald-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-emerald-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-emerald-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-emerald-800/70',
          'mg:data-selected:bg-emerald-300/70 mg:dark:data-selected:bg-emerald-800/70',
        ],
        info: [
          'mg:bg-blue-300 mg:dark:bg-blue-800 mg:text-blue-800 mg:dark:text-blue-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-blue-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-blue-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-blue-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-blue-800/70',
          'mg:data-selected:bg-blue-300/70 mg:dark:data-selected:bg-blue-800/70',
        ],
        success: [
          'mg:bg-green-300 mg:dark:bg-green-800 mg:text-green-800 mg:dark:text-green-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-green-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-green-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-green-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-green-800/70',
          'mg:data-selected:bg-green-300/70 mg:dark:data-selected:bg-green-800/70',
        ],
        warning: [
          'mg:bg-yellow-300 mg:dark:bg-yellow-800 mg:text-yellow-800 mg:dark:text-yellow-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-yellow-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-yellow-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-yellow-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-yellow-800/70',
          'mg:data-selected:bg-yellow-300/70 mg:dark:data-selected:bg-yellow-800/70',
        ],
        danger: [
          'mg:bg-red-300 mg:dark:bg-red-800 mg:text-red-800 mg:dark:text-red-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-red-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-red-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-red-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-red-800/70',
          'mg:data-selected:bg-red-300/70 mg:dark:data-selected:bg-red-800/70',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationPrevious` */
export const paginationPrevious = cva(
  [
    'mg:group/pagination-previous mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:flex mg:items-center mg:justify-center',
    'mg:cursor-pointer mg:h-8 mg:w-8 mg:rounded-lg mg:text-sm mg:font-medium mg:shadow-md',
    'mg:data-disabled:opacity-50 mg:data-disabled:shadow-none mg:data-disabled:cursor-default',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:text-black mg:dark:text-white',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-gray-400/30',
          'mg:not-data-disabled:not-data-selected:data-press:bg-gray-400/50 mg:data-selected:bg-gray-400/50',
        ],
        primary: [
          'mg:bg-sky-300 mg:dark:bg-sky-800 mg:text-sky-800 mg:dark:text-sky-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-sky-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-sky-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-sky-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-sky-800/70',
          'mg:data-selected:bg-sky-300/70 mg:dark:data-selected:bg-sky-800/70',
        ],
        accent: [
          'mg:bg-emerald-300 mg:dark:bg-emerald-800 mg:text-emerald-800 mg:dark:text-emerald-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-emerald-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-emerald-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-emerald-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-emerald-800/70',
          'mg:data-selected:bg-emerald-300/70 mg:dark:data-selected:bg-emerald-800/70',
        ],
        info: [
          'mg:bg-blue-300 mg:dark:bg-blue-800 mg:text-blue-800 mg:dark:text-blue-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-blue-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-blue-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-blue-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-blue-800/70',
          'mg:data-selected:bg-blue-300/70 mg:dark:data-selected:bg-blue-800/70',
        ],
        success: [
          'mg:bg-green-300 mg:dark:bg-green-800 mg:text-green-800 mg:dark:text-green-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-green-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-green-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-green-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-green-800/70',
          'mg:data-selected:bg-green-300/70 mg:dark:data-selected:bg-green-800/70',
        ],
        warning: [
          'mg:bg-yellow-300 mg:dark:bg-yellow-800 mg:text-yellow-800 mg:dark:text-yellow-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-yellow-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-yellow-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-yellow-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-yellow-800/70',
          'mg:data-selected:bg-yellow-300/70 mg:dark:data-selected:bg-yellow-800/70',
        ],
        danger: [
          'mg:bg-red-300 mg:dark:bg-red-800 mg:text-red-800 mg:dark:text-red-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-red-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-red-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-red-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-red-800/70',
          'mg:data-selected:bg-red-300/70 mg:dark:data-selected:bg-red-800/70',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationNext` */
export const paginationNext = cva(
  [
    'mg:group/pagination-next mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:flex mg:items-center mg:justify-center',
    'mg:cursor-pointer mg:h-8 mg:w-8 mg:rounded-lg mg:text-sm mg:font-medium mg:shadow-md',
    'mg:data-disabled:opacity-50 mg:data-disabled:shadow-none mg:data-disabled:cursor-default',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:text-black mg:dark:text-white',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-gray-400/30',
          'mg:not-data-disabled:not-data-selected:data-press:bg-gray-400/50 mg:data-selected:bg-gray-400/50',
        ],
        primary: [
          'mg:bg-sky-300 mg:dark:bg-sky-800 mg:text-sky-800 mg:dark:text-sky-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-sky-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-sky-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-sky-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-sky-800/70',
          'mg:data-selected:bg-sky-300/70 mg:dark:data-selected:bg-sky-800/70',
        ],
        accent: [
          'mg:bg-emerald-300 mg:dark:bg-emerald-800 mg:text-emerald-800 mg:dark:text-emerald-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-emerald-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-emerald-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-emerald-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-emerald-800/70',
          'mg:data-selected:bg-emerald-300/70 mg:dark:data-selected:bg-emerald-800/70',
        ],
        info: [
          'mg:bg-blue-300 mg:dark:bg-blue-800 mg:text-blue-800 mg:dark:text-blue-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-blue-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-blue-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-blue-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-blue-800/70',
          'mg:data-selected:bg-blue-300/70 mg:dark:data-selected:bg-blue-800/70',
        ],
        success: [
          'mg:bg-green-300 mg:dark:bg-green-800 mg:text-green-800 mg:dark:text-green-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-green-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-green-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-green-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-green-800/70',
          'mg:data-selected:bg-green-300/70 mg:dark:data-selected:bg-green-800/70',
        ],
        warning: [
          'mg:bg-yellow-300 mg:dark:bg-yellow-800 mg:text-yellow-800 mg:dark:text-yellow-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-yellow-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-yellow-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-yellow-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-yellow-800/70',
          'mg:data-selected:bg-yellow-300/70 mg:dark:data-selected:bg-yellow-800/70',
        ],
        danger: [
          'mg:bg-red-300 mg:dark:bg-red-800 mg:text-red-800 mg:dark:text-red-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-red-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-red-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-red-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-red-800/70',
          'mg:data-selected:bg-red-300/70 mg:dark:data-selected:bg-red-800/70',
        ],
      },
    },
  }
);

/** Recipe of `mgPaginationLast` */
export const paginationLast = cva(
  [
    'mg:group/pagination-last mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:flex mg:items-center mg:justify-center',
    'mg:cursor-pointer mg:h-8 mg:w-8 mg:rounded-lg mg:text-sm mg:font-medium mg:shadow-md',
    'mg:data-disabled:opacity-50 mg:data-disabled:shadow-none mg:data-disabled:cursor-default',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:text-black mg:dark:text-white',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-gray-400/30',
          'mg:not-data-disabled:not-data-selected:data-press:bg-gray-400/50 mg:data-selected:bg-gray-400/50',
        ],
        primary: [
          'mg:bg-sky-300 mg:dark:bg-sky-800 mg:text-sky-800 mg:dark:text-sky-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-sky-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-sky-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-sky-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-sky-800/70',
          'mg:data-selected:bg-sky-300/70 mg:dark:data-selected:bg-sky-800/70',
        ],
        accent: [
          'mg:bg-emerald-300 mg:dark:bg-emerald-800 mg:text-emerald-800 mg:dark:text-emerald-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-emerald-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-emerald-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-emerald-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-emerald-800/70',
          'mg:data-selected:bg-emerald-300/70 mg:dark:data-selected:bg-emerald-800/70',
        ],
        info: [
          'mg:bg-blue-300 mg:dark:bg-blue-800 mg:text-blue-800 mg:dark:text-blue-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-blue-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-blue-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-blue-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-blue-800/70',
          'mg:data-selected:bg-blue-300/70 mg:dark:data-selected:bg-blue-800/70',
        ],
        success: [
          'mg:bg-green-300 mg:dark:bg-green-800 mg:text-green-800 mg:dark:text-green-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-green-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-green-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-green-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-green-800/70',
          'mg:data-selected:bg-green-300/70 mg:dark:data-selected:bg-green-800/70',
        ],
        warning: [
          'mg:bg-yellow-300 mg:dark:bg-yellow-800 mg:text-yellow-800 mg:dark:text-yellow-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-yellow-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-yellow-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-yellow-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-yellow-800/70',
          'mg:data-selected:bg-yellow-300/70 mg:dark:data-selected:bg-yellow-800/70',
        ],
        danger: [
          'mg:bg-red-300 mg:dark:bg-red-800 mg:text-red-800 mg:dark:text-red-200',
          'mg:not-data-disabled:not-data-selected:data-hover:bg-red-300/80',
          'mg:dark:not-data-disabled:not-data-selected:data-hover:bg-red-800/80',
          'mg:not-data-disabled:not-data-selected:data-press:bg-red-300/70',
          'mg:dark:not-data-disabled:not-data-selected:data-press:bg-red-800/70',
          'mg:data-selected:bg-red-300/70 mg:dark:data-selected:bg-red-800/70',
        ],
      },
    },
  }
);

export type PaginationVariants = VariantProps<typeof pagination>;
export type PaginationVariant = NonNullable<PaginationVariants['variant']>;
