import * as exported from '../index';

/** Every value a recipe variant can take: a recipe ignores the ones it does not declare */
const variantValues = {
  variant: ['default', 'ghost', 'primary', 'accent', 'info', 'success', 'warning', 'danger'],
  size: ['xs', 'sm', 'md', 'lg', 'xl'],
};

const recipes = Object.entries(exported).filter(
  (entry): entry is [string, (props?: Record<string, string>) => string] =>
    typeof entry[1] === 'function'
);

describe('recipes', () => {
  it.each(recipes)(
    '%s only uses prefixed classes, the only ones compiled in the library CSS',
    (_, recipe) => {
      const classes = variantValues.variant.flatMap((variant) =>
        variantValues.size.flatMap((size) => recipe({ variant, size }).split(' '))
      );

      expect(classes.filter((cls) => cls && !cls.startsWith('mg:'))).toEqual([]);
    }
  );

  it.each(recipes)('%s names its part as a group', (_, recipe) => {
    expect(recipe({ variant: 'default', size: 'md' })).toMatch(/(^| )mg:group\//);
  });
});
