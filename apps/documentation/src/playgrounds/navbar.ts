import { THEME_SERVICE } from '@mgremy/core';
import { MgNavbar, MgNavbarConfig, MgNavbarContent, MgNavbarItem } from '@mgremy/ng-primitives-extended/navbar';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroBars4, heroMoon, heroSun } from '@ng-icons/heroicons/outline';

import { Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgNavbar';

@Component({
  imports: [MgNavbar, MgNavbarContent, MgNavbarItem, NgIcon, RouterLink, RouterLinkActive],
  template: `
    <section class="w-full">
      <nav mgNavbar [variant]="variant()" [isAlwaysOpen]="isAlwaysOpen()">
        <button class="inline-flex items-center cursor-pointer">
          <ng-icon name="heroBars4" class="md:hidden!" (click)="navbarContent.toggle()" />
        </button>
        <button class="inline-flex items-center cursor-pointer" (click)="_themeService.toggle()">
          <ng-icon name="heroSun" class="dark:hidden! inline-block!" />
          <ng-icon name="heroMoon" class="hidden! dark:inline-block!" />
        </button>
        <a class="cursor-pointer" [routerLink]="['/']">
          <span class="sr-only">Brand</span>
          <span class="text-xl md:text-2xl font-semibold whitespace-nowrap">my site</span>
        </a>
        <div mgNavbarContent #navbarContent="mgNavbarContent">
          <ul>
            <li>
              <a
                mgNavbarItem
                [routerLink]="['/', 'documentation', 'ng-primitives', 'extended', 'navbar']"
                routerLinkActive
                [routerLinkActiveOptions]="{ exact: true }"
                ariaCurrentWhenActive="page">
                Navbar
              </a>
            </li>
            <li>
              <a
                mgNavbarItem
                [routerLink]="['/']"
                routerLinkActive
                [routerLinkActiveOptions]="{ exact: true }"
                ariaCurrentWhenActive="page">
                Home
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </section>
  `,
  providers: [provideIcons({ heroBars4, heroSun, heroMoon })],
})
export default class Navbar {
  readonly variant = input<MgNavbarConfig['variant']>('default');
  readonly isAlwaysOpen = input(false);

  protected readonly _themeService = inject(THEME_SERVICE);
}
