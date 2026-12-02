import { MgAccordion } from '../mg-accordion/mg-accordion';

import { accordionContent } from '@mgremy/styles';
import {
  injectAccordionContentState,
  NgpAccordionContent,
  provideAccordionContentState,
} from 'ng-primitives/accordion';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgAccordionContent]',
  providers: [provideAccordionContentState()],
  host: {
    'data-mg-slot': 'accordion-content',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpAccordionContent],
  exportAs: 'mgAccordionContent',
})
export class MgAccordionContent {
  private readonly _accordion = inject(MgAccordion);

  readonly state = injectAccordionContentState();

  /** Variant of the accordion: the parts follow it, they do not declare their own */
  readonly variant = this._accordion.variant;

  protected readonly classes = computed(() => accordionContent({ variant: this.variant() }));
}
