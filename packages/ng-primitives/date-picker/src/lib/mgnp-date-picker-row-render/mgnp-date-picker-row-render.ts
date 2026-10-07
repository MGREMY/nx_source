import { Directive } from '@angular/core';
import { NgpDatePickerRowRender } from 'ng-primitives/date-picker';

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
