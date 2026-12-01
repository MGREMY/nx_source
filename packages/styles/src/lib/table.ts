import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgTable` */
export const table = cva(
  ['mg:group/table mg:table mg:table-auto mg:w-full mg:text-left mg:text-sm mg:border-collapse'],
  {
    variants: {
      variant: {
        default: 'mg:text-black mg:dark:text-white',
      },
    },
  }
);

/** Recipe of `mgTableHeader` */
export const tableHeader = cva(
  'mg:group/table-header mg:text-xs mg:uppercase mg:*:px-6 mg:*:py-3',
  {
    variants: {
      variant: {
        default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
      },
    },
  }
);

/** Recipe of `mgTableBody` */
export const tableBody = cva('mg:group/table-body mg:*:px-6 mg:*:py-3', {
  variants: {
    variant: {
      default: [
        'mg:not-last:border-b mg:not-last:border-stone-200/75 mg:dark:not-last:border-stone-800/75',
      ],
    },
  },
});

/** Recipe of `mgTableFooter` */
export const tableFooter = cva('mg:group/table-footer mg:font-semibold mg:*:px-6 mg:*:py-3', {
  variants: {
    variant: {
      default: '',
    },
  },
});

export type TableVariants = VariantProps<typeof table>;
export type TableVariant = NonNullable<TableVariants['variant']>;
