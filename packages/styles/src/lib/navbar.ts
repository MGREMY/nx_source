import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgNavbar` */
export const navbar = cva(
  [
    'mg:group/navbar mg:flex mg:flex-wrap mg:items-center mg:gap-8 mg:mx-auto mg:p-4 mg:max-w-[100vw]',
    'mg:border-b',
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

/** Recipe of `mgNavbarContent` */
export const navbarContent = cva(
  [
    'mg:group/navbar-content mg:flex-col mg:items-center mg:justify-end',
    'mg:data-[mg-navbar-content-is-always-open]:flex',
    'mg:data-[mg-navbar-content-is-always-open]:flex-1',
    'mg:data-[mg-navbar-content-is-always-open]:flex-row',
    'mg:data-[mg-navbar-content-is-always-open]:[&_ul]:flex',
    'mg:data-[mg-navbar-content-is-always-open]:[&_ul]:flex-row',
    'mg:data-[mg-navbar-content-is-always-open]:[&_ul]:gap-4',
    'mg:data-[mg-navbar-content-is-always-open]:[&_ul]:mx-4',
    'mg:data-[mg-navbar-content-is-always-open]:[&_ul]:mt-0 mg:md:flex mg:md:flex-1 mg:md:flex-row',
    'mg:md:[&_ul]:flex mg:md:[&_ul]:flex-row mg:md:[&_ul]:gap-4 mg:md:[&_ul]:mx-4 mg:md:[&_ul]:mt-0',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:flex',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:basis-full',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:order-last',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:box-border',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:rounded-lg',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:animate-show',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[--mg-show-y:--spacing(-2)]',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[--mg-show-scale:0.9]',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:flex',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:flex-col',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:gap-2',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:w-full',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:p-4',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:rounded-lg',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:font-medium',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-exit]:hidden',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:not-data-[mg-navbar-content-is-always-open]:max-md:[&_ul]:bg-stone-50',
          'mg:dark:not-data-[mg-navbar-content-is-always-open]:max-md:[&_ul]:bg-stone-900',
        ],
      },
    },
  }
);

/** Recipe of `mgNavbarItem` */
export const navbarItem = cva('mg:group/navbar-item mg:cursor-pointer', {
  variants: {
    variant: {
      default: 'mg:text-black mg:dark:text-white mg:aria-[current=page]:text-sky-300',
    },
  },
});

export type NavbarVariants = VariantProps<typeof navbar>;
export type NavbarVariant = NonNullable<NavbarVariants['variant']>;
