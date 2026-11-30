import {
  MgnpAccordionItem,
  MgnpAccordionItemCva,
} from '../mgnp-accordion-item/mgnp-accordion-item';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectAccordionContentState,
  NgpAccordionContent,
  provideAccordionContentState,
} from 'ng-primitives/accordion';

import { Directive, inject } from '@angular/core';

export type MgnpAccordionContentCva = MgnpAccordionItemCva;

export const [
  mgnpAccordionContentVariants,
  provideMgnpAccordionContentConfig,
  injectMgnpAccordionContentConfig,
] = createMgnpComponent<MgnpAccordionContentCva>('accordion-content', {
  variant: 'default',
  orientation: 'vertical',
});

@Directive({
  selector: '[mgnpAccordionContent]',
  providers: [provideAccordionContentState()],
  hostDirectives: [
    {
      directive: NgpAccordionContent,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpAccordionContent',
})
export class MgnpAccordionContent {
  private readonly _accordionItem = inject(MgnpAccordionItem);

  readonly config = injectMgnpAccordionContentConfig();
  readonly state = injectAccordionContentState();

  readonly variant = this._accordionItem.variant;
  readonly orientation = this._accordionItem.orientation;

  constructor() {
    classes(() =>
      mgnpAccordionContentVariants({
        variant: this.variant(),
        orientation: this.orientation(),
      })
    );
  }
}
