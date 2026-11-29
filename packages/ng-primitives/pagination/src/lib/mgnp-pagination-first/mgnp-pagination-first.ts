import { MgnpPagination, MgnpPaginationCva } from '../mgnp-pagination/mgnp-pagination';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectPaginationFirstState,
  NgpPaginationFirst,
  providePaginationFirstState,
} from 'ng-primitives/pagination';

export type MgnpPaginationFirstCva = MgnpPaginationCva;

export const [
  mgnpPaginationFirstVariants,
  provideMgnpPaginationFirstConfig,
  injectMgnpPaginationFirstConfig,
] = createMgnpComponent<MgnpPaginationFirstCva>('pagination-first', { variant: 'default' });

@Directive({
  selector: '[mgnpPaginationFirst]',
  providers: [providePaginationFirstState()],
  hostDirectives: [
    {
      directive: NgpPaginationFirst,
      inputs: ['ngpPaginationFirstDisabled:mgnpPaginationFirstDisabled'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPaginationFirst',
})
export class MgnpPaginationFirst {
  private readonly _pagination = inject(MgnpPagination);

  readonly config = injectMgnpPaginationFirstConfig();
  readonly state = injectPaginationFirstState();

  readonly variant = this._pagination.variant;

  constructor() {
    classes(() => mgnpPaginationFirstVariants({ variant: this.variant() }));
  }
}
