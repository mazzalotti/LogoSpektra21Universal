import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoverParallaxHeadComponent } from './cover-parallax-head.component';

describe('CoverParallaxHeadComponent', () => {
  let component: CoverParallaxHeadComponent;
  let fixture: ComponentFixture<CoverParallaxHeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CoverParallaxHeadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CoverParallaxHeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
