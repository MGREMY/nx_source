import { cva } from 'class-variance-authority';

/** Recipe of `mg-loader`: styles the spinner (`svg`) of its template */
export const loader = cva([
  'mg:group/loader mg:mx-auto mg:self-center',
  'mg:[&_svg]:size-6 mg:[&_svg]:animate-spin mg:[&_svg]:fill-neutral-600 mg:[&_svg]:text-neutral-200',
  'mg:dark:[&_svg]:fill-neutral-300 mg:dark:[&_svg]:text-neutral-800',
]);
