import { MgnpTable, MgnpTableCva } from '../mgnp-table/mgnp-table';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

export type MgnpTableBodyCva = MgnpTableCva;

export const [mgnpTableBodyVariants, provideMgnpTableBodyConfig, injectMgnpTableBodyConfig] =
  createMgnpComponent<MgnpTableBodyCva>('table-body', { variant: 'default' });

@Component({
  selector: 'mgnp-table-body, tr[mgnpTableBody]',
  imports: [],
  template: '<ng-content />',
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MgnpTableBody {
  private readonly _table = inject(MgnpTable);

  readonly config = injectMgnpTableBodyConfig();

  readonly variant = this._table.variant;

  constructor() {
    classes(() => mgnpTableBodyVariants({ variant: this.variant() }));
  }
}
