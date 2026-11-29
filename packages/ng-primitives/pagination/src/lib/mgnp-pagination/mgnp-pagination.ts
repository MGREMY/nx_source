import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor } from '@angular/forms';
import {
  injectPaginationState,
  NgpPagination,
  providePaginationState,
} from 'ng-primitives/pagination';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

export type MgnpPaginationCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpPaginationVariants, provideMgnpPaginationConfig, injectMgnpPaginationConfig] =
  createMgnpComponent<MgnpPaginationCva>('pagination', { variant: 'default' });

@Directive({
  selector: '[mgnpPagination]',
  providers: [providePaginationState(), provideValueAccessor(MgnpPagination)],
  host: {
    '(focusout)': 'onTouched?.()',
  },
  hostDirectives: [
    {
      directive: NgpPagination,
      inputs: [
        'ngpPaginationPage:mgnpPaginationPage',
        'ngpPaginationPageCount:mgnpPaginationPageCount',
        'ngpPaginationDisabled:mgnpPaginationDisabled',
      ],
      outputs: ['ngpPaginationPageChange:mgnpPaginationPageChange'],
    },
  ],
  exportAs: 'mgnpPagination',
})
export class MgnpPagination implements ControlValueAccessor {
  readonly config = injectMgnpPaginationConfig();
  readonly state = injectPaginationState();

  readonly variant = input<MgnpPaginationCva['variant']>(this.config.variant);

  protected onChange?: ChangeFn<number>;
  protected onTouched?: TouchedFn;

  constructor() {
    classes(() => mgnpPaginationVariants({ variant: this.variant() }));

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
