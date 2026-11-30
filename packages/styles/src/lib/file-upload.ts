import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgFileUpload` */
export const fileUpload = cva(
  [
    'mg:group/file-upload mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:inline-block mg:cursor-pointer mg:px-8',
    'mg:py-4 mg:rounded-lg mg:border mg:border-dashed',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        primary: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-sky-300 mg:dark:border-sky-800',
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-emerald-300 mg:dark:border-emerald-800',
        ],
        info: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-blue-300 mg:dark:border-blue-800',
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-green-300 mg:dark:border-green-800',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-yellow-300 mg:dark:border-yellow-800',
        ],
        danger: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

/** Recipe of `mgFileDropzone` */
export const fileDropzone = cva(
  [
    'mg:group/file-dropzone mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:inline-block mg:px-8 mg:py-4',
    'mg:rounded-lg mg:border mg:border-dashed',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
        primary: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-sky-300 mg:dark:border-sky-800',
        accent: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-emerald-300 mg:dark:border-emerald-800',
        ],
        info: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-blue-300 mg:dark:border-blue-800',
        success: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-green-300 mg:dark:border-green-800',
        ],
        warning: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-yellow-300 mg:dark:border-yellow-800',
        ],
        danger: 'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-red-300 mg:dark:border-red-800',
      },
    },
  }
);

export type FileUploadVariants = VariantProps<typeof fileUpload>;
export type FileUploadVariant = NonNullable<FileUploadVariants['variant']>;
export type FileDropzoneVariants = VariantProps<typeof fileDropzone>;
export type FileDropzoneVariant = NonNullable<FileDropzoneVariants['variant']>;
