import { MgnpPagination, MgnpPaginationCva } from '../mgnp-pagination/mgnp-pagination';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectPaginationPreviousState,
  NgpPaginationPrevious,
  providePaginationPreviousState,
} from 'ng-primitives/pagination';

import { Directive, inject } from '@angular/core';

export type MgnpPaginationPreviousCva = MgnpPaginationCva;

export const [
  mgnpPaginationPreviousVariants,
  provideMgnpPaginationPreviousConfig,
  injectMgnpPaginationPreviousConfig,
] = createMgnpComponent<MgnpPaginationPreviousCva>('pagination-previous', { variant: 'default' });

@Directive({
  selector: '[mgnpPaginationPrevious]',
  providers: [providePaginationPreviousState()],
  hostDirectives: [
    {
      directive: NgpPaginationPrevious,
      inputs: ['ngpPaginationPreviousDisabled:mgnpPaginationPreviousDisabled'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPaginationPrevious',
})
export class MgnpPaginationPrevious {
  private readonly _pagination = inject(MgnpPagination);

  readonly config = injectMgnpPaginationPreviousConfig();
  readonly state = injectPaginationPreviousState();

  readonly variant = this._pagination.variant;

  constructor() {
    classes(() => mgnpPaginationPreviousVariants({ variant: this.variant() }));
  }
}
