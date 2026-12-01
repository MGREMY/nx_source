import { NgpDatePickerCellRender } from 'ng-primitives/date-picker';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgnpDatePickerCellRender]',
  providers: [],
  hostDirectives: [
    {
      directive: NgpDatePickerCellRender,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDatePickerCellRender',
})
export class MgnpDatePickerCellRender {}
