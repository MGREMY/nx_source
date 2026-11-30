import { MgPagination } from '../mg-pagination/mg-pagination';

import { paginationPrevious } from '@mgremy/styles';
import {
  injectPaginationPreviousState,
  NgpPaginationPrevious,
  providePaginationPreviousState,
} from 'ng-primitives/pagination';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgPaginationPrevious]',
  providers: [providePaginationPreviousState()],
  host: {
    'data-mg-slot': 'pagination-previous',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPaginationPrevious,
      inputs: ['ngpPaginationPreviousDisabled:mgPaginationPreviousDisabled'],
    },
  ],
  exportAs: 'mgPaginationPrevious',
})
export class MgPaginationPrevious {
  private readonly _pagination = inject(MgPagination);
  readonly state = injectPaginationPreviousState();

  /** Variant of the pagination: the part follows it */
  readonly variant = this._pagination.variant;

  protected readonly classes = computed(() => paginationPrevious({ variant: this.variant() }));
}
