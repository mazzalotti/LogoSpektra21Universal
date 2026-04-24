import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../../services/http.service';
import { IMethodBoxItem } from '../../shared/shared-interfaces';


@Component({
  selector: 'app-home-methods',
  templateUrl: './home-methods.component.html',
  styleUrls: ['./home-methods.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeMethodsComponent implements OnInit {

  public productList$!: Observable<IMethodBoxItem[]>

  constructor(
    private service: HttpService,
  ) { }

  ngOnInit(): void {
    this.refreshMethodList();
  }

  refreshMethodList() {
    this.productList$ = this.service.httpGet(`pro/method-box-list`);
  }
}
