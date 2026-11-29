import { NgpDatePickerRowRender } from 'ng-primitives/date-picker';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgnpDatePickerRowRender]',
  providers: [],
  hostDirectives: [
    {
      directive: NgpDatePickerRowRender,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerRowRender',
})
export class MgnpDatePickerRowRender {}
