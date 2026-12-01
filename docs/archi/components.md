# Components

> **Read this when** you add or change an `mg*` directive, its config, its inputs or a part of a
> component, in `@mgremy/ng-primitives` or `@mgremy/ng-primitives-extended`.

## The directive pattern

Each part of a component is a directive wrapping its ng-primitives counterpart through
`hostDirectives`, and adding the classes of its recipe:

```typescript
export type MgButtonConfig = {
  variant: ButtonVariant;
  size: ButtonSize;
};

export const [provideMgButtonConfig, injectMgButtonConfig] = createMgConfig<MgButtonConfig>(
  'button',
  {
    variant: 'default',
    size: 'md',
  }
);

/**
 * A button, on a native `<button>` or `<a>`, with hover, press and focus states.
 * @playground disabled
 */
@Directive({
  selector: '[mgButton]',
  providers: [provideButtonState()],
  host: {
    'data-mg-slot': 'button',
    '[class]': 'classes()',
  },
  hostDirectives: [{ directive: NgpButton, inputs: ['disabled'] }],
  exportAs: 'mgButton',
})
export class MgButton {
  readonly config = injectMgButtonConfig();
  readonly state = injectButtonState();

  /**
   * Color variant. Defaults to the `variant` of the application config.
   * @default 'default'
   */
  readonly variant = input<ButtonVariant>(this.config.variant);

  protected readonly classes = computed(() =>
    button({ variant: this.variant(), size: this.size() })
  );
}
```

- **Selector** `[mg<Part>]`, class `Mg<Part>`, `exportAs` with the selector name, file
  `mg-<part>/mg-<part>.ts`.
- **`data-mg-slot`**: the kebab-case name of the part (`accordion-trigger`). The parents style it
  through this attribute ([styles.md](styles.md#recipe-rules)). Unstyled directives (triggers,
  portals, structural directives, `mgPasswordInput`) set no slot and no class.
- **Classes**: `'[class]': 'classes()'` with a `computed` calling the recipe. Angular merges them
  with the classes set by the application, and the application classes win (layer `utilities`).
- **State**: `provide<X>State()` in `providers`, `inject<X>State()` exposed as `state`, so that
  templates can read it (`#item="mgAccordionItem"` then `item.state().open()`).
- **Forwarded inputs and outputs**: `hostDirectives` renames them with the `mg` prefix
  (`'ngpSwitchChecked:mgSwitchChecked'`). Inputs without the ngp prefix keep their name
  (`disabled`).

## Config

`createMgConfig(name, defaults)` (in `@mgremy/ng-primitives`, the only export of the primary entry
point) returns the provider and the injector of the application-wide defaults. The inputs take the
config value as default: `input<X>(this.config.variant)`. Only the root directive of a component has
a config.

## Variants of the parts

Only the root directive of a component has a `variant` (and `size`) input. Its parts inject the root
and expose its signal; they cannot declare their own:

```typescript
private readonly _accordion = inject(MgAccordion);

/** Variant of the accordion: the parts follow it, they do not declare their own */
readonly variant = this._accordion.variant;
```

The injection follows the component tree, so it also works across the portals (dropdowns, dialogs).
A directive never knows the component it is placed in (a button in a form field): that is styled by
the outer component through `data-mg-slot`.

## Forms

The components holding a value implement `ControlValueAccessor` (switch, checkbox, combobox, number
field, date pickers, input OTP, color picker, pagination): `provideValueAccessor(MgX)` in
`providers` (from `ng-primitives/utils`), `writeValue` and `setDisabledState` call the state
setters, and the change callback subscribes to the value output of the state.

## JSDoc

The documentation reads the JSDoc of the directives
([documentation.md](documentation.md#metadata-generator)):

- the class comment describes the component;
- each input has a description and a `@default` tag (a literal: `'md'`, `false`, `3`), shown in the
  API table and used as the initial value of the playground;
- `@deprecated` and `@see` are shown too;
- `@playground <name> <name>` on the class adds forwarded inputs to the playground controls (own
  inputs with a controllable type are added automatically). Forwarded inputs get their description
  and type from the typings of ng-primitives: do not document them again.

## Adding a component

1. The recipe, one export per part, in `packages/styles/src/lib/<component>.ts`, exported from its
   `index.ts` ([styles.md](styles.md)).
2. The entry point and one folder per directive
   ([libraries.md](libraries.md#adding-an-entry-point)).
3. The specs of the root and of the parts ([tests.md](tests.md)).
4. Its page `apps/documentation/src/content/browse/<component>.md` and its playground
   ([documentation.md](documentation.md)).

The extended components (`@mgremy/ng-primitives-extended`) follow the same pattern; those without an
ng-primitives counterpart (`mg-table`, `mg-loader`) are components with their own template.
