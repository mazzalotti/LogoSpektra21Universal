import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SEOService } from '../../../../services/seo.service';
import { ICardDetails } from '../../shared-interfaces';

@Component({
  selector: 'app-details-page',
  templateUrl: './details-page.component.html',
  styleUrls: ['./details-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetailsPageComponent implements OnInit {

  public data$!: Observable<ICardDetails>;

  constructor(
    private route: ActivatedRoute,
    private seoService: SEOService,
  ) { }

  ngOnInit(): void {
    this.data$ = this.route.data.pipe(map((data) => this.resolveData(data?.resolvedData)));
  }

  resolveData(data: ICardDetails) {
    this.seoService.updateSeoOnNewData(data);
    return data;
  }
}
