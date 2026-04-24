import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KontaktLazyComponent } from './kontakt-lazy.component';

describe('KontaktLazyComponent', () => {
  let component: KontaktLazyComponent;
  let fixture: ComponentFixture<KontaktLazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KontaktLazyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KontaktLazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
