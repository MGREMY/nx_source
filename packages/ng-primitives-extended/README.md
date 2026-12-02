# @mgremy/ng-primitives-extended

`@mgremy/ng-primitives-extended` is a library built on top of
[Angular Primitives](https://angularprimitives.com/).

It provides styled directives: their classes come from the recipes of `@mgremy/styles`.

## Installation

Install the library by running this command in your project:

```bash
npm i @mgremy/ng-primitives-extended @mgremy/styles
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

Import a component from its entry point:

```typescript
import { MgLoader } from '@mgremy/ng-primitives-extended/loader';

import { Component } from '@angular/core';

@Component({
  imports: [MgLoader],
  template: `<mg-loader />`,
})
export default class MyComponent {}
```

## Documentation

For a complete documentation : https://doc.mgremy.xyz/ng-primitives

## License

This project is licensed under the Apache License 2.0.
