import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterRecentPostsComponent } from './footer-recent-posts.component';

describe('FooterRecentPostsComponent', () => {
  let component: FooterRecentPostsComponent;
  let fixture: ComponentFixture<FooterRecentPostsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FooterRecentPostsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterRecentPostsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
