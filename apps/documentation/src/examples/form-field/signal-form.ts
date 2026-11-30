import { MgButton } from '@mgremy/ng-primitives/button';
import { MgCheckbox } from '@mgremy/ng-primitives/checkbox';
import {
  MgnpCombobox,
  MgnpComboboxButton,
  MgnpComboboxDropdown,
  MgnpComboboxOption,
  MgnpComboboxPortal,
} from '@mgremy/ng-primitives/combobox';
import {
  MgDescription,
  MgError,
  MgFormField,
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

import { Component, signal } from '@angular/core';
import { email, form, FormField, FormRoot, min, pattern, required } from '@angular/forms/signals';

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
    MgnpCombobox,
    MgnpComboboxDropdown,
    MgnpComboboxButton,
    MgnpComboboxOption,
    MgnpComboboxPortal,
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
    FormField,
    FormRoot,
    MgSwitch,
    MgSwitchThumb,
  ],
  template: `
    <form class="flex flex-col gap-4" [formRoot]="form">
      <div mgFormField>
        <p mgLabel>User name</p>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Name</p></div>
          <input mgInput [formField]="form.name" />
        </div>
        <p mgError mgnpErrorValidator="required">This field is required.</p>
      </div>
      <div mgFormField>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Email</p></div>
          <input mgInput type="email" placeholder="email@domain.com" [formField]="form.email" />
          <span mgInputGroupAddon><ng-icon name="heroAtSymbolMini" /></span>
        </div>
        <p mgError mgnpErrorValidator="required">This field is required.</p>
        <p mgError>This field must be an email.</p>
      </div>
      <div mgFormField>
        <p mgLabel>Password</p>
        <div mgPassword #password="mgPassword">
          <input mgInput mgPasswordInput type="password" [formField]="form.password" />
          <button mgButton variant="ghost" mgPasswordToggle>
            <ng-icon [name]="password.state().visible() ? 'heroEyeSlashMini' : 'heroEyeMini'" />
          </button>
        </div>
        <p mgError mgnpErrorValidator="required">This field is required.</p>
      </div>
      <div mgFormField>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Birth date</p></div>
          <input mgInput type="date" [formField]="form.birthDate" />
        </div>
        <p mgError>This field is required.</p>
      </div>
      <div mgFormField>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>+33</p></div>
          <input mgInput placeholder="6.12.34.56.78" [formField]="form.phoneNumber" />
          <div mgInputGroupAddon><ng-icon name="heroPhoneMini" /></div>
        </div>
        <p mgError mgnpErrorValidator="pattern">The phone number must have the french phone number form.</p>
      </div>
      <div mgFormField>
        <p mgLabel>What is the meaning of life ?</p>
        <div mgNumberField mgNumberFieldMin="0" [formField]="form.LifeMeaning">
          <button mgNumberFieldDecrement>-</button>
          <input mgNumberFieldInput />
          <button mgNumberFieldIncrement>+</button>
        </div>
        <p mgError mgnpErrorValidator="required">You must say what is, for you, the meaning of life.</p>
        <p mgError mgnpErrorValidator="min">The meaning of life must be at least 0.</p>
      </div>
      <div mgFormField>
        <p mgDescription>Choose the corresponding item depending on the account type.</p>
        <div mgInputGroup>
          <div mgInputGroupAddon><p mgLabel>Account type</p></div>
          <div mgnpCombobox [formField]="form.accountType">
            <button mgnpComboboxButton>
              {{ form.accountType().value() || 'Select an option' }}
              <ng-icon name="heroChevronDown" />
            </button>
            <div *mgnpComboboxPortal mgnpComboboxDropdown>
              <option mgnpComboboxOption mgnpComboboxOptionValue="user">user</option>
              <option mgnpComboboxOption mgnpComboboxOptionValue="ai agent">ai agent</option>
            </div>
          </div>
        </div>
        <p mgError mgnpErrorValidator="required">You must select one of the provided options.</p>
      </div>
      <div mgFormField type="toggle">
        <div class="flex items-center justify-between gap-2">
          <span mgLabel>I agree that some data can be sent to third-party services.</span>
          <span mgCheckbox [formField]="form.acceptTelemetry">
            @if (form.acceptTelemetry().value() === true) {
              <ng-icon name="heroCheckMini" />
            }
          </span>
        </div>
        <p mgError mgnpErrorValidator="required">You must accept the conditions.</p>
      </div>
      <div mgFormField type="toggle">
        <div class="flex items-center justify-between gap-2">
          <span mgLabel>Subscribe to the newsletter</span>
          <button mgSwitch [formField]="form.acceptNewsletter">
            <span mgSwitchThumb></span>
          </button>
        </div>
      </div>

      <button mgButton type="submit" variant="primary" [disabled]="form().invalid()">Submit</button>
    </form>
  `,
  providers: [
    provideIcons({ heroCheckMini, heroChevronDown, heroAtSymbolMini, heroPhoneMini, heroEyeMini, heroEyeSlashMini }),
  ],
})
export default class SignalFormExample {
  private readonly initialFormValue = {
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

  readonly form = form(
    signal(this.initialFormValue),
    (root) => {
      required(root.name);

      required(root.email);
      email(root.email);

      required(root.password);

      required(root.birthDate);

      pattern(root.phoneNumber, /^[0-9]{0,1}[1-9]{1}([. -]?[0-9][0-9]){4}$/);

      required(root.LifeMeaning);
      min(root.LifeMeaning, 0);

      required(root.accountType);

      required(root.acceptTelemetry);
    },
    {
      submission: {
        action: async (field) => {
          console.log(field().value());
          this.form().reset(this.initialFormValue);

          return;
        },
      },
    }
  );
}
