import { MgLoader } from '@mgremy/ng-primitives-extended/loader';

import { Component } from '@angular/core';

@Component({
  imports: [MgLoader],
  template: `<mg-loader />`,
})
export default class Loader {}
