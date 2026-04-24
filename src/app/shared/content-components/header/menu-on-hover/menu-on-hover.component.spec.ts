import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuOnHoverComponent } from './menu-on-hover.component';

describe('MenuOnHoverComponent', () => {
  let component: MenuOnHoverComponent;
  let fixture: ComponentFixture<MenuOnHoverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuOnHoverComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuOnHoverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
