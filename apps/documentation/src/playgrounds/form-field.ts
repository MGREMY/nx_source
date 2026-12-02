import { MgButton } from '@mgremy/ng-primitives/button';
import { MgCheckbox } from '@mgremy/ng-primitives/checkbox';
import {
  MgCombobox,
  MgComboboxButton,
  MgComboboxDropdown,
  MgComboboxOption,
  MgComboboxPortal,
} from '@mgremy/ng-primitives/combobox';
import {
  MgDescription,
  MgError,
  MgFormField,
  MgFormFieldConfig,
  MgInputGroup,
  MgInputGroupAddon,
  MgLabel,
} from '@mgremy/ng-primitives/form-field';
import { MgInput } from '@mgremy/ng-primitives/input';
import {
  MgNumberField,
  MgNumberFieldDecrement,
  MgNumberFieldIncrement,
  MgNumberFieldInput,
} from '@mgremy/ng-primitives/number-field';
import { MgPassword, MgPasswordInput, MgPasswordToggle } from '@mgremy/ng-primitives/password';
import { MgSwitch, MgSwitchThumb } from '@mgremy/ng-primitives/switch';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroAtSymbolMini,
  heroCheckMini,
  heroEyeMini,
  heroEyeSlashMini,
  heroPhoneMini,
} from '@ng-icons/heroicons/mini';
import { heroChevronDown } from '@ng-icons/heroicons/outline';

import { Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgFormField';

@Component({
  imports: [
    MgFormField,
    MgLabel,
    MgInputGroup,
    MgInputGroupAddon,
    MgDescription,
    MgError,
    MgInput,
    MgCheckbox,
    MgCombobox,
    MgComboboxDropdown,
    MgComboboxButton,
    MgComboboxOption,
    MgComboboxPortal,
    MgSwitch,
    MgSwitchThumb,
    MgButton,
    MgPassword,
    MgPasswordInput,
    MgPasswordToggle,
    MgNumberField,
    MgNumberFieldInput,
    MgNumberFieldIncrement,
    MgNumberFieldDecrement,
    NgIcon,
    ReactiveFormsModule,
    MgSwitch,
    MgSwitchThumb,
  ],
  template: `
    <form class="flex flex-col gap-4" [formGroup]="formGroup" (ngSubmit)="onSubmit()">
      <div mgFormField [variant]="variant()">
        <p mgLabel>User name</p>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Name</p></div>
          <input mgInput [formControl]="formGroup.controls.name" />
        </div>
        <p mgError mgErrorValidator="required">This field is required.</p>
      </div>
      <div mgFormField [variant]="variant()">
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Email</p></div>
          <input mgInput type="email" placeholder="email@domain.com" [formControl]="formGroup.controls.email" />
          <span mgInputGroupAddon><ng-icon name="heroAtSymbolMini" /></span>
        </div>
        <p mgError mgErrorValidator="required">This field is required.</p>
        <p mgError>This field must be an email.</p>
      </div>
      <div mgFormField [variant]="variant()">
        <p mgLabel>Password</p>
        <div mgPassword #password="mgPassword">
          <input mgInput mgPasswordInput type="password" [formControl]="formGroup.controls.password" />
          <button mgButton variant="ghost" mgPasswordToggle>
            <ng-icon [name]="password.state().visible() ? 'heroEyeSlashMini' : 'heroEyeMini'" />
          </button>
        </div>
        <p mgError mgErrorValidator="required">This field is required.</p>
      </div>
      <div mgFormField [variant]="variant()">
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Birth date</p></div>
          <input mgInput type="date" [formControl]="formGroup.controls.birthDate" />
        </div>
        <p mgError>This field is required.</p>
      </div>
      <div mgFormField [variant]="variant()">
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>+33</p></div>
          <input mgInput placeholder="6.12.34.56.78" [formControl]="formGroup.controls.phoneNumber" />
          <div mgInputGroupAddon><ng-icon name="heroPhoneMini" /></div>
        </div>
        <p mgError mgErrorValidator="pattern">The phone number must have the french phone number form.</p>
      </div>
      <div mgFormField [variant]="variant()">
        <p mgLabel>What is the meaning of life ?</p>
        <div mgNumberField mgNumberFieldMin="0" [formControl]="formGroup.controls.lifeMeaning">
          <button mgNumberFieldDecrement>-</button>
          <input mgNumberFieldInput />
          <button mgNumberFieldIncrement>+</button>
        </div>
        <p mgError mgErrorValidator="required">You must say what is, for you, the meaning of life.</p>
        <p mgError mgErrorValidator="min">The meaning of life must be at least 0.</p>
      </div>
      <div mgFormField [variant]="variant()">
        <p mgDescription>Choose the corresponding item depending on the account type.</p>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Account type</p></div>
          <div mgCombobox [formControl]="formGroup.controls.accountType">
            <button mgComboboxButton>
              {{ formGroup.controls.accountType.value || 'Select an option' }}
              <ng-icon name="heroChevronDown" />
            </button>
            <div *mgComboboxPortal mgComboboxDropdown>
              <option mgComboboxOption mgComboboxOptionValue="user">user</option>
              <option mgComboboxOption mgComboboxOptionValue="ai agent">ai agent</option>
            </div>
          </div>
        </div>
        <p mgError mgErrorValidator="required">You must select one of the provided options.</p>
      </div>
      <div mgFormField [variant]="variant()" type="toggle">
        <div class="flex items-center justify-between gap-2">
          <span mgLabel>I agree that some data can be sent to third-party services.</span>
          <span mgCheckbox [formControl]="formGroup.controls.acceptTelemetry">
            @if (formGroup.controls.acceptTelemetry.value === true) {
              <ng-icon name="heroCheckMini" />
            }
          </span>
        </div>
        <p mgError mgErrorValidator="required">You must accept the conditions.</p>
      </div>
      <div mgFormField [variant]="variant()" type="toggle">
        <div class="flex items-center justify-between gap-2">
          <span mgLabel>Subscribe to the newsletter</span>
          <button mgSwitch [formControl]="formGroup.controls.acceptNewsletter">
            <span mgSwitchThumb></span>
          </button>
        </div>
      </div>

      <button mgButton type="submit" variant="primary" [disabled]="formGroup.invalid">Submit</button>
    </form>
  `,
  providers: [
    provideIcons({ heroCheckMini, heroChevronDown, heroAtSymbolMini, heroPhoneMini, heroEyeMini, heroEyeSlashMini }),
  ],
})
export default class FormField {
  readonly variant = input<MgFormFieldConfig['variant']>('default');

  private readonly _initialFormValue = {
    name: '',
    email: '',
    password: '',
    birthDate: null,
    phoneNumber: '',
    LifeMeaning: 42,
    accountType: null,
    acceptTelemetry: false,
    acceptNewsletter: true,
  };

  readonly formGroup = new FormGroup({
    name: new FormControl<string>(this._initialFormValue.name, [Validators.required]),
    email: new FormControl<string>(this._initialFormValue.email, [Validators.required, Validators.email]),
    password: new FormControl<string>(this._initialFormValue.password, [Validators.required]),
    birthDate: new FormControl<Date | null>(this._initialFormValue.birthDate, [Validators.required]),
    phoneNumber: new FormControl<string>(this._initialFormValue.phoneNumber, [
      Validators.pattern('^[0-9]{0,1}[1-9]{1}([. -]?[0-9][0-9]){4}$'),
    ]),
    lifeMeaning: new FormControl<number>(this._initialFormValue.LifeMeaning, [Validators.required, Validators.min(0)]),
    accountType: new FormControl<string | null>(this._initialFormValue.accountType, [Validators.required]),
    acceptTelemetry: new FormControl<boolean>(this._initialFormValue.acceptTelemetry, [Validators.requiredTrue]),
    acceptNewsletter: new FormControl<boolean>(this._initialFormValue.acceptNewsletter),
  });

  onSubmit(): void {
    const formValue = this.formGroup.value;
    console.log(formValue);

    this.formGroup.reset(this._initialFormValue);
  }
}
