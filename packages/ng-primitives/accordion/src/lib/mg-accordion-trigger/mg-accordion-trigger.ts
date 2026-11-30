import { MgAccordion } from '../mg-accordion/mg-accordion';

import { accordionTrigger } from '@mgremy/styles';
import {
  injectAccordionTriggerState,
  NgpAccordionTrigger,
  provideAccordionTriggerState,
} from 'ng-primitives/accordion';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgAccordionTrigger]',
  providers: [provideAccordionTriggerState()],
  host: {
    'data-mg-slot': 'accordion-trigger',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpAccordionTrigger],
  exportAs: 'mgAccordionTrigger',
})
export class MgAccordionTrigger {
  private readonly _accordion = inject(MgAccordion);

  readonly state = injectAccordionTriggerState();

  /** Variant of the accordion: the parts follow it, they do not declare their own */
  readonly variant = this._accordion.variant;

  protected readonly classes = computed(() => accordionTrigger({ variant: this.variant() }));
}
