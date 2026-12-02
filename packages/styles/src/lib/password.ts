import { cva } from 'class-variance-authority';

/** Recipe of `mgPassword`: leaves room for the toggle in the input */
export const password = cva(
  'mg:group/password mg:relative mg:block mg:w-full mg:*:[[data-mg-slot=input]]:pe-9'
);

/** Recipe of `mgPasswordToggle`: placed at the end of the input */
export const passwordToggle = cva(
  'mg:group/password-toggle mg:absolute mg:inset-y-0.5 mg:end-0.5 mg:h-auto! mg:w-7 mg:rounded-md! mg:px-0!'
);
