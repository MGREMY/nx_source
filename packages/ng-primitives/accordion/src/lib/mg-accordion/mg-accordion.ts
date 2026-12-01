import { createMgConfig } from '@mgremy/ng-primitives';
import { accordion, type AccordionVariant } from '@mgremy/styles';
import { injectAccordionState, NgpAccordion, provideAccordionState } from 'ng-primitives/accordion';

import { computed, Directive, input } from '@angular/core';

export type MgAccordionConfig = {
  variant: AccordionVariant;
};

export const [provideMgAccordionConfig, injectMgAccordionConfig] =
  createMgConfig<MgAccordionConfig>('accordion', { variant: 'default' });

/** Root of the accordion: its variant is the default variant of its items, triggers and contents */
@Directive({
  selector: '[mgAccordion]',
  providers: [provideAccordionState()],
  host: {
    'data-mg-slot': 'accordion',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpAccordion,
      inputs: [
        'ngpAccordionType:mgAccordionType',
        'ngpAccordionCollapsible:mgAccordionCollapsible',
        'ngpAccordionValue:mgAccordionValue',
        'ngpAccordionDisabled:mgAccordionDisabled',
        'ngpAccordionOrientation:mgAccordionOrientation',
      ],
      outputs: ['ngpAccordionValueChange:mgAccordionValueChange'],
    },
  ],
  exportAs: 'mgAccordion',
})
export class MgAccordion {
  readonly config = injectMgAccordionConfig();
  readonly state = injectAccordionState();

  /**
   * Color variant of the component and of its parts. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<AccordionVariant>(this.config.variant);

  protected readonly classes = computed(() => accordion({ variant: this.variant() }));
}
