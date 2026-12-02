import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgFileUpload` */
export const fileUpload = cva(
  [
    'mg:group/file-upload mg:inline-flex mg:flex-col mg:items-center mg:justify-center mg:gap-1 mg:rounded-lg mg:border',
    'mg:cursor-pointer mg:border-dashed mg:px-6 mg:py-5 mg:text-sm mg:transition-colors mg:outline-none',
    'mg:focus-visible:ring-3 mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50 mg:data-focus-visible:ring-3',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-300 mg:text-neutral-600 mg:dark:border-white/20 mg:dark:text-neutral-400',
          'mg:data-dragover:border-neutral-400 mg:data-dragover:bg-neutral-100 mg:data-hover:bg-neutral-50',
          'mg:dark:data-dragover:bg-white/10 mg:dark:data-hover:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:border-sky-500/40 mg:text-sky-700 mg:dark:text-sky-300',
          'mg:data-dragover:bg-sky-500/10 mg:data-hover:bg-sky-500/5 mg:dark:data-dragover:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:border-emerald-500/40 mg:text-emerald-700 mg:dark:text-emerald-300',
          'mg:data-dragover:bg-emerald-500/10 mg:data-hover:bg-emerald-500/5 mg:dark:data-dragover:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:border-blue-500/40 mg:text-blue-700 mg:dark:text-blue-300',
          'mg:data-dragover:bg-blue-500/10 mg:data-hover:bg-blue-500/5 mg:dark:data-dragover:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:border-green-500/40 mg:text-green-700 mg:dark:text-green-300',
          'mg:data-dragover:bg-green-500/10 mg:data-hover:bg-green-500/5 mg:dark:data-dragover:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:border-yellow-500/40 mg:text-yellow-700 mg:dark:text-yellow-300',
          'mg:data-dragover:bg-yellow-500/10 mg:data-hover:bg-yellow-500/5 mg:dark:data-dragover:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:border-red-500/40 mg:text-red-700 mg:dark:text-red-300',
          'mg:data-dragover:bg-red-500/10 mg:data-hover:bg-red-500/5 mg:dark:data-dragover:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

/** Recipe of `mgFileDropzone` */
export const fileDropzone = cva(
  [
    'mg:group/file-dropzone mg:inline-flex mg:flex-col mg:items-center mg:justify-center mg:gap-1 mg:rounded-lg mg:border',
    'mg:border-dashed mg:px-6 mg:py-5 mg:text-sm mg:transition-colors mg:outline-none',
    'mg:focus-visible:ring-3 mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50 mg:data-focus-visible:ring-3',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-300 mg:text-neutral-600 mg:dark:border-white/20 mg:dark:text-neutral-400',
          'mg:data-dragover:border-neutral-400 mg:data-dragover:bg-neutral-100 mg:data-hover:bg-neutral-50',
          'mg:dark:data-dragover:bg-white/10 mg:dark:data-hover:bg-white/5',
          'mg:focus-visible:ring-neutral-400/50 mg:data-focus-visible:ring-neutral-400/50',
        ],
        primary: [
          'mg:border-sky-500/40 mg:text-sky-700 mg:dark:text-sky-300',
          'mg:data-dragover:bg-sky-500/10 mg:data-hover:bg-sky-500/5 mg:dark:data-dragover:bg-sky-500/20',
          'mg:focus-visible:ring-sky-500/20 mg:data-focus-visible:ring-sky-500/20',
        ],
        accent: [
          'mg:border-emerald-500/40 mg:text-emerald-700 mg:dark:text-emerald-300',
          'mg:data-dragover:bg-emerald-500/10 mg:data-hover:bg-emerald-500/5 mg:dark:data-dragover:bg-emerald-500/20',
          'mg:focus-visible:ring-emerald-500/20 mg:data-focus-visible:ring-emerald-500/20',
        ],
        info: [
          'mg:border-blue-500/40 mg:text-blue-700 mg:dark:text-blue-300',
          'mg:data-dragover:bg-blue-500/10 mg:data-hover:bg-blue-500/5 mg:dark:data-dragover:bg-blue-500/20',
          'mg:focus-visible:ring-blue-500/20 mg:data-focus-visible:ring-blue-500/20',
        ],
        success: [
          'mg:border-green-500/40 mg:text-green-700 mg:dark:text-green-300',
          'mg:data-dragover:bg-green-500/10 mg:data-hover:bg-green-500/5 mg:dark:data-dragover:bg-green-500/20',
          'mg:focus-visible:ring-green-500/20 mg:data-focus-visible:ring-green-500/20',
        ],
        warning: [
          'mg:border-yellow-500/40 mg:text-yellow-700 mg:dark:text-yellow-300',
          'mg:data-dragover:bg-yellow-500/10 mg:data-hover:bg-yellow-500/5 mg:dark:data-dragover:bg-yellow-500/20',
          'mg:focus-visible:ring-yellow-500/20 mg:data-focus-visible:ring-yellow-500/20',
        ],
        danger: [
          'mg:border-red-500/40 mg:text-red-700 mg:dark:text-red-300',
          'mg:data-dragover:bg-red-500/10 mg:data-hover:bg-red-500/5 mg:dark:data-dragover:bg-red-500/20',
          'mg:focus-visible:ring-red-500/20 mg:data-focus-visible:ring-red-500/20',
        ],
      },
    },
  }
);

export type FileUploadVariants = VariantProps<typeof fileUpload>;
export type FileUploadVariant = NonNullable<FileUploadVariants['variant']>;
export type FileDropzoneVariants = VariantProps<typeof fileDropzone>;
export type FileDropzoneVariant = NonNullable<FileDropzoneVariants['variant']>;
