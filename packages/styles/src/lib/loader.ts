import { cva } from 'class-variance-authority';

/** Recipe of `mg-loader`: styles the spinner (`svg`) of its template */
export const loader = cva([
  'mg:group/loader mg:mx-auto mg:self-center',
  'mg:[&_svg]:size-8 mg:[&_svg]:animate-spin mg:[&_svg]:fill-sky-300',
]);
