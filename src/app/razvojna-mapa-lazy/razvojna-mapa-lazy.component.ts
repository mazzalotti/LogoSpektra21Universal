import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../services/http.service';
import { ICardItem } from '../shared/shared-interfaces';

@Component({
  selector: 'app-razvojna-mapa-lazy',
  templateUrl: './razvojna-mapa-lazy.component.html',
  styleUrls: ['./razvojna-mapa-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RazvojnaMapaLazyComponent implements OnInit {

  public productList$!: Observable<ICardItem[]>;

  constructor(
    private service: HttpService,
  ) { }

  ngOnInit(): void {
    this.refreshProdList();
  }

  refreshProdList() {
    
    this.productList$ = this.service.httpGet(`pro/razvojna-mapa`);
  }

}
