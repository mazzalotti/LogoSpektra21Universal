import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-home-lazy',
  templateUrl: './home-lazy.component.html',
  styleUrls: ['./home-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeLazyComponent implements OnInit {
  
  constructor() { }

  ngOnInit(): void {
    window.scrollTo(0, 0);
  }
}
