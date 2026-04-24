import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamMemberSoloCardComponent } from './team-member-solo-card.component';

describe('TeamMemberSoloCardComponent', () => {
  let component: TeamMemberSoloCardComponent;
  let fixture: ComponentFixture<TeamMemberSoloCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TeamMemberSoloCardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TeamMemberSoloCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
