import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgInputOtp` */
export const inputOtp = cva(
  'mg:group/input-otp mg:relative mg:inline-flex mg:items-center mg:gap-2',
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
      size: {
        sm: '',
        md: '',
        lg: '',
      },
    },
  }
);

/** Recipe of `mgInputOtpInput` */
export const inputOtpInput = cva('mg:group/input-otp-input mg:sr-only mg:absolute', {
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
    size: {
      sm: '',
      md: '',
      lg: '',
    },
  },
});

/** Recipe of `mgInputOtpSlot` */
export const inputOtpSlot = cva(
  [
    'mg:group/input-otp-slot mg:relative mg:flex mg:cursor-text mg:items-center mg:justify-center mg:rounded-lg',
    'mg:border mg:font-medium mg:transition-all mg:data-active:z-10 mg:data-active:ring-3',
    "mg:data-caret:after:absolute mg:data-caret:after:h-4 mg:data-caret:after:w-px mg:data-caret:after:content-['']",
    'mg:data-caret:after:animate-pulse mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:bg-white mg:text-neutral-900 mg:dark:border-white/15 mg:dark:bg-neutral-900 mg:dark:text-neutral-100',
          'mg:data-active:border-neutral-400 mg:data-active:ring-neutral-400/50',
          'mg:data-caret:after:bg-neutral-900 mg:dark:data-caret:after:bg-neutral-100',
        ],
        primary: [
          'mg:border-sky-500/30 mg:text-sky-700 mg:dark:text-sky-300',
          'mg:data-active:border-sky-500/60 mg:data-active:ring-sky-500/20',
          'mg:data-caret:after:bg-sky-500',
        ],
        accent: [
          'mg:border-emerald-500/30 mg:text-emerald-700 mg:dark:text-emerald-300',
          'mg:data-active:border-emerald-500/60 mg:data-active:ring-emerald-500/20',
          'mg:data-caret:after:bg-emerald-500',
        ],
        info: [
          'mg:border-blue-500/30 mg:text-blue-700 mg:dark:text-blue-300',
          'mg:data-active:border-blue-500/60 mg:data-active:ring-blue-500/20',
          'mg:data-caret:after:bg-blue-500',
        ],
        success: [
          'mg:border-green-500/30 mg:text-green-700 mg:dark:text-green-300',
          'mg:data-active:border-green-500/60 mg:data-active:ring-green-500/20',
          'mg:data-caret:after:bg-green-500',
        ],
        warning: [
          'mg:border-yellow-500/30 mg:text-yellow-700 mg:dark:text-yellow-300',
          'mg:data-active:border-yellow-500/60 mg:data-active:ring-yellow-500/20',
          'mg:data-caret:after:bg-yellow-500',
        ],
        danger: [
          'mg:border-red-500/30 mg:text-red-700 mg:dark:text-red-300',
          'mg:data-active:border-red-500/60 mg:data-active:ring-red-500/20',
          'mg:data-caret:after:bg-red-500',
        ],
      },
      size: {
        sm: 'mg:size-7 mg:text-sm',
        md: 'mg:size-8 mg:text-sm',
        lg: 'mg:size-9 mg:text-base',
      },
    },
  }
);

export type InputOtpVariants = VariantProps<typeof inputOtp>;
export type InputOtpVariant = NonNullable<InputOtpVariants['variant']>;
export type InputOtpSize = NonNullable<InputOtpVariants['size']>;
