import { MgNavbarItem } from '../mg-navbar-item/mg-navbar-item';
import { MgNavbar } from '../mg-navbar/mg-navbar';
import { MgNavbarContent } from './mg-navbar-content';

import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Component({
  imports: [MgNavbar, MgNavbarContent, MgNavbarItem],
  template: `
    <nav mgNavbar>
      <div mgNavbarContent>
        <a mgNavbarItem>Item</a>
      </div>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestHost {
  readonly content = viewChild.required(MgNavbarContent);
}

async function render() {
  const fixture = TestBed.createComponent(TestHost);
  await fixture.whenStable();

  return {
    fixture,
    content: fixture.componentInstance.content(),
    element: fixture.nativeElement.querySelector('[mgNavbarContent]') as HTMLElement,
    item: fixture.nativeElement.querySelector('[mgNavbarItem]') as HTMLElement,
  };
}

describe('MgNavbarContent', () => {
  it('toggles open and closed', async () => {
    const { fixture, content, element } = await render();

    content.toggle();
    await fixture.whenStable();
    expect(element.hasAttribute('data-mg-navbar-content-enter')).toBe(true);

    content.toggle();
    await fixture.whenStable();
    expect(element.hasAttribute('data-mg-navbar-content-exit')).toBe(true);
  });

  it('closes when an item is clicked', async () => {
    const { fixture, content, item } = await render();
    content.toggle(true);

    item.click();
    await fixture.whenStable();

    expect(content.isOpen()).toBe(false);
  });

  it('applies the recipe of the navbar variant', async () => {
    const { element } = await render();

    expect(element.getAttribute('data-mg-slot')).toBe('navbar-content');
    expect(element.classList).toContain('mg:group/navbar-content');
  });
});
