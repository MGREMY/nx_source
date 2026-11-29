import { MgnpPagination, MgnpPaginationCva } from '../mgnp-pagination/mgnp-pagination';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectPaginationNextState,
  NgpPaginationNext,
  providePaginationNextState,
} from 'ng-primitives/pagination';

import { Directive, inject } from '@angular/core';

export type MgnpPaginationNextCva = MgnpPaginationCva;

export const [
  mgnpPaginationNextVariants,
  provideMgnpPaginationNextConfig,
  injectMgnpPaginationNextConfig,
] = createMgnpComponent<MgnpPaginationNextCva>('pagination-next', { variant: 'default' });

@Directive({
  selector: '[mgnpPaginationNext]',
  providers: [providePaginationNextState()],
  hostDirectives: [
    {
      directive: NgpPaginationNext,
      inputs: ['ngpPaginationNextDisabled:mgnpPaginationNextDisabled'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPaginationNext',
})
export class MgnpPaginationNext {
  private readonly _pagination = inject(MgnpPagination);

  readonly config = injectMgnpPaginationNextConfig();
  readonly state = injectPaginationNextState();

  readonly variant = this._pagination.variant;

  constructor() {
    classes(() => mgnpPaginationNextVariants({ variant: this.variant() }));
  }
}
