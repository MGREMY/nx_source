import { MgnpNavbarItem } from '../mgnp-navbar-item/mgnp-navbar-item';
import { MgnpNavbar } from '../mgnp-navbar/mgnp-navbar';
import { MgnpNavbarContent } from './mgnp-navbar-content';

import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Component({
  imports: [MgnpNavbar, MgnpNavbarContent, MgnpNavbarItem],
  template: `
    <nav mgnpNavbar>
      <div mgnpNavbarContent>
        <a mgnpNavbarItem>Item</a>
      </div>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestHost {
  readonly content = viewChild.required(MgnpNavbarContent);
}

async function render() {
  const fixture = TestBed.createComponent(TestHost);
  await fixture.whenStable();

  return {
    fixture,
    content: fixture.componentInstance.content(),
    element: fixture.nativeElement.querySelector('[mgnpNavbarContent]') as HTMLElement,
    item: fixture.nativeElement.querySelector('[mgnpNavbarItem]') as HTMLElement,
  };
}

describe('MgnpNavbarContent', () => {
  it('toggles open and closed', async () => {
    const { fixture, content, element } = await render();

    content.toggle();
    await fixture.whenStable();
    expect(element.hasAttribute('data-mgnp-navbar-content-enter')).toBe(true);

    content.toggle();
    await fixture.whenStable();
    expect(element.hasAttribute('data-mgnp-navbar-content-exit')).toBe(true);
  });

  it('closes when an item is clicked', async () => {
    const { fixture, content, item } = await render();
    content.toggle(true);

    item.click();
    await fixture.whenStable();

    expect(content.isOpen()).toBe(false);
  });

  it('applies the variant classes from the navbar', async () => {
    const { element } = await render();

    expect(element.classList).toContain('mgnp-navbar-content-variant-default');
  });
});
