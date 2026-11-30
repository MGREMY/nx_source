import { MgCheckbox } from '@mgremy/ng-primitives/checkbox';

import { Component } from '@angular/core';

@Component({
  imports: [MgCheckbox],
  template: `
    <span mgCheckbox></span>
    <span mgCheckbox size="xs"></span>
    <span mgCheckbox size="sm"></span>
    <span mgCheckbox size="md"></span>
    <span mgCheckbox size="lg"></span>
    <span mgCheckbox size="xl"></span>
  `,
  host: {
    class: 'flex! flex-wrap gap-4 items-center',
  },
})
export default class SizeExample {}
