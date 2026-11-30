import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgFormField` */
export const formField = cva('mg:group/form-field mg:inline-flex mg:flex-col mg:gap-1', {
  variants: {
    variant: {
      default: '',
    },
  },
});

/** Recipe of `mgLabel` */
export const label = cva(
  'mg:group/label mg:inline-block mg:p-0 mg:font-semibold mg:md:text-nowrap',
  {
    variants: {
      variant: {
        default: [
          'mg:text-black/75 mg:dark:text-white/75 mg:border-stone-200 mg:dark:border-stone-800',
        ],
      },
    },
  }
);

/** Recipe of `mgDescription` */
export const description = cva('mg:group/description mg:inline mg:text-sm', {
  variants: {
    variant: {
      default: 'mg:text-black/50 mg:dark:text-white/50',
    },
  },
});

/** Recipe of `mgError` */
export const error = cva(
  [
    'mg:group/error mg:hidden mg:text-sm mg:text-red-800 mg:dark:text-red-200',
    'mg:data-[validator=fail]:data-dirty:block',
  ],
  {
    variants: {
      variant: {
        default: '',
      },
    },
  }
);

/** Recipe of `mgFormControl` */
export const formControl = cva(
  [
    'mg:group/form-control mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:block mg:w-full mg:rounded-lg mg:border',
    'mg:px-4 mg:py-2 mg:placeholder:text-gray-400',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800 mg:text-black',
          'mg:dark:text-white mg:not-data-pristine:data-invalid:border-red-300',
          'mg:dark:not-data-pristine:data-invalid:border-red-800',
        ],
      },
    },
  }
);

/** Recipe of `mgInputGroup` */
export const inputGroup = cva(
  [
    'mg:group/input-group mg:inline-flex mg:items-stretch mg:rounded-lg mg:border-none',
    'mg:*:first:rounded-l-[inherit] mg:*:first:border-l mg:*:last:rounded-r-[inherit]',
    'mg:*:last:border-r mg:*:not-first:rounded-l-none mg:*:not-last:rounded-r-none',
    'mg:*:has-[+_[data-mg-slot=input-group-addon]]:border-r',
  ],
  {
    variants: {
      variant: {
        default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
      },
    },
  }
);

/** Recipe of `mgInputGroupAddon` */
export const inputGroupAddon = cva(
  [
    'mg:group/input-group-addon mg:inline-flex mg:items-center mg:text-nowrap mg:p-2 mg:border-y',
    'mg:[&_ng-icon]:align-middle!',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50/75 mg:dark:bg-stone-900/75 mg:border-stone-200 mg:dark:border-stone-800',
        ],
      },
    },
  }
);

export type FormFieldVariants = VariantProps<typeof formField>;
export type FormFieldVariant = NonNullable<FormFieldVariants['variant']>;
