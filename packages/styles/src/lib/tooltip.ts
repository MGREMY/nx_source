import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgTooltip` */
export const tooltip = cva([
  'mg:group/tooltip mg:absolute mg:w-fit mg:max-w-64 mg:rounded-md mg:px-3 mg:py-1.5 mg:text-xs mg:text-balance',
  'mg:bg-neutral-900 mg:text-neutral-50 mg:dark:bg-neutral-100 mg:dark:text-neutral-900',
  'mg:origin-(--ngp-tooltip-transform-origin) mg:animate-show mg:[--mg-show-y:--spacing(-2)]',
  'mg:[--mg-show-scale:0.95] mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)]',
  'mg:data-exit:[--mg-show-scale:0.95]',
]);

/** Recipe of `mgTooltipArrow` */
export const tooltipArrow = cva([
  'mg:group/tooltip-arrow mg:pointer-events-none mg:absolute mg:h-2 mg:w-2 mg:rotate-45',
  'mg:rounded-[2px] mg:bg-neutral-900 mg:data-[placement=top]:top-[calc(100%-5px)] mg:dark:bg-neutral-100',
  'mg:data-[placement=bottom]:bottom-[calc(100%-5px)]',
]);
