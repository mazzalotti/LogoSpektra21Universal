import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HttpService } from '../../services/http.service';
import { LocationStrategy } from '@angular/common';
import { IPostItem } from '../shared/shared-interfaces';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-blog-lazy',
  templateUrl: './blog-lazy.component.html',
  styleUrls: ['./blog-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlogLazyComponent implements OnInit {

  public postList$!: Observable<IPostItem[]>;

  constructor(
    private service: HttpService,
    private url: LocationStrategy
  ) { }

  ngOnInit(): void {
    this.refreshPostList();
  }

  refreshPostList() {

    if (this.url.path().indexOf('test') > -1) {
      this.postList$ = this.service.httpGet(`blog/test`);
    }

    else {
      this.postList$ = this.service.httpGet(`blog/`);
    }
  }

}
