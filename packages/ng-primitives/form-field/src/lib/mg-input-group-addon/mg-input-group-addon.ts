import { MgFormField } from '../mg-form-field/mg-form-field';

import { inputGroupAddon } from '@mgremy/styles';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgInputGroupAddon]',
  providers: [],
  host: {
    'data-mg-slot': 'input-group-addon',
    '[class]': 'classes()',
  },
  hostDirectives: [],
  exportAs: 'mgInputGroupAddon',
})
export class MgInputGroupAddon {
  private readonly _formField = inject(MgFormField);

  /** Variant of the formField: the part follows it */
  readonly variant = this._formField.variant;

  protected readonly classes = computed(() => inputGroupAddon({ variant: this.variant() }));
}
