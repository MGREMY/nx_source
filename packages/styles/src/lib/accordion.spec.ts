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
      'mg:data-[orientation=vertical]:data-open:animate-collapse-open-vertical'
    );
    expect(classes).toContain(
      'mg:data-[orientation=horizontal]:data-open:animate-collapse-open-horizontal'
    );
  });
});
