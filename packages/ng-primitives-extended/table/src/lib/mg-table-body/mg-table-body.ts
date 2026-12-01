import { MgTable } from '../mg-table/mg-table';

import { tableBody } from '@mgremy/styles';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

@Component({
  selector: 'mg-table-body, tr[mgTableBody]',
  imports: [],
  template: '<ng-content />',
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
  },
})
export class MgTableBody {
  private readonly _table = inject(MgTable);

  /** Variant of the table: the part follows it */
  readonly variant = this._table.variant;

  protected readonly classes = computed(() => tableBody({ variant: this.variant() }));
}
