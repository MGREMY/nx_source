import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgBreadcrumb` */
export const breadcrumb = cva('mg:group/breadcrumb mg:block', {
  variants: {
    variant: {
      default: 'mg:text-black/50 mg:dark:text-white/50',
      primary: 'mg:text-sky-800/50 mg:dark:text-sky-200/50',
      accent: 'mg:text-emerald-800/50 mg:dark:text-emerald-200/50',
      info: 'mg:text-blue-800/50 mg:dark:text-blue-200/50',
      success: 'mg:text-green-800/50 mg:dark:text-green-200/50',
      warning: 'mg:text-yellow-800/50 mg:dark:text-yellow-200/50',
      danger: 'mg:text-red-800/50 mg:dark:text-red-200/50',
    },
  },
});

/** Recipe of `mgBreadcrumbSeparator` */
export const breadcrumbSeparator = cva(
  [
    'mg:group/breadcrumb-separator mg:motion-safe:transition mg:inline-flex mg:items-center mg:p-0',
    'mg:[&_ng-icon]:[--ng-icon__size:--spacing(1)]',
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

/** Recipe of `mgBreadcrumbEllipsis` */
export const breadcrumbEllipsis = cva(
  [
    'mg:group/breadcrumb-ellipsis mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:inline-flex mg:items-center',
    'mg:justify-center mg:h-4 mg:w-4 mg:rounded-lg mg:[&_ng-icon]:[--ng-icon__size:--spacing(1)]',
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

/** Recipe of `mgBreadcrumbItem` */
export const breadcrumbItem = cva(
  [
    'mg:group/breadcrumb-item mg:inline-flex mg:items-center mg:gap-1 mg:font-medium',
    'mg:*:has-[[data-mg-slot=breadcrumb-ellipsis]]:inline-flex',
    'mg:*:has-[[data-mg-slot=breadcrumb-ellipsis]]:items-center',
    'mg:*:has-[[data-mg-slot=breadcrumb-ellipsis]]:justify-center',
    'mg:*:has-[[data-mg-slot=breadcrumb-ellipsis]]:p-0',
    'mg:*:has-[[data-mg-slot=breadcrumb-ellipsis]]:bg-transparent',
    'mg:*:has-[[data-mg-slot=breadcrumb-ellipsis]]:border-transparent',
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

/** Recipe of `mgBreadcrumbLink` */
export const breadcrumbLink = cva(
  [
    'mg:group/breadcrumb-link mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:inline-flex mg:items-center mg:gap-1',
    'mg:decoration-0',
  ],
  {
    variants: {
      variant: {
        default: 'mg:hover:text-black mg:dark:hover:text-white',
        primary: 'mg:hover:text-sky-800 mg:dark:hover:text-sky-200',
        accent: 'mg:hover:text-emerald-800 mg:dark:hover:text-emerald-200',
        info: 'mg:hover:text-blue-800 mg:dark:hover:text-blue-200',
        success: 'mg:hover:text-green-800 mg:dark:hover:text-green-200',
        warning: 'mg:hover:text-yellow-800 mg:dark:hover:text-yellow-200',
        danger: 'mg:hover:text-red-800 mg:dark:hover:text-red-200',
      },
    },
  }
);

/** Recipe of `mgBreadcrumbList` */
export const breadcrumbList = cva(
  [
    'mg:group/breadcrumb-list mg:flex mg:flex-wrap mg:items-center mg:gap-2 mg:list-none mg:m-0',
    'mg:p-0 mg:text-sm',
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

/** Recipe of `mgBreadcrumbPage` */
export const breadcrumbPage = cva('mg:group/breadcrumb-page mg:font-medium', {
  variants: {
    variant: {
      default: 'mg:text-black mg:dark:text-white',
      primary: 'mg:text-sky-800 mg:dark:text-sky-200',
      accent: 'mg:text-emerald-800 mg:dark:text-emerald-200',
      info: 'mg:text-blue-800 mg:dark:text-blue-200',
      success: 'mg:text-green-800 mg:dark:text-green-200',
      warning: 'mg:text-yellow-800 mg:dark:text-yellow-200',
      danger: 'mg:text-red-800 mg:dark:text-red-200',
    },
  },
});

export type BreadcrumbVariants = VariantProps<typeof breadcrumb>;
export type BreadcrumbVariant = NonNullable<BreadcrumbVariants['variant']>;
