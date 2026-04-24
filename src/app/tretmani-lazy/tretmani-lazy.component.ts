import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../services/http.service';
import { ICardItem } from '../shared/shared-interfaces';


@Component({
  selector: 'app-tretmani-lazy',
  templateUrl: './tretmani-lazy.component.html',
  styleUrls: ['./tretmani-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TretmaniLazyComponent implements OnInit {

  public productList$!: Observable<ICardItem[]>;

  constructor(
    private _service: HttpService,
  ) { }

  ngOnInit(): void {
    this.refreshProdList();

  }

  refreshProdList() {
    this.productList$ = this._service.httpGet(`pro/tretmani`);
  }

}
