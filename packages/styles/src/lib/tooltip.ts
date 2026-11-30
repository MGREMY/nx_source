import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgTooltip` */
export const tooltip = cva([
  'mg:group/tooltip mg:absolute mg:max-w-64 mg:px-3 mg:py-3 mg:rounded-lg mg:bg-stone-900',
  'mg:dark:bg-stone-50 mg:text-stone-50 mg:dark:text-stone-900 mg:text-xs',
  'mg:origin-(--ngp-tooltip-transform-origin) mg:animate-show mg:[--mg-show-y:--spacing(-2)]',
  'mg:[--mg-show-scale:0.9] mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)]',
  'mg:data-exit:[--mg-show-scale:0.9]',
]);

/** Recipe of `mgTooltipArrow` */
export const tooltipArrow = cva([
  'mg:group/tooltip-arrow mg:absolute mg:rotate-45 mg:pointer-events-none mg:h-2 mg:w-2',
  'mg:rounded-xs mg:bg-stone-900 mg:dark:bg-stone-50 mg:data-[placement=top]:top-[calc(100%-5px)]',
  'mg:data-[placement=bottom]:bottom-[calc(100%-5px)]',
]);
