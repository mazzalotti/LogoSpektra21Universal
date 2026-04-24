import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../services/http.service';
import { IGaleryItem } from '../shared/shared-interfaces';

@Component({
  selector: 'app-galerija-lazy',
  templateUrl: './galerija-lazy.component.html',
  styleUrls: ['./galerija-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GalerijaLazyComponent implements OnInit {

  public items$!: Observable<IGaleryItem[]>;

  constructor(
    private service: HttpService,
  ) { }

  ngOnInit(): void {
    this.refreshItemsList();
  }

  refreshItemsList() {
    this.items$ = this.service.httpGet(`gallery/`);
  }
}
