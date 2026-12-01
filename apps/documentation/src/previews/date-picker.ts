import {
  MgDatePicker,
  MgDatePickerCell,
  MgDatePickerCellRender,
  MgDatePickerConfig,
  MgDatePickerDateButton,
  MgDatePickerGrid,
  MgDatePickerHeader,
  MgDatePickerLabel,
  MgDatePickerNextMonth,
  MgDatePickerPreviousMonth,
  MgDatePickerRowRender,
} from '@mgremy/ng-primitives/date-picker';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronLeftMini, heroChevronRightMini } from '@ng-icons/heroicons/mini';

import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [
    MgDatePicker,
    MgDatePickerPreviousMonth,
    MgDatePickerNextMonth,
    MgDatePickerLabel,
    MgDatePickerGrid,
    MgDatePickerHeader,
    MgDatePickerRowRender,
    MgDatePickerCell,
    MgDatePickerCellRender,
    MgDatePickerDateButton,
    NgIcon,
    DatePipe,
  ],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div mgDatePicker [variant]="variant" #datePicker="mgDatePicker">
          <div mgDatePickerHeader>
            <button mgDatePickerPreviousMonth aria-label="previous month">
              <ng-icon name="heroChevronLeftMini" />
            </button>
            <h2 mgDatePickerLabel>{{ datePicker.state().focusedDate() | date: 'longDate' }}</h2>
            <button mgDatePickerNextMonth aria-label="next-month">
              <ng-icon name="heroChevronRightMini" />
            </button>
          </div>
          <table mgDatePickerGrid>
            <thead>
              <tr>
                <th scope="col" abbr="Sunday">S</th>
                <th scope="col" abbr="Monday">M</th>
                <th scope="col" abbr="Tuesday">T</th>
                <th scope="col" abbr="Wednesday">W</th>
                <th scope="col" abbr="Thursday">T</th>
                <th scope="col" abbr="Friday">F</th>
                <th scope="col" abbr="Saturday">S</th>
              </tr>
            </thead>
            <tbody>
              <tr *mgDatePickerRowRender>
                <td *mgDatePickerCellRender="let date" mgDatePickerCell>
                  <button mgDatePickerDateButton>{{ date.getDate() }}</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  providers: [provideIcons({ heroChevronLeftMini, heroChevronRightMini })],
})
export default class DatePicker {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgDatePickerConfig['variant'][];
}
