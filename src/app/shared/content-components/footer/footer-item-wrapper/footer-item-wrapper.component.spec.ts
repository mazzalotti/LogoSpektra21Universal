import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterItemWrapperComponent } from './footer-item-wrapper.component';

describe('FooterItemWrapperComponent', () => {
  let component: FooterItemWrapperComponent;
  let fixture: ComponentFixture<FooterItemWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FooterItemWrapperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterItemWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
