import { cva, type VariantProps } from 'class-variance-authority';

/**
 * Recipe of `mgToast`. ng-primitives positions and stacks the toasts with data attributes (`data-position-x`,
 * `data-position-y`, `data-expanded`, `data-front`, `data-swiping`...) and variables (`--ngp-toast-gap`,
 * `--ngp-toast-offset`, `--ngp-toasts-before`, `--ngp-toast-swipe-*`...). The toast moves with `--mg-toast-y`.
 */
export const toast = cva(
  [
    'mg:group/toast mg:absolute mg:z-(--ngp-toast-z-index) mg:box-border mg:inline-flex mg:h-fit mg:w-80 mg:md:w-96',
    'mg:touch-none mg:items-center mg:justify-between mg:gap-3 mg:rounded-lg mg:p-4 mg:text-sm mg:shadow-lg mg:ring-1',
    'mg:transform-(--mg-toast-y)',
    // Entry and exit
    'mg:data-enter:animate-show mg:data-enter:opacity-100 mg:data-enter:[--mg-toast-y:translateY(0)]',
    'mg:data-enter:[--mg-show-scale:0.95] mg:data-enter:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:translate-y-full mg:data-exit:opacity-0',
    'mg:data-exit:[--mg-toast-y:translateY(calc(calc(var(--mg-toast-lift)*var(--ngp-toast-gap))*-1))]',
    'mg:data-[visible=false]:pointer-events-none mg:data-[visible=false]:opacity-0',
    // Position
    'mg:data-[position-x=end]:right-0 mg:data-[position-x=start]:left-0',
    'mg:data-[position-y=top]:top-0 mg:data-[position-y=top]:[--mg-toast-lift:1]',
    'mg:data-[position-y=bottom]:bottom-0 mg:data-[position-y=bottom]:[--mg-toast-lift:-1]',
    'mg:[--mg-toast-lift-amount:calc(var(--mg-toast-lift)*var(--ngp-toast-gap))]',
    // Expanded stack: an invisible area fills the gap between the toasts, so that the stack stays expanded
    'mg:data-[expanded=true]:h-auto',
    'mg:data-[expanded=true]:[--mg-toast-y:translateY(calc(var(--mg-toast-lift)*var(--ngp-toast-offset)))]',
    "mg:data-[expanded=true]:after:absolute mg:data-[expanded=true]:after:content-['']",
    'mg:data-[expanded=true]:after:bottom-full mg:data-[expanded=true]:after:left-0',
    'mg:data-[expanded=true]:after:h-[calc(var(--ngp-toast-gap)+1px)] mg:data-[expanded=true]:after:w-full',
    // Collapsed stack: the toasts behind the front one are shifted and scaled down
    'mg:data-[expanded=false]:data-[front=false]:h-(--ngp-toast-front-height)',
    'mg:data-[expanded=false]:data-[front=false]:[--mg-toast-scale:calc(1-var(--ngp-toasts-before)*0.05)]',
    'mg:data-[expanded=false]:data-[front=false]:[--mg-toast-y:translateY(calc(var(--mg-toast-lift-amount)*var(--ngp-toasts-before)))_scale(var(--mg-toast-scale))]',
    // Swipe: follows the pointer and fades out from 45px to 100px
    'mg:data-[swiping=true]:transform-[var(--mg-toast-y)_translateY(var(--ngp-toast-swipe-amount-y,0))_translateX(var(--ngp-toast-swipe-amount-x,0))]',
    'mg:data-[swiping=true]:data-[swipe-direction=left]:opacity-[calc(1-clamp(0,((-1*var(--ngp-toast-swipe-x,0px))-45)/55,1))]',
    'mg:data-[swiping=true]:data-[swipe-direction=right]:opacity-[calc(1-clamp(0,(var(--ngp-toast-swipe-x,0px)-45)/55,1))]',
    'mg:data-[swiping=true]:data-[swipe-direction=top]:opacity-[calc(1-clamp(0,((-1*var(--ngp-toast-swipe-y,0px))-45)/55,1))]',
    'mg:data-[swiping=true]:data-[swipe-direction=bottom]:opacity-[calc(1-clamp(0,(var(--ngp-toast-swipe-y,0px)-45)/55,1))]',
  ],
  {
    variants: {
      variant: {
        default:
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100 mg:dark:ring-white/10',
      },
    },
  }
);

export type ToastVariants = VariantProps<typeof toast>;
export type ToastVariant = NonNullable<ToastVariants['variant']>;
