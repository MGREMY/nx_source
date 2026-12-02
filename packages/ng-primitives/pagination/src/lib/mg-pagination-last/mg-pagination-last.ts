import { MgPagination } from '../mg-pagination/mg-pagination';

import { paginationLast } from '@mgremy/styles';
import {
  injectPaginationLastState,
  NgpPaginationLast,
  providePaginationLastState,
} from 'ng-primitives/pagination';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgPaginationLast]',
  providers: [providePaginationLastState()],
  host: {
    'data-mg-slot': 'pagination-last',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPaginationLast,
      inputs: ['ngpPaginationLastDisabled:mgPaginationLastdisabled'],
    },
  ],
  exportAs: 'mgPaginationLast',
})
export class MgPaginationLast {
  private readonly _pagination = inject(MgPagination);
  readonly state = injectPaginationLastState();

  /** Variant of the pagination: the part follows it */
  readonly variant = this._pagination.variant;

  protected readonly classes = computed(() => paginationLast({ variant: this.variant() }));
}
