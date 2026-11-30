import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgAvatar` */
export const avatar = cva(
  [
    'mg:group/avatar mg:inline-flex mg:items-center mg:justify-center mg:size-11 mg:rounded-full',
    'mg:shadow mg:align-middle',
  ],
  {
    variants: {
      variant: {
        default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        primary: 'mg:bg-sky-300 mg:dark:bg-sky-800',
        accent: 'mg:bg-emerald-300 mg:dark:bg-emerald-800',
        info: 'mg:bg-blue-300 mg:dark:bg-blue-800',
        success: 'mg:bg-green-300 mg:dark:bg-green-800',
        warning: 'mg:bg-yellow-300 mg:dark:bg-yellow-800',
        danger: 'mg:bg-red-300 mg:dark:bg-red-800',
      },
    },
  }
);

/** Recipe of `mgAvatarImage` */
export const avatarImage = cva(
  ['mg:group/avatar-image mg:size-full mg:rounded-full mg:object-cover mg:object-[center_bottom]'],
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

/** Recipe of `mgAvatarFallback` */
export const avatarFallback = cva(
  [
    'mg:group/avatar-fallback mg:flex mg:items-center mg:justify-center mg:size-full mg:rounded-full',
    'mg:text-sm mg:font-medium',
  ],
  {
    variants: {
      variant: {
        default: 'mg:text-black mg:dark:text-white',
        primary: 'mg:text-stone-50 mg:dark:text-stone-900',
        accent: 'mg:text-stone-50 mg:dark:text-stone-900',
        info: 'mg:text-stone-50 mg:dark:text-stone-900',
        success: 'mg:text-stone-50 mg:dark:text-stone-900',
        warning: 'mg:text-stone-50 mg:dark:text-stone-900',
        danger: 'mg:text-stone-50 mg:dark:text-stone-900',
      },
    },
  }
);

export type AvatarVariants = VariantProps<typeof avatar>;
export type AvatarVariant = NonNullable<AvatarVariants['variant']>;
