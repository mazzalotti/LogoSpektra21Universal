import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../../services/http.service';
import { ITeamMemberItem } from '../../shared/shared-interfaces';


@Component({
  selector: 'app-team-member-cards',
  templateUrl: './team-member-cards.component.html',
  styleUrls: ['./team-member-cards.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamMemberCardsComponent implements OnInit {

  public team_members$!: Observable<ITeamMemberItem[]>;

  constructor(
    private service: HttpService,
  ) { }

  ngOnInit(): void {
    this.refreshTeamMembersList();
  }

  refreshTeamMembersList() {
    this.team_members$ = this.service.httpGet(`aboutus/`);
  }

}
