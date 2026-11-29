import { MgnpPagination, MgnpPaginationCva } from '../mgnp-pagination/mgnp-pagination';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectPaginationButtonState,
  NgpPaginationButton,
  providePaginationButtonState,
} from 'ng-primitives/pagination';

import { Directive, inject } from '@angular/core';

export type MgnpPaginationButtonCva = MgnpPaginationCva;

export const [
  mgnpPaginationButtonVariants,
  provideMgnpPaginationButtonConfig,
  injectMgnpPaginationButtonConfig,
] = createMgnpComponent<MgnpPaginationButtonCva>('pagination-button', { variant: 'default' });

@Directive({
  selector: '[mgnpPaginationButton]',
  providers: [providePaginationButtonState()],
  hostDirectives: [
    {
      directive: NgpPaginationButton,
      inputs: [
        'ngpPaginationButtonPage:mgnpPaginationButtonPage',
        'ngpPaginationButtonDisabled:mgnpPaginationButtonDisabled',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpPaginationButton',
})
export class MgnpPaginationButton {
  private readonly _pagination = inject(MgnpPagination);

  readonly config = injectMgnpPaginationButtonConfig();
  readonly state = injectPaginationButtonState();

  readonly variant = this._pagination.variant;

  constructor() {
    classes(() => mgnpPaginationButtonVariants({ variant: this.variant() }));
  }
}
