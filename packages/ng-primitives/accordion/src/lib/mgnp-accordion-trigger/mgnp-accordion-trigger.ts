import {
  MgnpAccordionItem,
  MgnpAccordionItemCva,
} from '../mgnp-accordion-item/mgnp-accordion-item';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectAccordionTriggerState,
  NgpAccordionTrigger,
  provideAccordionTriggerState,
} from 'ng-primitives/accordion';

import { Directive, inject } from '@angular/core';

export type MgnpAccordionTriggerCva = MgnpAccordionItemCva;

export const [
  mgnpAccordionTriggerVariants,
  provideMgnpAccordionTriggerConfig,
  injectMgnpAccordionTriggerConfig,
] = createMgnpComponent<MgnpAccordionTriggerCva>('accordion-trigger', {
  variant: 'default',
  orientation: 'vertical',
});

@Directive({
  selector: '[mgnpAccordionTrigger]',
  providers: [provideAccordionTriggerState()],
  hostDirectives: [
    {
      directive: NgpAccordionTrigger,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpAccordionTrigger',
})
export class MgnpAccordionTrigger {
  private readonly _accordionItem = inject(MgnpAccordionItem);

  readonly config = injectMgnpAccordionTriggerConfig();
  readonly state = injectAccordionTriggerState();

  readonly variant = this._accordionItem.variant;
  readonly orientation = this._accordionItem.orientation;

  constructor() {
    classes(() =>
      mgnpAccordionTriggerVariants({
        variant: this.variant(),
        orientation: this.orientation(),
      })
    );
  }
}
