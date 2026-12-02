import { createMgConfig } from '@mgremy/ng-primitives';
import { formField, type FormFieldVariant } from '@mgremy/styles';
import {
  injectFormFieldState,
  NgpFormField,
  provideFormFieldState,
} from 'ng-primitives/form-field';

import { computed, Directive, input } from '@angular/core';

export type MgFormFieldConfig = {
  variant: FormFieldVariant;
};

export const [provideMgFormFieldConfig, injectMgFormFieldConfig] =
  createMgConfig<MgFormFieldConfig>('form-field', { variant: 'default' });

@Directive({
  selector: '[mgFormField]',
  providers: [provideFormFieldState()],
  host: {
    'data-mg-slot': 'form-field',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpFormField],
  exportAs: 'mgFormField',
})
export class MgFormField {
  readonly config = injectMgFormFieldConfig();
  readonly state = injectFormFieldState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<FormFieldVariant>(this.config.variant);

  protected readonly classes = computed(() => formField({ variant: this.variant() }));
}
