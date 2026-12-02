import { MgPagination } from '../mg-pagination/mg-pagination';

import { paginationFirst } from '@mgremy/styles';
import {
  injectPaginationFirstState,
  NgpPaginationFirst,
  providePaginationFirstState,
} from 'ng-primitives/pagination';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgPaginationFirst]',
  providers: [providePaginationFirstState()],
  host: {
    'data-mg-slot': 'pagination-first',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPaginationFirst,
      inputs: ['ngpPaginationFirstDisabled:mgPaginationFirstDisabled'],
    },
  ],
  exportAs: 'mgPaginationFirst',
})
export class MgPaginationFirst {
  private readonly _pagination = inject(MgPagination);
  readonly state = injectPaginationFirstState();

  /** Variant of the pagination: the part follows it */
  readonly variant = this._pagination.variant;

  protected readonly classes = computed(() => paginationFirst({ variant: this.variant() }));
}
