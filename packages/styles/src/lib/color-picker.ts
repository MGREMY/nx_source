import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgColorPicker` */
export const colorPicker = cva(
  [
    'mg:group/color-picker mg:inline-flex mg:flex-col mg:items-center mg:gap-3 mg:w-full mg:max-w-60',
    'mg:p-3 mg:rounded-lg',
  ],
  {
    variants: {
      variant: {
        default: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        primary: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        accent: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        info: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        success: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        warning: 'mg:bg-stone-50 mg:dark:bg-stone-900',
        danger: 'mg:bg-stone-50 mg:dark:bg-stone-900',
      },
    },
  }
);

/** Recipe of `mgColorField` */
export const colorField = cva(
  [
    'mg:group/color-field mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:block mg:w-full mg:px-4 mg:py-2',
    'mg:rounded-lg mg:border',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800 mg:text-black',
          'mg:dark:text-white',
        ],
        primary: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-sky-300 mg:dark:border-sky-800 mg:text-sky-800',
          'mg:dark:text-sky-200',
        ],
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-emerald-300 mg:dark:border-emerald-800',
          'mg:text-emerald-800 mg:dark:text-emerald-200',
        ],
        info: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-blue-300 mg:dark:border-blue-800 mg:text-blue-800',
          'mg:dark:text-blue-200',
        ],
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-green-300 mg:dark:border-green-800',
          'mg:text-green-800 mg:dark:text-green-200',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-yellow-300 mg:dark:border-yellow-800',
          'mg:text-yellow-800 mg:dark:text-yellow-200',
        ],
        danger: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-red-300 mg:dark:border-red-800 mg:text-red-800',
          'mg:dark:text-red-200',
        ],
      },
    },
  }
);

/** Recipe of `mgColorArea` */
export const colorArea = cva(
  [
    'mg:group/color-area mg:relative mg:h-40 mg:w-full mg:rounded-lg mg:shadow-xs mg:touch-none',
    'mg:select-none mg:[background:var(--ngp-color-area-background)]',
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

/** Recipe of `mgColorAreaThumb` */
export const colorAreaThumb = cva(
  [
    'mg:group/color-area-thumb mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:absolute mg:bg-transparent mg:size-4',
    'mg:rounded-full mg:border-2 mg:shadow-sm mg:transform-[translate(-50%,-50%)]',
    'mg:before:content-none mg:before:absolute mg:before:top-1/2 mg:before:left-1/2 mg:before:size-11',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-stone-200 mg:dark:border-stone-800',
        primary: 'mg:border-sky-300 mg:dark:border-sky-800',
        accent: 'mg:border-emerald-300 mg:dark:border-emerald-800',
        info: 'mg:border-blue-300 mg:dark:border-blue-800',
        success: 'mg:border-green-300 mg:dark:border-green-800',
        warning: 'mg:border-yellow-300 mg:dark:border-yellow-800',
        danger: 'mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

/** Recipe of `mgColorSlider` */
export const colorSlider = cva(
  [
    'mg:group/color-slider mg:motion-safe:transition mg:relative mg:h-4 mg:w-full mg:touch-none',
    'mg:select-none',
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

/** Recipe of `mgColorSliderTrack` */
export const colorSliderTrack = cva(
  [
    'mg:group/color-slider-track mg:absolute mg:inset-0 mg:rounded-full mg:inset-shadow-sm',
    'mg:[background:var(--ngp-color-slider-background)]',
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

/** Recipe of `mgColorSliderThumb` */
export const colorSliderThumb = cva(
  [
    'mg:group/color-slider-thumb mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:absolute mg:top-1/2 mg:bg-transparent',
    'mg:size-4 mg:rounded-full mg:border-2 mg:shadow-sm mg:transform-[translate(-50%,-50%)]',
    'mg:before:content-none mg:before:absolute mg:before:top-1/2 mg:before:left-1/2 mg:before:size-11',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-stone-200 mg:dark:border-stone-800',
        primary: 'mg:border-sky-300 mg:dark:border-sky-800',
        accent: 'mg:border-emerald-300 mg:dark:border-emerald-800',
        info: 'mg:border-blue-300 mg:dark:border-blue-800',
        success: 'mg:border-green-300 mg:dark:border-green-800',
        warning: 'mg:border-yellow-300 mg:dark:border-yellow-800',
        danger: 'mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

/** Recipe of `mgColorWheel` */
export const colorWheel = cva(
  [
    'mg:group/color-wheel mg:relative mg:aspect-square mg:h-auto mg:w-45 mg:rounded-full mg:shadow-xs',
    'mg:touch-none mg:select-none mg:[background:var(--ngp-color-wheel-background)]',
    'mg:[mask:radial-gradient(farthest-side,transparent_calc(100%_-_--spacing(6.5)),#000_calc(100%_-_--spacing(6.5)))]',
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

/** Recipe of `mgColorWheelThumb` */
export const colorWheelThumb = cva(
  [
    'mg:group/color-wheel-thumb mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:absolute mg:top-1/2 mg:left-1/2',
    'mg:bg-transparent mg:-m-2.25 mg:size-4.5 mg:rounded-full mg:border-2 mg:shadow-sm',
    'mg:transform-[rotate(var(--ngp-color-wheel-hue))_translateY(--spacing(-19.25))]',
    'mg:before:content-none mg:before:absolute mg:before:top-1/2 mg:before:left-1/2 mg:before:size-11',
    'mg:before:transform-[translate(-50%,-50%)]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-stone-200 mg:dark:border-stone-800',
        primary: 'mg:border-sky-300 mg:dark:border-sky-800',
        accent: 'mg:border-emerald-300 mg:dark:border-emerald-800',
        info: 'mg:border-blue-300 mg:dark:border-blue-800',
        success: 'mg:border-green-300 mg:dark:border-green-800',
        warning: 'mg:border-yellow-300 mg:dark:border-yellow-800',
        danger: 'mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

/** Recipe of `mgColorSwatch` */
export const colorSwatch = cva(
  [
    'mg:group/color-swatch mg:size-8.5 mg:shrink-0 mg:rounded-lg mg:shadow-md',
    'mg:[background:var(--ngp-color-swatch-color)]',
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

/** Recipe of `mgColorSwatchPicker` */
export const colorSwatchPicker = cva(
  [
    'mg:group/color-swatch-picker mg:flex mg:flex-wrap mg:items-center mg:justify-center mg:gap-3',
    'mg:w-full mg:max-w-60 mg:p-3 mg:rounded-lg mg:data-[orientation=horizontal]:flex-row',
    'mg:data-[orientation=vertical]:flex-col',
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

/** Recipe of `mgColorSwatchPickerItem` */
export const colorSwatchPickerItem = cva(
  [
    'mg:group/color-swatch-picker-item mg:size-8.5 mg:shrink-0 mg:rounded-lg mg:shadow-md',
    'mg:cursor-pointer mg:[background:var(--ngp-color-swatch-color)] mg:data-selected:border-2',
    'mg:data-selected:border-stone-200 mg:dark:data-selected:border-stone-800',
    'mg:data-selected:scale-98',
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

export type ColorPickerVariants = VariantProps<typeof colorPicker>;
export type ColorPickerVariant = NonNullable<ColorPickerVariants['variant']>;
