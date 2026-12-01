import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgTable` */
export const table = cva(
  [
    'mg:group/table mg:table mg:w-full mg:table-auto mg:caption-bottom mg:border-collapse mg:text-left mg:text-sm',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-900 mg:dark:text-neutral-100',
      },
    },
  }
);

/** Recipe of `mgTableHeader` */
export const tableHeader = cva(
  'mg:group/table-header mg:border-b mg:font-medium mg:*:h-10 mg:*:px-2 mg:*:align-middle mg:*:whitespace-nowrap',
  {
    variants: {
      variant: {
        default:
          'mg:border-neutral-200 mg:text-neutral-500 mg:dark:border-white/10 mg:dark:text-neutral-400',
      },
    },
  }
);

/** Recipe of `mgTableBody` */
export const tableBody = cva(
  'mg:group/table-body mg:transition-colors mg:*:p-2 mg:*:align-middle',
  {
    variants: {
      variant: {
        default: [
          'mg:not-last:border-b mg:not-last:border-neutral-200 mg:hover:bg-neutral-50 mg:dark:not-last:border-white/10',
          'mg:dark:hover:bg-white/5',
        ],
      },
    },
  }
);

/** Recipe of `mgTableFooter` */
export const tableFooter = cva('mg:group/table-footer mg:border-t mg:font-medium mg:*:p-2', {
  variants: {
    variant: {
      default: '',
    },
  },
});

export type TableVariants = VariantProps<typeof table>;
export type TableVariant = NonNullable<TableVariants['variant']>;
