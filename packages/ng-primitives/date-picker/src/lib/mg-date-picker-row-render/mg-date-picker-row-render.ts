import { NgpDatePickerRowRender } from 'ng-primitives/date-picker';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgDatePickerRowRender]',
  providers: [],
  hostDirectives: [NgpDatePickerRowRender],
  exportAs: 'mgDatePickerRowRender',
})
export class MgDatePickerRowRender {}
