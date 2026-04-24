import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpService } from '../../../services/http.service';
import { MessageService } from 'primeng/api';
import { HttpClientTestingModule } from "@angular/common/http/testing";

import { SendContactFormComponent } from './send-contact-form.component';

describe('SendContactFormComponent', () => {
  let component: SendContactFormComponent;
  let fixture: ComponentFixture<SendContactFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        FormsModule,
        HttpClientTestingModule
      ],
      declarations: [SendContactFormComponent],
      providers: [
        HttpService,
        MessageService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SendContactFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  const imeValidationTests = [
    { value: null, valid: false },
    { value: '1pera', valid: false },
    { value: 'pera', valid: true }
  ];

  imeValidationTests.forEach(test => {
    it(`should validate "Ime" field: "${test.value}"`,
      () => {
        const imeControl = component.form.get('ime');
        imeControl?.patchValue(test.value);
        fixture.detectChanges();
        expect(imeControl?.valid).toBe(test.valid);
      }
    )
  });

  const prezimeValidationTests = [
    { value: null, valid: false },
    { value: '1perić', valid: false },
    { value: 'perić', valid: true }
  ];

  prezimeValidationTests.forEach(test => {
    it(`should validate "Prezime" field: "${test.value}"`,
      () => {
        const imeControl = component.form.get('prezime');
        imeControl?.patchValue(test.value);
        fixture.detectChanges();
        expect(imeControl?.valid).toBe(test.valid);
      }
    )
  });

  const atLeastOneValidationTests = [
    {
      data: {
        ime: 'Pera', prezime: 'Perić', poruka: 'Test poruka!',
        email: null, telefon: null
      }, valid: false
    },
    {
      data: {
        ime: 'Pera', prezime: 'Perić', poruka: 'Test poruka!',
        email: 'a@a.rs', telefon: null
      }, valid: true
    },
    {
      data: {
        ime: 'Pera', prezime: 'Perić', poruka: 'Test poruka!',
        email: null, telefon: '011/555-333'
      }, valid: true
    }
  ];

  atLeastOneValidationTests.forEach(test => {
    it(`should validate atLeastOne - email: "${test.data.email}", telefon: "${test.data.telefon}"`,
      () => {
        const testForm = component.form;
        testForm.patchValue(test.data);
        fixture.detectChanges();
        expect(testForm.valid).toBe(test.valid);
      }
    )
  });

  const emailPatternValidationTests = [
    { value: null, valid: true },
    { value: 'test', valid: false },
    { value: 'test@', valid: false },
    { value: 'test@test.', valid: false },
    { value: 'test@test.rs@', valid: false },
    { value: 'test@test', valid: true },
    { value: 'test@test.rs', valid: true },
  ];

  emailPatternValidationTests.forEach(test => {
    it(`should validate "email" field pattern: "${test.value}"`,
      () => {
        const emailControl = component.form.get('email');
        emailControl?.patchValue(test.value);
        fixture.detectChanges();
        expect(emailControl?.valid).toBe(test.valid);
      }
    )
  });

  const telefonValidationTests = [
    { value: null, valid: true },
    { value: 'test', valid: false },
    { value: '12345678', valid: false },
    { value: '123456789', valid: true },
    { value: '011/555-333', valid: true },
    { value: 'test@test', valid: true },
  ];

  telefonValidationTests.forEach(test => {
    it(`should validate "telefon" field: "${test.value}"`,
      () => {
        const telefonControl = component.form.get('telefon');
        telefonControl?.patchValue(test.value);
        fixture.detectChanges();
        expect(telefonControl?.valid).toBe(test.valid);
      }
    )
  });

  const porukaValidationTests = [
    { value: null, valid: false },
    { value: 'test', valid: true },
  ];

  porukaValidationTests.forEach(test => {
    it(`should validate "poruka" field: "${test.value}"`,
      () => {
        const porukaControl = component.form.get('poruka');
        porukaControl?.patchValue(test.value);
        fixture.detectChanges();
        expect(porukaControl?.valid).toBe(test.valid);
      }
    )
  });

  const formValidationTests = [
    {
      data: {
        ime: null, prezime: null, poruka: null,
        email: null, telefon: null
      }, valid: false
    },
    {
      data: {
        ime: 'Pera', prezime: 'Perić', poruka: 'Test poruka!',
        email: 'a@a.rs', telefon: '011/555-333'
      }, valid: true
    },
  ];

  formValidationTests.forEach(test => {
    it(`should validate form`,
      () => {
        const testForm = component.form;
        testForm.patchValue(test.data);
        fixture.detectChanges();
        expect(testForm.valid).toBe(test.valid);
      }
    )
  });

});
