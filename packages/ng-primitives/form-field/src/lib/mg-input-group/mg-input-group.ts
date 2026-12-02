import { MgFormField } from '../mg-form-field/mg-form-field';

import { inputGroup } from '@mgremy/styles';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgInputGroup]',
  providers: [],
  host: {
    'data-mg-slot': 'input-group',
    '[class]': 'classes()',
  },
  hostDirectives: [],
  exportAs: 'mgInputGroup',
})
export class MgInputGroup {
  private readonly _formField = inject(MgFormField);

  /** Variant of the formField: the part follows it */
  readonly variant = this._formField.variant;

  protected readonly classes = computed(() => inputGroup({ variant: this.variant() }));
}
