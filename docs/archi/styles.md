# Styles

> **Read this when** you write or change a style recipe, the library CSS, the dark mode or an
> animation.

## How the components are styled

- Each component has a [cva](https://cva.style) recipe in `packages/styles/src/lib/<component>.ts`,
  one export per part (`accordion`, `accordionItem`, `accordionTrigger`, `accordionContent`).
- The `mg*` directive computes the classes of its recipe and binds them to its host
  (`'[class]': 'classes()'`), see [components.md](components.md).
- The CSS of every class used by the recipes is compiled once, in `@mgremy/styles` (`styles.css`):
  applications import it and never scan the library sources.
- There is no design token: the recipes write the Tailwind palette directly (`neutral`, `sky`,
  `red`...).

## The library CSS

`packages/styles/src/styles.css`:

```css
@layer theme, base, components, utilities;
@import 'tailwindcss/theme.css' layer(theme) prefix(mg) source('./');
@import 'tailwindcss/utilities.css' layer(components);
```

- **Prefix `mg`**: every class is `mg:<utility>` and every theme variable `--mg-*`
  (`--mg-color-sky-500`). The library classes never collide with the ones of the application, which
  can override a color by redefining its variable.
- **Layer `components`**: the utilities of the application (layer `utilities`) always win over the
  library, whatever their specificity.
- **No preflight**: the reset belongs to the application (`@import 'tailwindcss'`).
- `source('./')` limits the scan to the recipes.

## Recipe rules

- Every class is prefixed `mg:`, variants included (`mg:dark:data-hover:bg-neutral-800`). A class
  without the prefix is not compiled: the style is silently lost. `recipes.spec.ts` checks every
  exported recipe.
- Every part declares its named group, `mg:group/<slot>` (`mg:group/accordion-trigger`), also
  checked by the spec.
- Classes are written inline in each `cva(...)` call. No constant shared between recipes
  (`const focus = '...'`): repeat the classes.
- Parents style their children through `data-mg-slot` (`mg:*:data-[mg-slot=button]:rounded-none`,
  `mg:[&_[data-mg-slot=input]]:border-0!`); a child only knows its own states, never the component
  it is in.
- States come from the attributes of ng-primitives: `data-hover`, `data-press`,
  `data-focus-visible`, `data-open`, `data-selected`, `data-disabled`, `data-orientation`... A part
  ng-primitives gives no interaction to (the accordion trigger) uses the native `hover:`.
- Combinations of variants (a drawer on the start side) use `compoundVariants`.
- A field that frames a value (input, combobox, number field, checkbox, input group...) has an
  opaque background (`mg:bg-white mg:dark:bg-neutral-900`), so that it stays visible on any
  background. Its inner parts (the input of a group or of a number field) stay transparent.
- A content component (date picker) has no border and no size of its own, and a container (popover)
  has no fixed, minimum or maximum size: they fit wherever they are put. The application adds a
  border when it wants one.
- Prettier sorts the classes of every string given to `cva` against the library theme (override in
  `prettier.config.mjs`). In VS Code, the Tailwind CSS IntelliSense extension completes them
  (`.vscode/settings.json`: `cva` as a class function, `packages/styles/src/styles.css` as the
  stylesheet of the recipes).

## Theme

The current theme is "nova-like" (inspired by spartan nova): tinted colored variants, a light gray
default, thin controls, a focus ring and surfaces outlined by a ring. The colors and shades of every
usage are in [palette.md](palette.md).

Controls are `h-8` in `md` (`h-7` in `sm`, `h-9` in `lg`).

## Dark mode

```css
@custom-variant dark {
  &:where(.dark, .dark *):not(:where(.dark .light, .dark .light *)) {
    @slot;
  }
  @media (prefers-color-scheme: dark) {
    &:where(:not(.light, .light *)) {
      @slot;
    }
  }
}
```

- dark inside a `.dark` element, otherwise with the system preference, unless a `.light` ancestor;
- a `.light` inside a `.dark` switches back to light for its subtree (one level of nesting);
- the `ThemeService` of `@mgremy/core` sets `.dark` or `.light` on `<html>`.

## Animations

Shared keyframes are declared in `@theme` of `styles.css`, driven by variables set by the recipes:

| Animation                               | Variables                                                           | Used by                       |
| --------------------------------------- | ------------------------------------------------------------------- | ----------------------------- |
| `mg-collapse-open`, `mg-collapse-close` | `--mg-collapse-height`, `-width`, `-closed-height`, `-closed-width` | accordion content             |
| `mg-show`, `mg-hide`                    | `--mg-show-x`, `--mg-show-y`, `--mg-show-scale`                     | dialog, popover, menu, toast… |

The recipes use them through `mg:animate-collapse-open` / `-close` (150ms) and `mg:animate-show` /
`-hide` (100ms). Prefer reusing them with other variables over adding keyframes.

## Pitfalls

- `ng-icon` declares its color in `@layer ng-icon`, which wins over ours: color an icon with
  `mg:[--ng-icon__color:var(--mg-color-neutral-500)]`, not `mg:text-*`.
- An arbitrary value with an operator is minified by Tailwind: write `calc(1-var(--x)*0.05)`, not
  `0.05+1`.
- Spaces inside an arbitrary value are written `_`.
- The documentation imports the CSS from the sources (`apps/documentation/src/mg.css`): a recipe
  change shows up without building the package.
