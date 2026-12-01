import {
  MgTable,
  MgTableBody,
  MgTableConfig,
  MgTableFooter,
  MgTableHeader,
} from '@mgremy/ng-primitives-extended/table';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgTable';

@Component({
  imports: [MgTable, MgTableHeader, MgTableBody, MgTableFooter],
  template: `
    <mg-table [variant]="variant()" [tableHeader]="header" [tableBody]="body" [tableFooter]="footer" [data]="data">
      <ng-template #header>
        <tr mgTableHeader>
          <th scope="col"><span>Name</span></th>
          <th scope="col"><span>Quantity</span></th>
          <th scope="col"><span>Price</span></th>
        </tr>
      </ng-template>

      <ng-template #body let-record>
        <tr mgTableBody>
          <td>{{ record.name }}</td>
          <td>{{ record.qty }}</td>
          <td>{{ record.price }}</td>
        </tr>
      </ng-template>

      <ng-template #footer>
        <tr mgTableFooter>
          <td>This is a footer value</td>
        </tr>
      </ng-template>
    </mg-table>
  `,
})
export default class Table {
  readonly variant = input<MgTableConfig['variant']>('default');

  data = Array.from({ length: 5 }, (_, i) => i++).map((x) => ({
    name: `Product ${x}`,
    qty: x,
    price: x * x,
  }));
}
