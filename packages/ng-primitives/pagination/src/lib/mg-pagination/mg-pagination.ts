import { createMgConfig } from '@mgremy/ng-primitives';
import { pagination, type PaginationVariant } from '@mgremy/styles';
import {
  injectPaginationState,
  NgpPagination,
  providePaginationState,
} from 'ng-primitives/pagination';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

import { computed, Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';

export type MgPaginationConfig = {
  variant: PaginationVariant;
};

export const [provideMgPaginationConfig, injectMgPaginationConfig] =
  createMgConfig<MgPaginationConfig>('pagination', { variant: 'default' });

@Directive({
  selector: '[mgPagination]',
  providers: [providePaginationState(), provideValueAccessor(MgPagination)],
  host: {
    'data-mg-slot': 'pagination',
    '[class]': 'classes()',
    '(focusout)': 'onTouched?.()',
  },
  hostDirectives: [
    {
      directive: NgpPagination,
      inputs: [
        'ngpPaginationPage:mgPaginationPage',
        'ngpPaginationPageCount:mgPaginationPageCount',
        'ngpPaginationDisabled:mgPaginationDisabled',
      ],
      outputs: ['ngpPaginationPageChange:mgPaginationPageChange'],
    },
  ],
  exportAs: 'mgPagination',
})
export class MgPagination implements ControlValueAccessor {
  readonly config = injectMgPaginationConfig();
  readonly state = injectPaginationState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<PaginationVariant>(this.config.variant);

  protected readonly classes = computed(() => pagination({ variant: this.variant() }));

  protected onChange?: ChangeFn<number>;
  protected onTouched?: TouchedFn;

  constructor() {
    this.state()
      .pageChange.pipe(takeUntilDestroyed())
      .subscribe((value) => this.onChange?.(value));
  }

  writeValue(value: number): void {
    this.state().page.set(value);
  }

  registerOnChange(fn: ChangeFn<number>): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: TouchedFn): void {
    this.onTouched = fn;
  }

  setDisabledState(value: boolean): void {
    this.state().disabled.set(value);
  }
}
