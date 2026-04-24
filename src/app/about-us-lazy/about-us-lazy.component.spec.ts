import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutUsLazyComponent } from './about-us-lazy.component';

describe('AboutUsLazyComponent', () => {
  let component: AboutUsLazyComponent;
  let fixture: ComponentFixture<AboutUsLazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutUsLazyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutUsLazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
