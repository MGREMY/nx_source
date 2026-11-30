import { MgAccordionContent } from '../mg-accordion-content/mg-accordion-content';
import { MgAccordionItem } from '../mg-accordion-item/mg-accordion-item';
import { MgAccordionTrigger } from '../mg-accordion-trigger/mg-accordion-trigger';
import { MgAccordion } from './mg-accordion';

import { accordionContent, accordionItem, accordionTrigger } from '@mgremy/styles';

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Component({
  imports: [MgAccordion, MgAccordionItem, MgAccordionTrigger, MgAccordionContent],
  template: `<div
    mgAccordion
    mgAccordionType="single"
    class="app-class">
    <div
      mgAccordionItem
      mgAccordionItemValue="item-1">
      <h3><button mgAccordionTrigger>Trigger</button></h3>
      <div mgAccordionContent>Content</div>
    </div>
  </div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestHost {}

describe('MgAccordion', () => {
  it('styles every part with the recipe of the accordion variant', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const part = (slot: string) =>
      element.querySelector<HTMLElement>(`[data-mg-slot="${slot}"]`)?.classList;

    expect(part('accordion')).toContain('mg:bg-stone-50');
    expect(part('accordion')).toContain('app-class');
    expect(part('accordion-item')).toContain(accordionItem({ variant: 'default' }).split(' ')[0]);
    expect(part('accordion-trigger')).toContain(
      accordionTrigger({ variant: 'default' }).split(' ')[0]
    );
    expect(part('accordion-content')).toContain(
      accordionContent({ variant: 'default' }).split(' ')[0]
    );
  });

  it('names every part as a group', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    for (const slot of ['accordion', 'accordion-item', 'accordion-trigger', 'accordion-content']) {
      expect(element.querySelector(`[data-mg-slot="${slot}"]`)?.classList).toContain(
        `mg:group/${slot}`
      );
    }
  });

  it('opens the content of the triggered item', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const content = element.querySelector('[data-mg-slot="accordion-content"]');

    expect(content?.hasAttribute('data-closed')).toBe(true);

    element.querySelector<HTMLButtonElement>('[data-mg-slot="accordion-trigger"]')?.click();
    await fixture.whenStable();

    expect(content?.hasAttribute('data-open')).toBe(true);
  });
});
