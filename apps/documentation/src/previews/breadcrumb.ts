import {
  MgBreadcrumb,
  MgBreadcrumbConfig,
  MgBreadcrumbEllipsis,
  MgBreadcrumbItem,
  MgBreadcrumbLink,
  MgBreadcrumbList,
  MgBreadcrumbPage,
  MgBreadcrumbSeparator,
} from '@mgremy/ng-primitives/breadcrumb';
import { MgMenu, MgMenuItem, MgMenuTrigger } from '@mgremy/ng-primitives/menu';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronRight, heroEllipsisHorizontal } from '@ng-icons/heroicons/outline';

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    MgBreadcrumb,
    MgBreadcrumbEllipsis,
    MgBreadcrumbItem,
    MgBreadcrumbLink,
    MgBreadcrumbList,
    MgBreadcrumbPage,
    MgBreadcrumbSeparator,
    MgMenu,
    MgMenuItem,
    MgMenuTrigger,
    NgIcon,
    RouterLink,
  ],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <nav aria-label="Breadcrumb" mgBreadcrumb [variant]="variant">
          <ol mgBreadcrumbList>
            <li mgBreadcrumbItem>
              <a mgBreadcrumbLink [routerLink]="['/']">Home</a>
            </li>

            <li mgBreadcrumbSeparator aria-hidden="true">
              <ng-icon name="heroChevronRight" />
            </li>

            <li mgBreadcrumbItem>
              <button [mgMenuTrigger]="breadcrumbMenu" type="button" aria-label="Toggle breadcrumb menu">
                <span mgBreadcrumbEllipsis>
                  <ng-icon name="heroEllipsisHorizontal" />
                </span>
              </button>

              <ng-template #breadcrumbMenu>
                <div mgMenu>
                  <button mgMenuItem>Some</button>
                  <button mgMenuItem>Other</button>
                  <button mgMenuItem>Options</button>
                  <button mgMenuItem>Or</button>
                  <button mgMenuItem>Actions</button>
                </div>
              </ng-template>
            </li>

            <li mgBreadcrumbSeparator aria-hidden="true">
              <ng-icon name="heroChevronRight" />
            </li>

            <li mgBreadcrumbItem>
              <span>Components</span>
            </li>

            <li mgBreadcrumbSeparator aria-hidden="true">
              <ng-icon name="heroChevronRight" />
            </li>

            <li mgBreadcrumbItem>
              <a mgBreadcrumbPage [routerLink]="['/', 'components', 'breadcrumb']">Breadcrumb</a>
            </li>
          </ol>
        </nav>
      }
    </div>
  `,
  providers: [provideIcons({ heroChevronRight, heroEllipsisHorizontal })],
})
export default class Breadcrumb {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgBreadcrumbConfig['variant'][];
}
