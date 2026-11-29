import { MgnpPagination, MgnpPaginationCva } from '../mgnp-pagination/mgnp-pagination';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectPaginationLastState,
  NgpPaginationLast,
  providePaginationLastState,
} from 'ng-primitives/pagination';

import { Directive, inject } from '@angular/core';

export type MgnpPaginationLastCva = MgnpPaginationCva;

export const [
  mgnpPaginationLastVariants,
  provideMgnpPaginationLastConfig,
  injectMgnpPaginationLastConfig,
] = createMgnpComponent<MgnpPaginationLastCva>('pagination-last', { variant: 'default' });

@Directive({
  selector: '[mgnpPaginationLast]',
  providers: [providePaginationLastState()],
  hostDirectives: [
    {
      directive: NgpPaginationLast,
      inputs: ['ngpPaginationLastDisabled:mgnpPaginationLastdisabled'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPaginationLast',
})
export class MgnpPaginationLast {
  private readonly _pagination = inject(MgnpPagination);

  readonly config = injectMgnpPaginationLastConfig();
  readonly state = injectPaginationLastState();

  readonly variant = this._pagination.variant;

  constructor() {
    classes(() => mgnpPaginationLastVariants({ variant: this.variant() }));
  }
}
