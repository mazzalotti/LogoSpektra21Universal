import { Component, OnInit, Input } from '@angular/core';
import { ICardItem } from '../../shared-interfaces';

@Component({
  selector: 'app-card-item-list',
  templateUrl: './card-item-list.component.html',
  styleUrls: ['./card-item-list.component.scss']
})
export class CardItemListComponent implements OnInit {

  @Input('productList') _productList: Array<ICardItem> = [];
  @Input('classStyle') _classStyle: string = 'col-lg-4 col-md-6 col-sm-6 col-xs-12';
  @Input('reverse') _reverse: boolean = false;
  @Input('uppercase') _uppercase: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

}
