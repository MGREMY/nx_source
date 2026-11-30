import { MgnpTable, MgnpTableCva } from '../mgnp-table/mgnp-table';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

export type MgnpTableHeaderCva = MgnpTableCva;

export const [mgnpTableHeaderVariants, provideMgnpTableHeaderConfig, injectMgnpTableHeaderConfig] =
  createMgnpComponent<MgnpTableHeaderCva>('table-header', { variant: 'default' });

@Component({
  selector: 'mgnp-table-header, tr[mgnpTableHeader]',
  imports: [],
  template: '<ng-content />',
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MgnpTableHeader {
  private readonly _table = inject(MgnpTable);

  readonly config = injectMgnpTableHeaderConfig();

  readonly variant = this._table.variant;

  constructor() {
    classes(() => mgnpTableHeaderVariants({ variant: this.variant() }));
  }
}
