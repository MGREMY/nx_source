import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgColorPicker` */
export const colorPicker = cva(
  [
    'mg:group/color-picker mg:inline-flex mg:w-full mg:max-w-60 mg:flex-col mg:items-center mg:gap-3',
    'mg:rounded-lg mg:p-3 mg:ring-1 mg:ring-black/10 mg:dark:ring-white/10',
  ],
  {
    variants: {
      variant: {
        default: 'mg:bg-white mg:dark:bg-neutral-900',
        primary: 'mg:bg-white mg:dark:bg-neutral-900',
        accent: 'mg:bg-white mg:dark:bg-neutral-900',
        info: 'mg:bg-white mg:dark:bg-neutral-900',
        success: 'mg:bg-white mg:dark:bg-neutral-900',
        warning: 'mg:bg-white mg:dark:bg-neutral-900',
        danger: 'mg:bg-white mg:dark:bg-neutral-900',
      },
    },
  }
);

/** Recipe of `mgColorField` */
export const colorField = cva(
  [
    'mg:group/color-field mg:outline-none mg:focus-visible:ring-3 mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-3',
    'mg:block mg:h-8 mg:w-full mg:px-2.5 mg:text-sm mg:data-focus-visible:ring-neutral-400/50',
    'mg:rounded-lg mg:border mg:bg-white mg:transition-colors',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:text-neutral-900 mg:dark:border-white/15 mg:dark:bg-neutral-900',
          'mg:dark:text-neutral-100',
        ],
        primary: [
          'mg:border-sky-500/40 mg:text-sky-700 mg:dark:bg-neutral-900',
          'mg:dark:text-sky-300',
        ],
        accent: [
          'mg:border-emerald-500/40 mg:dark:bg-neutral-900',
          'mg:text-emerald-700 mg:dark:text-emerald-300',
        ],
        info: [
          'mg:border-blue-500/40 mg:text-blue-700 mg:dark:bg-neutral-900',
          'mg:dark:text-blue-300',
        ],
        success: [
          'mg:border-green-500/40 mg:dark:bg-neutral-900',
          'mg:text-green-700 mg:dark:text-green-300',
        ],
        warning: [
          'mg:border-yellow-500/40 mg:dark:bg-neutral-900',
          'mg:text-yellow-700 mg:dark:text-yellow-300',
        ],
        danger: [
          'mg:border-red-500/40 mg:text-red-700 mg:dark:bg-neutral-900',
          'mg:dark:text-red-300',
        ],
      },
    },
  }
);

/** Recipe of `mgColorArea` */
export const colorArea = cva(
  [
    'mg:group/color-area mg:relative mg:h-40 mg:w-full mg:touch-none mg:rounded-lg mg:ring-1 mg:ring-black/10 mg:dark:ring-white/10',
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
    'mg:group/color-area-thumb mg:outline-none mg:focus-visible:ring-3 mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-3',
    'mg:absolute mg:size-4 mg:bg-transparent mg:data-focus-visible:ring-neutral-400/50',
    'mg:transform-[translate(-50%,-50%)] mg:rounded-full mg:border-2 mg:shadow-md',
    'mg:before:absolute mg:before:top-1/2 mg:before:left-1/2 mg:before:size-11 mg:before:content-none',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-white mg:ring-1 mg:ring-black/10',
        primary: 'mg:border-white mg:ring-1 mg:ring-sky-500/40',
        accent: 'mg:border-white mg:ring-1 mg:ring-emerald-500/40',
        info: 'mg:border-white mg:ring-1 mg:ring-blue-500/40',
        success: 'mg:border-white mg:ring-1 mg:ring-green-500/40',
        warning: 'mg:border-white mg:ring-1 mg:ring-yellow-500/40',
        danger: 'mg:border-white mg:ring-1 mg:ring-red-500/40',
      },
    },
  }
);

/** Recipe of `mgColorSlider` */
export const colorSlider = cva(
  [
    'mg:group/color-slider mg:relative mg:h-4 mg:w-full mg:touch-none mg:motion-safe:transition',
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
    'mg:group/color-slider-thumb mg:outline-none mg:focus-visible:ring-3 mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-3',
    'mg:absolute mg:top-1/2 mg:bg-transparent mg:data-focus-visible:ring-neutral-400/50',
    'mg:size-4 mg:transform-[translate(-50%,-50%)] mg:rounded-full mg:border-2 mg:shadow-md',
    'mg:before:absolute mg:before:top-1/2 mg:before:left-1/2 mg:before:size-11 mg:before:content-none',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-white mg:ring-1 mg:ring-black/10',
        primary: 'mg:border-white mg:ring-1 mg:ring-sky-500/40',
        accent: 'mg:border-white mg:ring-1 mg:ring-emerald-500/40',
        info: 'mg:border-white mg:ring-1 mg:ring-blue-500/40',
        success: 'mg:border-white mg:ring-1 mg:ring-green-500/40',
        warning: 'mg:border-white mg:ring-1 mg:ring-yellow-500/40',
        danger: 'mg:border-white mg:ring-1 mg:ring-red-500/40',
      },
    },
  }
);

/** Recipe of `mgColorWheel` */
export const colorWheel = cva(
  [
    'mg:group/color-wheel mg:relative mg:aspect-square mg:h-auto mg:w-45 mg:rounded-full mg:ring-1 mg:ring-black/10 mg:dark:ring-white/10',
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
    'mg:group/color-wheel-thumb mg:outline-none mg:focus-visible:ring-3 mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-3',
    'mg:absolute mg:top-1/2 mg:left-1/2 mg:data-focus-visible:ring-neutral-400/50',
    'mg:-m-2.25 mg:size-4.5 mg:rounded-full mg:border-2 mg:bg-transparent mg:shadow-md',
    'mg:transform-[rotate(var(--ngp-color-wheel-hue))_translateY(--spacing(-19.25))]',
    'mg:before:absolute mg:before:top-1/2 mg:before:left-1/2 mg:before:size-11 mg:before:content-none',
    'mg:before:transform-[translate(-50%,-50%)]',
  ],
  {
    variants: {
      variant: {
        default: 'mg:border-white mg:ring-1 mg:ring-black/10',
        primary: 'mg:border-white mg:ring-1 mg:ring-sky-500/40',
        accent: 'mg:border-white mg:ring-1 mg:ring-emerald-500/40',
        info: 'mg:border-white mg:ring-1 mg:ring-blue-500/40',
        success: 'mg:border-white mg:ring-1 mg:ring-green-500/40',
        warning: 'mg:border-white mg:ring-1 mg:ring-yellow-500/40',
        danger: 'mg:border-white mg:ring-1 mg:ring-red-500/40',
      },
    },
  }
);

/** Recipe of `mgColorSwatch` */
export const colorSwatch = cva(
  [
    'mg:group/color-swatch mg:size-7 mg:shrink-0 mg:rounded-md mg:ring-1 mg:ring-black/10 mg:dark:ring-white/10',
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
    'mg:w-full mg:max-w-60 mg:rounded-lg mg:p-3 mg:data-[orientation=horizontal]:flex-row',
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
    'mg:group/color-swatch-picker-item mg:size-7 mg:shrink-0 mg:rounded-md mg:ring-1 mg:ring-black/10 mg:dark:ring-white/10',
    'mg:cursor-pointer mg:[background:var(--ngp-color-swatch-color)] mg:data-selected:border-2',
    'mg:data-selected:border-white mg:data-selected:ring-2 mg:data-selected:ring-neutral-900 mg:dark:data-selected:ring-neutral-100',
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
