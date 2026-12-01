import {
  MgAccordion,
  MgAccordionConfig,
  MgAccordionContent,
  MgAccordionItem,
  MgAccordionTrigger,
} from '@mgremy/ng-primitives/accordion';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronDownMini } from '@ng-icons/heroicons/mini';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgAccordion';

@Component({
  imports: [MgAccordion, MgAccordionContent, MgAccordionItem, MgAccordionTrigger, NgIcon],
  template: `
    <div mgAccordion [variant]="variant()" mgAccordionType="single" mgAccordionCollapsible>
      <div mgAccordionItem #panel1="mgAccordionItem" mgAccordionItemValue="item-1">
        <h3>
          <button mgAccordionTrigger>
            Would you like to learn more?

            <ng-icon [attr.data-open]="panel1.state().open()" name="heroChevronDownMini" />
          </button>
        </h3>
        <div mgAccordionContent>
          <div class="px-4 py-0">If you would like to learn more please reach out to us on GitHub.</div>
        </div>
      </div>

      <div mgAccordionItem #panel2="mgAccordionItem" mgAccordionItemValue="item-2">
        <h3>
          <button mgAccordionTrigger>
            Can I use this in my project?

            <ng-icon [attr.data-open]="panel2.state().open()" name="heroChevronDownMini" />
          </button>
        </h3>
        <div mgAccordionContent>
          <div class="px-4 py-0">Yes, this is open source and you can use it in your project.</div>
        </div>
      </div>
    </div>
  `,
  providers: [provideIcons({ heroChevronDownMini })],
})
export default class Accordion {
  readonly variant = input<MgAccordionConfig['variant']>('default');
}
