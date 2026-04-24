import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfFriendsComponent } from './list-of-friends.component';

describe('ListOfFriendsComponent', () => {
  let component: ListOfFriendsComponent;
  let fixture: ComponentFixture<ListOfFriendsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListOfFriendsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListOfFriendsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
