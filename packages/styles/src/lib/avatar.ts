import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgAvatar` */
export const avatar = cva(
  'mg:group/avatar mg:relative mg:inline-flex mg:size-8 mg:shrink-0 mg:items-center mg:justify-center mg:overflow-hidden mg:rounded-full mg:align-middle',
  {
    variants: {
      variant: {
        default: 'mg:bg-neutral-100 mg:dark:bg-neutral-800',
        primary: ['mg:bg-sky-500/10 mg:dark:bg-sky-500/20'],
        accent: ['mg:bg-emerald-500/10 mg:dark:bg-emerald-500/20'],
        info: ['mg:bg-blue-500/10 mg:dark:bg-blue-500/20'],
        success: ['mg:bg-green-500/10 mg:dark:bg-green-500/20'],
        warning: ['mg:bg-yellow-500/10 mg:dark:bg-yellow-500/20'],
        danger: ['mg:bg-red-500/10 mg:dark:bg-red-500/20'],
      },
    },
  }
);

/** Recipe of `mgAvatarImage` */
export const avatarImage = cva(
  'mg:group/avatar-image mg:aspect-square mg:size-full mg:object-cover',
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
  'mg:group/avatar-fallback mg:flex mg:size-full mg:items-center mg:justify-center mg:rounded-full mg:text-xs mg:font-medium',
  {
    variants: {
      variant: {
        default: 'mg:text-neutral-600 mg:dark:text-neutral-300',
        primary: ['mg:text-sky-700 mg:dark:text-sky-300'],
        accent: ['mg:text-emerald-700 mg:dark:text-emerald-300'],
        info: ['mg:text-blue-700 mg:dark:text-blue-300'],
        success: ['mg:text-green-700 mg:dark:text-green-300'],
        warning: ['mg:text-yellow-700 mg:dark:text-yellow-300'],
        danger: ['mg:text-red-700 mg:dark:text-red-300'],
      },
    },
  }
);

export type AvatarVariants = VariantProps<typeof avatar>;
export type AvatarVariant = NonNullable<AvatarVariants['variant']>;
