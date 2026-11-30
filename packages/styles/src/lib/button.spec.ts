import { button } from './button';

describe('button recipe', () => {
  it('combines the base, variant and size classes', () => {
    const classes = button({ variant: 'primary', size: 'sm' }).split(' ');

    expect(classes).toContain('mg:inline-flex');
    expect(classes).toContain('mg:bg-sky-300');
    expect(classes).toContain('mg:text-sm');
  });

  it('only uses prefixed classes, the only ones compiled in the library CSS', () => {
    const classes = button({ variant: 'default', size: 'md' }).split(' ');

    expect(classes.filter((cls) => !cls.startsWith('mg:'))).toEqual([]);
  });
});
