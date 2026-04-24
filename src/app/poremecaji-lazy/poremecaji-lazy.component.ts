import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../services/http.service';
import { ICardItem } from '../shared/shared-interfaces';

@Component({
  selector: 'app-poremecaji-lazy',
  templateUrl: './poremecaji-lazy.component.html',
  styleUrls: ['./poremecaji-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PoremecajiLazyComponent implements OnInit {

  public productList$!: Observable<ICardItem[]>;

  constructor(
    private service: HttpService,
  ) { }

  ngOnInit(): void {
    this.refreshProdList();
  }

  refreshProdList() {
    this.productList$ = this.service.httpGet(`pro/poremecaji`);
  }

}
