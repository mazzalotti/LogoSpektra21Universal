import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { IMenuOnHoverItem } from '../../../shared-interfaces';

@Component({
  selector: 'app-menu-on-hover',
  templateUrl: './menu-on-hover.component.html',
  styleUrls: ['./menu-on-hover.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuOnHoverComponent implements OnInit {

  @Input('menu_title') _menu_title: string = 'Test';
  @Input('menu_items') _menu_items: Array<IMenuOnHoverItem> = [];
  @Input('main_link') _main_link: Array<string> | null = null;

  constructor() { }

  ngOnInit(): void {
  }

  public scroolToTop() {
    window.scroll(0, 0);
  }
}
