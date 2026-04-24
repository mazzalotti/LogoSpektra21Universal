import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-page404-lazy',
  templateUrl: './page404-lazy.component.html',
  styleUrls: ['./page404-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Page404LazyComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
