import { ChangeDetectionStrategy, Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SEOService } from '../../../services/seo.service';
import { IPostDetails } from '../../shared/shared-interfaces';


@Component({
  selector: 'app-blog-post-detail',
  templateUrl: './blog-post-detail.component.html',
  styleUrls: ['./blog-post-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlogPostDetailComponent implements OnInit {

  public data$!: Observable<IPostDetails>;

  constructor(
    private route: ActivatedRoute,
    private seoService: SEOService,
  ) { }

  ngOnInit(): void {
    this.data$ = this.route.data.pipe(map((data) => this.resolveData(data?.resolvedData)));
  }

  resolveData(data: IPostDetails) {
    this.seoService.updateSeoOnNewData(data);
    return data;
  }

}
