import { MgFormField } from '../mg-form-field/mg-form-field';

import { error } from '@mgremy/styles';
import { injectErrorState, NgpError, provideErrorState } from 'ng-primitives/form-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgError]',
  providers: [provideErrorState()],
  host: {
    'data-mg-slot': 'error',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpError,
      inputs: ['ngpErrorValidator:mgErrorValidator'],
    },
  ],
  exportAs: 'mgError',
})
export class MgError {
  private readonly _formField = inject(MgFormField);
  readonly state = injectErrorState();

  /** Variant of the formField: the part follows it */
  readonly variant = this._formField.variant;

  protected readonly classes = computed(() => error({ variant: this.variant() }));
}
