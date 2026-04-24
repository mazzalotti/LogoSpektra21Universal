import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us-lazy',
  templateUrl: './about-us-lazy.component.html',
  styleUrls: ['./about-us-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutUsLazyComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
