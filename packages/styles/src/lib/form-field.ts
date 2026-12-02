import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgFormField` */
export const formField = cva('mg:group/form-field mg:flex mg:flex-col mg:gap-2', {
  variants: {
    variant: {
      default: '',
    },
  },
});

/** Recipe of `mgLabel` */
export const label = cva(
  'mg:group/label mg:inline-flex mg:items-center mg:gap-2 mg:text-sm mg:leading-none mg:font-medium mg:select-none mg:md:text-nowrap',
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-900 mg:dark:text-neutral-100',
      },
    },
  }
);

/** Recipe of `mgDescription` */
export const description = cva('mg:group/description mg:text-sm', {
  variants: {
    variant: {
      default: 'mg:text-neutral-500 mg:dark:text-neutral-400',
    },
  },
});

/** Recipe of `mgError` */
export const error = cva(
  'mg:group/error mg:hidden mg:text-sm mg:data-[validator=fail]:data-dirty:block',
  {
    variants: {
      variant: {
        default: 'mg:text-red-600 mg:dark:text-red-400',
      },
    },
  }
);

/** Recipe of `mgFormControl` */
export const formControl = cva(
  [
    'mg:group/form-control mg:block mg:h-8 mg:w-full mg:min-w-0 mg:rounded-lg mg:border mg:bg-white mg:px-2.5',
    'mg:py-1 mg:text-sm mg:transition-colors mg:outline-none mg:placeholder:text-neutral-500',
    'mg:focus-visible:ring-3 mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50 mg:data-focus:ring-3',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:text-neutral-900 mg:dark:border-white/15 mg:dark:bg-neutral-900 mg:dark:text-neutral-100',
          'mg:focus-visible:border-neutral-400 mg:focus-visible:ring-neutral-400/50',
          'mg:data-focus:border-neutral-400 mg:data-focus:ring-neutral-400/50',
          'mg:not-data-pristine:data-invalid:border-red-500 mg:not-data-pristine:data-invalid:ring-red-500/20',
          'mg:dark:not-data-pristine:data-invalid:border-red-500/50 mg:dark:not-data-pristine:data-invalid:ring-red-500/40',
        ],
      },
    },
  }
);

/** Recipe of `mgInputGroup` */
export const inputGroup = cva(
  [
    // The group draws the field (border, focus ring), the inputs it contains are borderless
    'mg:group/input-group mg:relative mg:flex mg:h-8 mg:w-full mg:min-w-0 mg:items-center mg:rounded-lg mg:border',
    'mg:text-sm mg:transition-colors mg:focus-within:ring-3',
    'mg:*:[[data-mg-slot=input]]:h-full mg:*:[[data-mg-slot=input]]:border-0! mg:*:[[data-mg-slot=input]]:bg-transparent!',
    'mg:*:[[data-mg-slot=form-control]]:h-full mg:*:[[data-mg-slot=input]]:ring-0!',
    'mg:*:[[data-mg-slot=form-control]]:border-0! mg:*:[[data-mg-slot=form-control]]:bg-transparent!',
    'mg:*:[[data-mg-slot=combobox]]:h-full mg:*:[[data-mg-slot=form-control]]:ring-0!',
    'mg:*:[[data-mg-slot=combobox]]:border-0! mg:*:[[data-mg-slot=combobox]]:bg-transparent!',
    'mg:*:[[data-mg-slot=combobox]]:ring-0!',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:bg-white mg:dark:border-white/15 mg:dark:bg-neutral-900',
          'mg:focus-within:border-neutral-400 mg:focus-within:ring-neutral-400/50',
          'mg:has-[[data-invalid]:not([data-pristine])]:border-red-500',
          'mg:has-[[data-invalid]:not([data-pristine])]:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgInputGroupAddon` */
export const inputGroupAddon = cva(
  [
    'mg:group/input-group-addon mg:flex mg:h-full mg:shrink-0 mg:items-center mg:gap-2 mg:px-2.5 mg:text-sm',
    'mg:font-medium mg:text-nowrap mg:select-none mg:[&_ng-icon]:align-middle!',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-500 mg:dark:text-neutral-400',
      },
    },
  }
);

export type FormFieldVariants = VariantProps<typeof formField>;
export type FormFieldVariant = NonNullable<FormFieldVariants['variant']>;
