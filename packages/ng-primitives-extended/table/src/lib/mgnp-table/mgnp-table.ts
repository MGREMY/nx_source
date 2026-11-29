import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, TemplateRef } from '@angular/core';

export type MgnpTableCva = {
  variant: 'default';
};

export const [mgnpTableVariants, provideMgnpTableConfig, injectMgnpTableConfig] =
  createMgnpComponent<MgnpTableCva>('table', { variant: 'default' });

@Component({
  selector: 'mgnp-table, table[mgnpTable]',
  imports: [NgTemplateOutlet],
  template: `
    <thead>
      <ng-container [ngTemplateOutlet]="tableHeader()" />
    </thead>
    <tbody>
      @for (item of data(); track $index) {
        <ng-container
          [ngTemplateOutlet]="tableBody()"
          [ngTemplateOutletContext]="{ $implicit: item }" />
      }
    </tbody>
    <tfoot>
      <ng-container [ngTemplateOutlet]="tableFooter()" />
    </tfoot>
  `,
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MgnpTable {
  readonly config = injectMgnpTableConfig();

  readonly variant = input<MgnpTableCva['variant']>(this.config.variant);
  readonly tableHeader = input<TemplateRef<unknown>>();
  readonly tableBody = input<TemplateRef<unknown>>();
  readonly tableFooter = input<TemplateRef<unknown>>();

  readonly data = input<unknown[]>();

  constructor() {
    classes(() => mgnpTableVariants({ variant: this.variant() }));
  }
}
