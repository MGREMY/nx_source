---
name: Theming
order: 1
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/styles'
---

# Theming

The style of each component is a [cva](https://cva.style) recipe of **@mgremy/styles**, written with
the Tailwind palette: there is no design token to configure. The colors each style uses are listed
in [Palette](/documentation/ng-primitives/palette).

## Style options

The root directive of a component takes its style options as inputs, such as a `variant` or a
`size`. The parts of the component (items, triggers, contents...) follow the options of their root:
they never take their own. The options of each component, their values and their defaults are in the
API section of its page in [Browse](/browse).

The defaults can be changed for the whole application with the config provider of each component:

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideMgButtonConfig({ variant: 'primary', size: 'sm' }),
    provideMgCheckboxConfig({ variant: 'accent' }),
  ],
};
```

An input set on a component always wins over its config.

## Dark mode

The components use their dark style:

- inside an element with the `dark` class (usually `&lt;html&gt;`);
- otherwise, when the system prefers a dark scheme (`prefers-color-scheme`), unless an ancestor has
  the `light` class.

**THEME_SERVICE** of **@mgremy/core** sets the `dark` or the `light` class on `&lt;html&gt;`, so the
user choice always wins over the system preference. See [Theme](/documentation/core/services/theme).

A `light` element inside a `dark` one switches back to the light style for its content (one level of
nesting), which is handy for previews.

## Customization

The classes of the application are in the `utilities` layer, after the `components` layer of the
library: they always win, whatever their specificity.

```angular-html
<button
  mgButton
  class="rounded-full px-6">
  Rounded
</button>
```

Each part has a `data-mg-slot` attribute (`button`, `accordion-trigger`, `input`...): style the
parts of a component from one of its ancestors with it.

```angular-html
<div class="*:data-[mg-slot=button]:w-full">
  <button mgButton>Full width</button>
</div>
```

The colors are theme variables prefixed with `mg` (`--mg-color-sky-500`): override them to change a
color everywhere in the library, see
[Palette](/documentation/ng-primitives/palette#changing-a-color).
