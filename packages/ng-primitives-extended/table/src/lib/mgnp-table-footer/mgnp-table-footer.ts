import { MgnpTable, MgnpTableCva } from '../mgnp-table/mgnp-table';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

export type MgnpTableFooterCva = MgnpTableCva;

export const [mgnpTableFooterVariants, provideMgnpTableFooterConfig, injectMgnpTableFooterConfig] =
  createMgnpComponent<MgnpTableFooterCva>('table-footer', { variant: 'default' });

@Component({
  selector: 'mgnp-table-footer, tr[mgnpTableFooter]',
  imports: [],
  template: '<ng-content />',
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MgnpTableFooter {
  private readonly _table = inject(MgnpTable);

  readonly config = injectMgnpTableFooterConfig();

  readonly variant = this._table.variant;

  constructor() {
    classes(() => mgnpTableFooterVariants({ variant: this.variant() }));
  }
}
