import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpsteLazyComponent } from './opste-lazy.component';

describe('OpsteLazyComponent', () => {
  let component: OpsteLazyComponent;
  let fixture: ComponentFixture<OpsteLazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpsteLazyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OpsteLazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
