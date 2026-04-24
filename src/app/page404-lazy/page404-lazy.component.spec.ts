import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Page404LazyComponent } from './page404-lazy.component';

describe('Page404LazyComponent', () => {
  let component: Page404LazyComponent;
  let fixture: ComponentFixture<Page404LazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Page404LazyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Page404LazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
