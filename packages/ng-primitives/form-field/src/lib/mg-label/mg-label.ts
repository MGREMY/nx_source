import { MgFormField } from '../mg-form-field/mg-form-field';

import { label } from '@mgremy/styles';
import { injectLabelState, NgpLabel, provideLabelState } from 'ng-primitives/form-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgLabel]',
  providers: [provideLabelState()],
  host: {
    'data-mg-slot': 'label',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpLabel],
  exportAs: 'mgLabel',
})
export class MgLabel {
  private readonly _formField = inject(MgFormField);
  readonly state = injectLabelState();

  /** Variant of the formField: the part follows it */
  readonly variant = this._formField.variant;

  protected readonly classes = computed(() => label({ variant: this.variant() }));
}
