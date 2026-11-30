import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgMenu` */
export const menu = cva(
  [
    'mg:group/menu mg:fixed mg:flex mg:flex-col mg:w-max mg:p-1 mg:rounded-lg mg:border mg:shadow-lg',
    'mg:origin-(--ngp-menu-transform-origin) mg:data-enter:animate-show',
    'mg:data-enter:[--mg-show-y:--spacing(-2)] mg:data-enter:[--mg-show-scale:0.9]',
    'mg:data-exit:animate-hide mg:data-exit:[--mg-show-y:--spacing(-2)]',
    'mg:data-exit:[--mg-show-scale:0.9]',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:bg-stone-50 mg:dark:bg-stone-900 mg:border-stone-200 mg:dark:border-stone-800',
        ],
      },
    },
  }
);

/** Recipe of `mgMenuItem` */
export const menuItem = cva(
  [
    'mg:group/menu-item mg:-outline-offset-1 mg:outline-blue-400 mg:focus-visible:outline',
    'mg:data-focus-visible:outline mg:data-focus:outline mg:text-start mg:cursor-pointer mg:min-w-30',
    'mg:px-3.5 mg:py-1.5 mg:rounded-sm mg:text-sm mg:data-disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:text-black/75 mg:dark:text-white/75 mg:data-hover:bg-gray-400/30 mg:data-hover:text-black',
          'mg:dark:data-hover:text-white mg:data-press:bg-gray-400/50',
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
