---
name: Overview
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/ng-primitives'
---

# ng-primitives

**@mgremy/ng-primitives** styles the headless components of
[ng-primitives](https://angularprimitives.com): each `mg*` directive wraps its `ngp*` counterpart
(behavior, accessibility, forms support) and adds the classes of its style recipe. The recipes and
their compiled CSS live in **@mgremy/styles**.

Every component can be tried in [Browse](/browse).

## Installation

```bash
pnpm add @angular/cdk ng-primitives @mgremy/ng-primitives @mgremy/styles class-variance-authority
pnpm add -D tailwindcss @tailwindcss/postcss postcss
```

The extended components (loader, navbar, table) are in a separate package, see
[Extended](/documentation/ng-primitives/extended).

## CSS

Import Tailwind and the library CSS in the global stylesheet of the application:

```css
@import 'tailwindcss';
@import '@mgremy/styles';
```

**@mgremy/styles** is already compiled: the application does not need to scan the library sources
(`@source`). Its classes are prefixed with `mg` (`mg:bg-neutral-100`), so they never collide with
the application ones, and they are declared in the `components` layer, without any preflight.

## Usage

Import the directives of a component and put them on your own elements:

```typescript
import { MgButton } from '@mgremy/ng-primitives/button';

@Component({
  imports: [MgButton],
  template: `<button
    mgButton
    variant="primary"
    size="sm">
    Save
  </button>`,
})
export class SaveButton {}
```

The directives forward the inputs and outputs of ng-primitives under their own prefix:
`ngpSwitchChecked` becomes `mgSwitchChecked`. The API section of each component page lists them.

Components with several parts (accordion, dialog, date picker...) take their variant on the root
directive only: the parts follow it.

```angular-html
<div
  mgAccordion
  variant="primary">
  <div
    mgAccordionItem
    mgAccordionItemValue="item-1">
    ...
  </div>
</div>
```

## Forms

The form components (checkbox, switch, combobox, number field, date picker...) implement
`ControlValueAccessor`: they work with the reactive forms (`[formControl]`, `formControlName`), the
template-driven forms (`ngModel`) and the signal forms (`[formField]`). The form field displays the
label, the description and the errors of the control it contains.

With the reactive forms:

```angular-html
<div mgFormField>
  <label mgLabel>Email</label>
  <input
    mgInput
    type="email"
    [formControl]="email" />
  <p
    mgError
    mgErrorValidator="required">
    This field is required.
  </p>
</div>
```

With the signal forms (`@angular/forms/signals`), the validators are declared in the schema of the
form, and the errors are matched by their `kind`:

```typescript
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';

@Component({
  imports: [FormRoot, FormField, MgFormField, MgLabel, MgInput, MgError],
  template: `
    <form [formRoot]="form">
      <div mgFormField>
        <label mgLabel>Email</label>
        <input
          mgInput
          type="email"
          [formField]="form.email" />
        <p
          mgError
          mgErrorValidator="required">
          This field is required.
        </p>
        <p
          mgError
          mgErrorValidator="email">
          This field must be an email.
        </p>
      </div>
    </form>
  `,
})
export class SignUp {
  readonly model = signal({ email: '' });
  readonly form = form(this.model, (path) => {
    required(path.email);
    email(path.email);
  });
}
```

Variants, dark mode and customization are described in
[Theming](/documentation/ng-primitives/theming).
