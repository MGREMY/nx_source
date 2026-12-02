import { MgPagination } from '../mg-pagination/mg-pagination';

import { paginationButton } from '@mgremy/styles';
import {
  injectPaginationButtonState,
  NgpPaginationButton,
  providePaginationButtonState,
} from 'ng-primitives/pagination';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgPaginationButton]',
  providers: [providePaginationButtonState()],
  host: {
    'data-mg-slot': 'pagination-button',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPaginationButton,
      inputs: [
        'ngpPaginationButtonPage:mgPaginationButtonPage',
        'ngpPaginationButtonDisabled:mgPaginationButtonDisabled',
      ],
    },
  ],
  exportAs: 'mgPaginationButton',
})
export class MgPaginationButton {
  private readonly _pagination = inject(MgPagination);
  readonly state = injectPaginationButtonState();

  /** Variant of the pagination: the part follows it */
  readonly variant = this._pagination.variant;

  protected readonly classes = computed(() => paginationButton({ variant: this.variant() }));
}
