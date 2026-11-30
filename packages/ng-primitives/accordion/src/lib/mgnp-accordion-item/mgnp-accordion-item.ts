import { MgnpAccordion, MgnpAccordionCva } from '../mgnp-accordion/mgnp-accordion';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectAccordionItemState,
  NgpAccordionItem,
  provideAccordionItemState,
} from 'ng-primitives/accordion';

import { Directive, inject } from '@angular/core';

export type MgnpAccordionItemCva = MgnpAccordionCva;

export const [
  mgnpAccordionItemVariants,
  provideMgnpAccordionItemConfig,
  injectMgnpAccordionItemConfig,
] = createMgnpComponent<MgnpAccordionItemCva>('accordion-item', {
  variant: 'default',
  orientation: 'vertical',
});

@Directive({
  selector: '[mgnpAccordionItem]',
  providers: [provideAccordionItemState()],
  hostDirectives: [
    {
      directive: NgpAccordionItem,
      inputs: [
        'ngpAccordionItemValue:mgnpAccordionItemValue',
        'ngpAccordionItemDisabled:mgnpAccordionItemDisabled',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpAccordionItem',
})
export class MgnpAccordionItem {
  private readonly _accordion = inject(MgnpAccordion);

  readonly config = injectMgnpAccordionItemConfig();
  readonly state = injectAccordionItemState();

  readonly variant = this._accordion.variant;
  readonly orientation = this._accordion.orientation;

  constructor() {
    classes(() =>
      mgnpAccordionItemVariants({
        variant: this.variant(),
        orientation: this.orientation(),
      })
    );
  }
}
