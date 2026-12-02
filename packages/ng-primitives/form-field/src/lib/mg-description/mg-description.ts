import { MgFormField } from '../mg-form-field/mg-form-field';

import { description } from '@mgremy/styles';
import {
  injectDescriptionState,
  NgpDescription,
  provideDescriptionState,
} from 'ng-primitives/form-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgDescription]',
  providers: [provideDescriptionState()],
  host: {
    'data-mg-slot': 'description',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpDescription],
  exportAs: 'mgDescription',
})
export class MgDescription {
  private readonly _formField = inject(MgFormField);
  readonly state = injectDescriptionState();

  /** Variant of the formField: the part follows it */
  readonly variant = this._formField.variant;

  protected readonly classes = computed(() => description({ variant: this.variant() }));
}
