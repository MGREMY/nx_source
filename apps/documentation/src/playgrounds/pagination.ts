import {
  MgPagination,
  MgPaginationButton,
  MgPaginationConfig,
  MgPaginationFirst,
  MgPaginationLast,
  MgPaginationNext,
  MgPaginationPrevious,
} from '@mgremy/ng-primitives/pagination';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroChevronDoubleLeft,
  heroChevronDoubleRight,
  heroChevronLeft,
  heroChevronRight,
} from '@ng-icons/heroicons/outline';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgPagination';

@Component({
  imports: [
    MgPagination,
    MgPaginationButton,
    MgPaginationFirst,
    MgPaginationPrevious,
    MgPaginationNext,
    MgPaginationLast,
    NgIcon,
  ],
  template: `
    <nav mgPagination [variant]="variant()" mgPaginationPageCount="5" aria-label="Pagination Navigation">
      <ul>
        <li>
          <a mgPaginationFirst aria-label="First Page">
            <ng-icon name="heroChevronDoubleLeft" />
          </a>
        </li>
        <li>
          <a mgPaginationPrevious aria-label="Previous Page">
            <ng-icon name="heroChevronLeft" />
          </a>
        </li>

        <li><a mgPaginationButton mgPaginationButtonPage="1" aria-label="Page 1">1</a></li>
        <li><a mgPaginationButton mgPaginationButtonPage="2" aria-label="Page 2">2</a></li>
        <li><a mgPaginationButton mgPaginationButtonPage="3" aria-label="Page 3">3</a></li>
        <li><a mgPaginationButton mgPaginationButtonPage="4" aria-label="Page 4">4</a></li>
        <li><a mgPaginationButton mgPaginationButtonPage="5" aria-label="Page 5">5</a></li>

        <li>
          <a mgPaginationNext aria-label="Next Page">
            <ng-icon name="heroChevronRight" />
          </a>
        </li>
        <li>
          <a mgPaginationLast aria-label="Last Page">
            <ng-icon name="heroChevronDoubleRight" />
          </a>
        </li>
      </ul>
    </nav>
  `,
  providers: [
    provideIcons({
      heroChevronDoubleLeft,
      heroChevronLeft,
      heroChevronDoubleRight,
      heroChevronRight,
    }),
  ],
})
export default class Pagination {
  readonly variant = input<MgPaginationConfig['variant']>('default');
}
