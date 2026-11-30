import { MgInput } from '@mgremy/ng-primitives/input';

import { Component } from '@angular/core';

@Component({
  imports: [MgInput],
  template: `<input mgInput placeholder="Enter your name" />`,
})
export default class Input {}
