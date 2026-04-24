import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactInfoDataComponent } from './contact-info-data.component';

describe('ContactInfoDataComponent', () => {
  let component: ContactInfoDataComponent;
  let fixture: ComponentFixture<ContactInfoDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactInfoDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactInfoDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
