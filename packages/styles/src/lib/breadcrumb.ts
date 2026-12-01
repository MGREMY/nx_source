import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgBreadcrumb` */
export const breadcrumb = cva('mg:group/breadcrumb mg:block mg:text-sm', {
  variants: {
    variant: {
      default: 'mg:text-neutral-500 mg:dark:text-neutral-400',
      primary: ['mg:text-sky-700/70 mg:dark:text-sky-300/70'],
      accent: ['mg:text-emerald-700/70 mg:dark:text-emerald-300/70'],
      info: ['mg:text-blue-700/70 mg:dark:text-blue-300/70'],
      success: ['mg:text-green-700/70 mg:dark:text-green-300/70'],
      warning: ['mg:text-yellow-700/70 mg:dark:text-yellow-300/70'],
      danger: ['mg:text-red-700/70 mg:dark:text-red-300/70'],
    },
  },
});

/** Recipe of `mgBreadcrumbList` */
export const breadcrumbList = cva(
  'mg:group/breadcrumb-list mg:m-0 mg:flex mg:list-none mg:flex-wrap mg:items-center mg:gap-1.5 mg:p-0 mg:break-words',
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

/** Recipe of `mgBreadcrumbItem` */
export const breadcrumbItem = cva(
  'mg:group/breadcrumb-item mg:inline-flex mg:items-center mg:gap-1',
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

/** Recipe of `mgBreadcrumbLink` */
export const breadcrumbLink = cva(
  [
    'mg:group/breadcrumb-link mg:inline-flex mg:items-center mg:gap-1 mg:rounded-sm mg:transition-colors',
    'mg:outline-none mg:focus-visible:ring-3 mg:data-focus-visible:ring-3',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:data-hover:text-neutral-900 mg:dark:data-hover:text-neutral-100',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:data-hover:text-sky-700 mg:dark:data-hover:text-sky-300',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:data-hover:text-emerald-700 mg:dark:data-hover:text-emerald-300',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:data-hover:text-blue-700 mg:dark:data-hover:text-blue-300',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:data-hover:text-green-700 mg:dark:data-hover:text-green-300',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:data-hover:text-yellow-700 mg:dark:data-hover:text-yellow-300',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:data-hover:text-red-700 mg:dark:data-hover:text-red-300',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgBreadcrumbPage` */
export const breadcrumbPage = cva('mg:group/breadcrumb-page mg:font-normal', {
  variants: {
    variant: {
      default: 'mg:text-neutral-900 mg:dark:text-neutral-100',
      primary: ['mg:text-sky-700 mg:dark:text-sky-300'],
      accent: ['mg:text-emerald-700 mg:dark:text-emerald-300'],
      info: ['mg:text-blue-700 mg:dark:text-blue-300'],
      success: ['mg:text-green-700 mg:dark:text-green-300'],
      warning: ['mg:text-yellow-700 mg:dark:text-yellow-300'],
      danger: ['mg:text-red-700 mg:dark:text-red-300'],
    },
  },
});

/** Recipe of `mgBreadcrumbSeparator` */
export const breadcrumbSeparator = cva(
  'mg:group/breadcrumb-separator mg:inline-flex mg:items-center mg:[&_ng-icon]:[--ng-icon__size:--spacing(3.5)]',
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

/** Recipe of `mgBreadcrumbEllipsis` */
export const breadcrumbEllipsis = cva(
  [
    'mg:group/breadcrumb-ellipsis mg:inline-flex mg:size-5 mg:items-center mg:justify-center mg:rounded-sm',
    'mg:outline-none mg:focus-visible:ring-3 mg:data-focus-visible:ring-3 mg:[&_ng-icon]:[--ng-icon__size:--spacing(4)]',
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

export type BreadcrumbVariants = VariantProps<typeof breadcrumb>;
export type BreadcrumbVariant = NonNullable<BreadcrumbVariants['variant']>;
