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

import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgBreadcrumb';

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
    <nav aria-label="Breadcrumb" mgBreadcrumb [variant]="variant()">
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
  `,
  providers: [provideIcons({ heroChevronRight, heroEllipsisHorizontal })],
})
export default class Breadcrumb {
  readonly variant = input<MgBreadcrumbConfig['variant']>('default');
}
