import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgMenu` */
export const menu = cva(
  [
    'mg:group/menu mg:fixed mg:flex mg:w-max mg:min-w-32 mg:flex-col mg:rounded-lg mg:p-1 mg:shadow-md mg:ring-1',
    'mg:origin-(--ngp-menu-transform-origin) mg:data-enter:animate-show',
    'mg:data-enter:[--mg-show-scale:0.95] mg:data-enter:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:[--mg-show-scale:0.95]',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-white mg:text-neutral-900 mg:ring-black/10 mg:dark:bg-neutral-900 mg:dark:text-neutral-100',
          'mg:dark:ring-white/10',
        ],
      },
    },
  }
);

/** Recipe of `mgMenuItem` */
export const menuItem = cva(
  [
    'mg:group/menu-item mg:relative mg:flex mg:cursor-default mg:items-center mg:gap-1.5 mg:rounded-md',
    'mg:px-1.5 mg:py-1 mg:text-start mg:text-sm mg:outline-none mg:select-none',
    'mg:data-disabled:pointer-events-none mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:data-focus-visible:bg-neutral-100 mg:data-hover:bg-neutral-100 mg:data-press:bg-neutral-200',
          'mg:dark:data-focus-visible:bg-neutral-800 mg:dark:data-hover:bg-neutral-800',
          'mg:dark:data-press:bg-neutral-700',
        ],
      },
    },
  }
);

/** Recipe of `mgMenuItemCheckbox` */
export const menuItemCheckbox = cva('mg:group/menu-item-checkbox', {
  variants: {
    variant: {
      default: '',
    },
  },
});

/** Recipe of `mgMenuItemRadioGroup` */
export const menuItemRadioGroup = cva('mg:group/menu-item-radio-group', {
  variants: {
    variant: {
      default: '',
    },
  },
});

/** Recipe of `mgMenuItemRadio` */
export const menuItemRadio = cva('mg:group/menu-item-radio', {
  variants: {
    variant: {
      default: '',
    },
  },
});

/** Recipe of `mgMenuItemIndicator` */
export const menuItemIndicator = cva('mg:group/menu-item-indicator', {
  variants: {
    variant: {
      default: '',
    },
  },
});

/** Recipe of `mgSubmenuTrigger` */
export const submenuTrigger = cva('mg:group/submenu-trigger', {
  variants: {
    variant: {
      default: '',
    },
  },
});

export type MenuVariants = VariantProps<typeof menu>;
export type MenuVariant = NonNullable<MenuVariants['variant']>;
