import { Component, OnInit, Input, ChangeDetectionStrategy, Output, EventEmitter } from '@angular/core';
import { ITeamMemberDetails } from '../../shared/shared-interfaces';

@Component({
  selector: 'app-team-member-solo-card',
  templateUrl: './team-member-solo-card.component.html',
  styleUrls: ['./team-member-solo-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamMemberSoloCardComponent implements OnInit {

  public show_member_image: boolean = false;

  @Input('data') _data: ITeamMemberDetails | undefined;
  @Input('showActionButton') _showActionButton: boolean = false;
  @Input('buttonActionLabel') _buttonActionLabel: string = 'Detaljnije';

  @Output() onCardLoaded: EventEmitter<Boolean> = new EventEmitter<Boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  switchToShowImage() {
    this.show_member_image = true;
    this.onCardLoaded.emit(this.show_member_image);
  }
}
