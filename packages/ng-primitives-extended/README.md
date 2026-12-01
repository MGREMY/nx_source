# @mgremy/ng-primitives-extended

`@mgremy/ng-primitives-extended` is a library built on top of
[Angular Primitives](https://angularprimitives.com/).

It provides styled directives: their classes come from the recipes of `@mgremy/styles`.

## Installation

Install the library by running this command in your project:

```bash
npm i --save-dev ng-primitives @mgremy/ng-primitives @mgremy/ng-primitives-extended tailwindcss @tailwindcss/postcss
```

Then import the CSS of the recipes once in your global css file (e.g `styles.css`), after Tailwind
CSS if the application uses it (its classes then win over the library ones):

```css
@import 'tailwindcss';
@import '@mgremy/styles';
```

## Usage

In your template, when you are using a primitive from `ng-primitives`, add the corresponding styling
directive:

```typescript
import { MgButton } from '@mgremy/ng-primitives/button';
import { NgpButton } from 'ng-primitives/button';

import { Component } from '@angular/core';

@Component({
  imports: [NgpButton, MgButton],
  template: `<button
    ngpButton
    mgButton>
    Default
  </button>`,
})
export default class MyComponent {}
```

## Documentation

For a complete documentation : https://doc.mgremy.xyz/ng-primitives

## License

This project is licensed under the Apache License 2.0.
