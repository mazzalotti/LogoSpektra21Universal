import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SEOService } from '../../../services/seo.service';
import { ITeamMemberDetails } from '../../shared/shared-interfaces';


@Component({
  selector: 'app-team-member-details',
  templateUrl: './team-member-details.component.html',
  styleUrls: ['./team-member-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamMemberDetailsComponent implements OnInit {

  public data$!: Observable<ITeamMemberDetails>;

  public show_member_image: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private seoService: SEOService,
  ) { }

  ngOnInit(): void {
    this.data$ = this.route.data.pipe(map((data) => this.resolveData(data?.resolvedData)));
  }

  resolveData(data: ITeamMemberDetails) {
    this.seoService.updateSeoOnNewData(data);
    return data;
  }

}
