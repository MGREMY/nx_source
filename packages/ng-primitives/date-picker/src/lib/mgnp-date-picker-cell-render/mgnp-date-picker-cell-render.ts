import { Directive } from '@angular/core';
import { NgpDatePickerCellRender } from 'ng-primitives/date-picker';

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
