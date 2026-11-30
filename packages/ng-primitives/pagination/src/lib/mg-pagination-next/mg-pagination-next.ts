import { MgPagination } from '../mg-pagination/mg-pagination';

import { paginationNext } from '@mgremy/styles';
import {
  injectPaginationNextState,
  NgpPaginationNext,
  providePaginationNextState,
} from 'ng-primitives/pagination';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgPaginationNext]',
  providers: [providePaginationNextState()],
  host: {
    'data-mg-slot': 'pagination-next',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPaginationNext,
      inputs: ['ngpPaginationNextDisabled:mgPaginationNextDisabled'],
    },
  ],
  exportAs: 'mgPaginationNext',
})
export class MgPaginationNext {
  private readonly _pagination = inject(MgPagination);
  readonly state = injectPaginationNextState();

  /** Variant of the pagination: the part follows it */
  readonly variant = this._pagination.variant;

  protected readonly classes = computed(() => paginationNext({ variant: this.variant() }));
}
