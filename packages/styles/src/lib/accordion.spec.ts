import { accordion, accordionContent, accordionItem, accordionTrigger } from './accordion';

describe('accordion recipes', () => {
  it('only use prefixed classes, the only ones compiled in the library CSS', () => {
    const classes = [accordion, accordionItem, accordionTrigger, accordionContent]
      .flatMap((recipe) => recipe({ variant: 'default' }).split(' '))
      .filter(Boolean);

    expect(classes.filter((cls) => !cls.startsWith('mg:'))).toEqual([]);
  });

  it('follows the orientation set by ng-primitives instead of a variant', () => {
    const classes = accordionContent({ variant: 'default' }).split(' ');

    expect(classes).toContain(
      'mg:data-[orientation=vertical]:[--mg-collapse-height:var(--ngp-accordion-content-height)]'
    );
    expect(classes).toContain(
      'mg:data-[orientation=horizontal]:[--mg-collapse-width:var(--ngp-accordion-content-width)]'
    );
  });
});
