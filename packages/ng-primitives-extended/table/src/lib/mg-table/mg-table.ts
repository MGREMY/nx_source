import { createMgConfig } from '@mgremy/ng-primitives';
import { table, type TableVariant } from '@mgremy/styles';

import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, TemplateRef } from '@angular/core';

export type MgTableConfig = {
  variant: TableVariant;
};

export const [provideMgTableConfig, injectMgTableConfig] = createMgConfig<MgTableConfig>('table', {
  variant: 'default',
});

@Component({
  selector: 'mg-table, table[mgTable]',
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
  host: {
    '[class]': 'classes()',
  },
})
export class MgTable {
  readonly config = injectMgTableConfig();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<TableVariant>(this.config.variant);
  readonly tableHeader = input<TemplateRef<unknown>>();
  readonly tableBody = input<TemplateRef<unknown>>();
  readonly tableFooter = input<TemplateRef<unknown>>();

  readonly data = input<unknown[]>();

  protected readonly classes = computed(() => table({ variant: this.variant() }));
}
