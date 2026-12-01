import { MgTable } from '../mg-table/mg-table';

import { tableFooter } from '@mgremy/styles';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

@Component({
  selector: 'mg-table-footer, tr[mgTableFooter]',
  imports: [],
  template: '<ng-content />',
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
  },
})
export class MgTableFooter {
  private readonly _table = inject(MgTable);

  /** Variant of the table: the part follows it */
  readonly variant = this._table.variant;

  protected readonly classes = computed(() => tableFooter({ variant: this.variant() }));
}
