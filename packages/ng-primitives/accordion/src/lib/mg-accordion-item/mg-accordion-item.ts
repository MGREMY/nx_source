import { MgAccordion } from '../mg-accordion/mg-accordion';

import { accordionItem } from '@mgremy/styles';
import {
  injectAccordionItemState,
  NgpAccordionItem,
  provideAccordionItemState,
} from 'ng-primitives/accordion';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgAccordionItem]',
  providers: [provideAccordionItemState()],
  host: {
    'data-mg-slot': 'accordion-item',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpAccordionItem,
      inputs: [
        'ngpAccordionItemValue:mgAccordionItemValue',
        'ngpAccordionItemDisabled:mgAccordionItemDisabled',
      ],
    },
  ],
  exportAs: 'mgAccordionItem',
})
export class MgAccordionItem {
  private readonly _accordion = inject(MgAccordion);

  readonly state = injectAccordionItemState();

  /** Variant of the accordion: the parts follow it, they do not declare their own */
  readonly variant = this._accordion.variant;

  protected readonly classes = computed(() => accordionItem({ variant: this.variant() }));
}
