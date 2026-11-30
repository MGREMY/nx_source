import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgPassword` */
export const password = cva('mg:group/password mg:relative mg:block mg:w-full');

/** Recipe of `mgPasswordToggle` */
export const passwordToggle = cva([
  'mg:group/password-toggle mg:absolute mg:top-px mg:right-px mg:h-[calc(100%-2px)]',
]);
