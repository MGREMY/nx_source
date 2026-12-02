import { MgButton } from '@mgremy/ng-primitives/button';
import {
  MgCombobox,
  MgComboboxButton,
  MgComboboxDropdown,
  MgComboboxOption,
  MgComboboxPortal,
} from '@mgremy/ng-primitives/combobox';
import {
  MgDatePicker,
  MgDatePickerCell,
  MgDatePickerCellRender,
  MgDatePickerDateButton,
  MgDatePickerGrid,
  MgDatePickerHeader,
  MgDatePickerLabel,
  MgDatePickerNextMonth,
  MgDatePickerPreviousMonth,
  MgDatePickerRowRender,
} from '@mgremy/ng-primitives/date-picker';
import { MgError, MgFormField, MgLabel } from '@mgremy/ng-primitives/form-field';
import { MgInput } from '@mgremy/ng-primitives/input';
import {
  MgNumberField,
  MgNumberFieldDecrement,
  MgNumberFieldIncrement,
  MgNumberFieldInput,
} from '@mgremy/ng-primitives/number-field';
import { MgPopover, MgPopoverTrigger } from '@mgremy/ng-primitives/popover';
import { MgSwitch, MgSwitchThumb } from '@mgremy/ng-primitives/switch';
import { MgToast } from '@mgremy/ng-primitives/toast';
import { NgpToastManager } from 'ng-primitives/toast';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroCalendarDaysMini,
  heroChevronDownMini,
  heroChevronLeftMini,
  heroChevronRightMini,
} from '@ng-icons/heroicons/mini';

import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { form, FormField, FormRoot, min, minLength, required } from '@angular/forms/signals';

type EventModel = {
  name: string;
  category: string;
  attendees: number;
  date: Date;
  notify: boolean;
};

const CATEGORIES = ['Workshop', 'Meetup', 'Conference', 'Team offsite'];

function inAWeek(): Date {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  date.setHours(0, 0, 0, 0);
  return date;
}

function emptyEvent(): EventModel {
  return { name: '', category: '', attendees: 12, date: inAWeek(), notify: true };
}

/**
 * Form of the home page: several components working together with the signal forms. The theme is given by the
 * parent, also to the parts rendered in a portal (dropdown, popover), which are outside of its element.
 */
