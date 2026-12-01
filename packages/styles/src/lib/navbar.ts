import { cva, type VariantProps } from 'class-variance-authority';

/** Recipe of `mgNavbar` */
export const navbar = cva(
  [
    'mg:group/navbar mg:mx-auto mg:flex mg:h-14 mg:max-w-[100vw] mg:flex-wrap mg:items-center mg:gap-6 mg:px-4 mg:text-sm',
    'mg:border-b',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:border-neutral-200 mg:bg-white mg:dark:border-white/10 mg:dark:bg-neutral-900',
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
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[--mg-show-scale:0.95]',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:flex',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:flex-col',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:gap-2',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:w-full',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:p-4',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:rounded-lg',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:font-medium',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:shadow-md',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:ring-1',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:ring-black/10',
    'mg:dark:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-enter]:[&_ul]:ring-white/10',
    'mg:not-data-[mg-navbar-content-is-always-open]:max-md:data-[mg-navbar-content-exit]:hidden',
  ],
  {
    variants: {
      variant: {
        default: [
          'mg:not-data-[mg-navbar-content-is-always-open]:max-md:[&_ul]:bg-white',
          'mg:dark:not-data-[mg-navbar-content-is-always-open]:max-md:[&_ul]:bg-neutral-900',
        ],
      },
    },
  }
);

/** Recipe of `mgNavbarItem` */
export const navbarItem = cva(
  'mg:group/navbar-item mg:cursor-pointer mg:font-medium mg:transition-colors',
  {
    variants: {
      variant: {
        default: [
          'mg:text-neutral-500 mg:hover:text-neutral-900 mg:aria-[current=page]:text-neutral-900',
          'mg:dark:text-neutral-400 mg:dark:hover:text-neutral-100 mg:dark:aria-[current=page]:text-neutral-100',
        ],
      },
    },
  }
);

export type NavbarVariants = VariantProps<typeof navbar>;
export type NavbarVariant = NonNullable<NavbarVariants['variant']>;
