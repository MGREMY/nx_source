import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgInputOtp` */
export const inputOtp = cva(
  [
    'mg:group/input-otp mg:relative mg:inline-flex mg:flex-row mg:items-center mg:justify-center',
    'mg:gap-2 mg:w-full',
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
      size: {
        xs: '',
        sm: '',
        md: '',
        lg: '',
        xl: '',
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
      xs: '',
      sm: '',
      md: '',
      lg: '',
      xl: '',
    },
  },
});

/** Recipe of `mgInputOtpSlot` */
export const inputOtpSlot = cva(
  [
    'mg:group/input-otp-slot mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:relative mg:flex mg:items-center',
    'mg:justify-center mg:cursor-pointer mg:rounded-lg mg:border mg:bg-stone-50 mg:dark:bg-stone-900',
    'mg:text-black mg:dark:text-white mg:placeholder:text-gray-400',
  ],
  {
    variants: {
      variant: {
        default: [
          "mg:border-stone-200 mg:dark:border-stone-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-black mg:dark:data-caret:after:bg-white',
          'mg:data-caret:after:h-6 mg:data-caret:after:w-px mg:data-caret:after:animate-pulse',
        ],
        primary: [
          "mg:border-sky-300 mg:dark:border-sky-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-sky-300 mg:dark:data-caret:after:bg-sky-800',
          'mg:data-caret:after:h-6 mg:data-caret:after:w-px mg:data-caret:after:animate-pulse',
        ],
        accent: [
          "mg:border-emerald-300 mg:dark:border-emerald-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-emerald-300',
          'mg:dark:data-caret:after:bg-emerald-800 mg:data-caret:after:h-6 mg:data-caret:after:w-px',
          'mg:data-caret:after:animate-pulse',
        ],
        info: [
          "mg:border-blue-300 mg:dark:border-blue-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-blue-300',
          'mg:dark:data-caret:after:bg-blue-800 mg:data-caret:after:h-6 mg:data-caret:after:w-px',
          'mg:data-caret:after:animate-pulse',
        ],
        success: [
          "mg:border-green-300 mg:dark:border-green-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-green-300',
          'mg:dark:data-caret:after:bg-green-800 mg:data-caret:after:h-6 mg:data-caret:after:w-px',
          'mg:data-caret:after:animate-pulse',
        ],
        warning: [
          "mg:border-yellow-300 mg:dark:border-yellow-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-yellow-300',
          'mg:dark:data-caret:after:bg-yellow-800 mg:data-caret:after:h-6 mg:data-caret:after:w-px',
          'mg:data-caret:after:animate-pulse',
        ],
        danger: [
          "mg:border-red-300 mg:dark:border-red-800 mg:data-caret:after:content-['']",
          'mg:data-caret:after:absolute mg:data-caret:after:bg-red-300 mg:dark:data-caret:after:bg-red-800',
          'mg:data-caret:after:h-6 mg:data-caret:after:w-px mg:data-caret:after:animate-pulse',
        ],
      },
      size: {
        xs: 'mg:size-8 mg:text-sm mg:font-medium',
        sm: 'mg:size-10 mg:text-base mg:font-medium',
        md: 'mg:size-12 mg:text-xl mg:font-medium',
        lg: 'mg:size-14 mg:text-2xl mg:font-medium',
        xl: 'mg:size-16 mg:text-3xl mg:font-medium',
      },
    },
  }
);

export type InputOtpVariants = VariantProps<typeof inputOtp>;
export type InputOtpVariant = NonNullable<InputOtpVariants['variant']>;
export type InputOtpSize = NonNullable<InputOtpVariants['size']>;