@Component({
  selector: 'app-home-event-form',
  imports: [
    DatePipe,
    FormRoot,
    FormField,
    NgIcon,
    MgButton,
    MgCombobox,
    MgComboboxButton,
    MgComboboxDropdown,
    MgComboboxOption,
    MgComboboxPortal,
    MgDatePicker,
    MgDatePickerCell,
    MgDatePickerCellRender,
    MgDatePickerDateButton,
    MgDatePickerGrid,
    MgDatePickerHeader,
    MgDatePickerLabel,
    MgDatePickerNextMonth,
    MgDatePickerPreviousMonth,
    MgDatePickerRowRender,
    MgError,
    MgFormField,
    MgInput,
    MgLabel,
    MgNumberField,
    MgNumberFieldDecrement,
    MgNumberFieldIncrement,
    MgNumberFieldInput,
    MgPopover,
    MgPopoverTrigger,
    MgSwitch,
    MgSwitchThumb,
    MgToast,
  ],
  template: `
    <form
      class="flex flex-col gap-5"
      novalidate
      [formRoot]="eventForm">
      <div mgFormField>
        <span mgLabel>Event name</span>
        <input
          mgInput
          placeholder="Angular meetup"
          [formField]="eventForm.name" />
        <p
          mgError
          mgErrorValidator="required">
          Enter a name for the event.
        </p>
        <p
          mgError
          mgErrorValidator="minLength">
          Use at least 3 characters.
        </p>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div mgFormField>
          <span mgLabel>Category</span>
          <div
            mgCombobox
            [formField]="eventForm.category">
            <button
              mgComboboxButton
              type="button">
              {{ eventForm.category().value() || 'Choose a category' }}
              <ng-icon name="heroChevronDownMini" />
            </button>
            <div
              *mgComboboxPortal
              mgComboboxDropdown
              [class.dark]="theme() === 'dark'"
              [class.light]="theme() === 'light'">
              @for (category of categories; track category) {
                <div
                  mgComboboxOption
                  [mgComboboxOptionValue]="category">
                  {{ category }}
                </div>
              }
            </div>
          </div>
          <p
            mgError
            mgErrorValidator="required">
            Choose a category.
          </p>
        </div>

        <div mgFormField>
          <span mgLabel>Attendees</span>
          <div
            mgNumberField
            [formField]="eventForm.attendees">
            <button
              mgNumberFieldDecrement
              type="button"
              aria-label="Fewer attendees">
              -
            </button>
            <input mgNumberFieldInput />
            <button
              mgNumberFieldIncrement
              type="button"
              aria-label="More attendees">
              +
            </button>
          </div>
          <p
            mgError
            mgErrorValidator="min">
            Invite at least 2 people.
          </p>
        </div>
      </div>

      <div mgFormField>
        <span mgLabel>Date</span>
        <button
          class="justify-between"
          mgButton
          type="button"
          [mgPopoverTrigger]="calendar"
          mgPopoverTriggerPlacement="bottom-start">
          {{ eventForm.date().value() | date: 'fullDate' }}
          <ng-icon name="heroCalendarDaysMini" />
        </button>
        <ng-template #calendar>
          <div
            mgPopover
            [class.dark]="theme() === 'dark'"
            [class.light]="theme() === 'light'">
            <div
              mgDatePicker
              #datePicker="mgDatePicker"
              [formField]="eventForm.date">
              <div mgDatePickerHeader>
                <button
                  mgDatePickerPreviousMonth
                  type="button"
                  aria-label="Previous month">
                  <ng-icon name="heroChevronLeftMini" />
                </button>
                <span mgDatePickerLabel>
                  {{ datePicker.state().focusedDate() | date: 'MMMM y' }}
                </span>
                <button
                  mgDatePickerNextMonth
                  type="button"
                  aria-label="Next month">
                  <ng-icon name="heroChevronRightMini" />
                </button>
              </div>
              <table mgDatePickerGrid>
                <thead>
                  <tr>
                    @for (day of days; track $index) {
                      <th
                        scope="col"
                        [attr.abbr]="day.name">
                        {{ day.letter }}
                      </th>
                    }
                  </tr>
                </thead>
                <tbody>
                  <tr *mgDatePickerRowRender>
                    <td
                      *mgDatePickerCellRender="let date"
                      mgDatePickerCell>
                      <button
                        mgDatePickerDateButton
                        type="button">
                        {{ date.getDate() }}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ng-template>
      </div>

      <div
        class="flex-row items-center justify-between gap-4"
        mgFormField>
        <span mgLabel>Notify the attendees</span>
        <button
          mgSwitch
          type="button"
          [formField]="eventForm.notify">
          <span mgSwitchThumb></span>
        </button>
      </div>

      <button
        mgButton
        variant="primary"
        type="submit"
        [disabled]="eventForm().invalid()">
        Create event
      </button>
    </form>

    <ng-template
      #toast
      let-dismiss="dismiss">
      <div
        mgToast
        [class.dark]="theme() === 'dark'"
        [class.light]="theme() === 'light'">
        <div class="flex flex-col gap-1">
          <p class="font-medium">Event created</p>
          <p class="opacity-70">{{ created() }}</p>
        </div>
        <button
          mgButton
          variant="ghost"
          size="sm"
          (click)="dismiss()">
          Dismiss
        </button>
      </div>
    </ng-template>
  `,
  providers: [
    provideIcons({
      heroCalendarDaysMini,
      heroChevronDownMini,
      heroChevronLeftMini,
      heroChevronRightMini,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeEventForm {
  private readonly _toastManager = inject(NgpToastManager);
  private readonly _datePipe = new DatePipe('en-US');
  private readonly _toast = viewChild.required<TemplateRef<void>>('toast');

  /** Theme of the example, given to the parts rendered in a portal */
  readonly theme = input<'light' | 'dark' | ''>('');

  protected readonly categories = CATEGORIES;
  protected readonly days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ].map((name) => ({ name, letter: name[0] }));
  protected readonly created = signal('');

  private readonly _model = signal<EventModel>(emptyEvent());
  protected readonly eventForm = form(
    this._model,
    (path) => {
      required(path.name);
      minLength(path.name, 3);
      required(path.category);
      min(path.attendees, 2);
    },
    {
      submission: {
        action: async (field) => {
          const { name, date } = field().value();
          this.created.set(`${name}, ${this._datePipe.transform(date, 'fullDate')}`);
          this._toastManager.show(this._toast(), { placement: 'bottom-end' });
          field().reset(emptyEvent());
          return undefined;
        },
      },
    }
  );
}
