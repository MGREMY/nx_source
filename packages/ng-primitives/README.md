# @mgremy/ng-primitives

`@mgremy/ng-primitives` is a library built on top of
[Angular Primitives](https://angularprimitives.com/).

It provides styled directives: their classes come from the recipes of `@mgremy/styles`.

## Installation

Install the library by running this command in your project:

```bash
npm i @mgremy/ng-primitives @mgremy/styles
```

The other dependencies (Angular CDK, ng-primitives, cva) are peer dependencies, installed by npm and
pnpm. `@mgremy/styles` is listed because the application imports its CSS (pnpm only lets an
application import its own dependencies).

Then import the library CSS once in the global stylesheet (e.g. `styles.css`):

```css
@import '@mgremy/styles';
```

It is plain CSS, already compiled: Tailwind is not needed. The library does not reset the browser
styles: use the reset of your choice, or Tailwind (`@import 'tailwindcss';` before the library).

## Usage

Import the directive of a component and put it on your own element: it brings the behavior of
ng-primitives with it.

```typescript
import { MgButton } from '@mgremy/ng-primitives/button';

import { Component } from '@angular/core';

@Component({
  imports: [MgButton],
  template: `<button
    mgButton
    variant="primary">
    Save
  </button>`,
})
export default class MyComponent {}
```

## Documentation

For a complete documentation : https://doc.mgremy.xyz/ng-primitives

## License

This project is licensed under the Apache License 2.0.
