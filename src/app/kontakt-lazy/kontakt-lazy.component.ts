import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-kontakt-lazy',
  templateUrl: './kontakt-lazy.component.html',
  styleUrls: ['./kontakt-lazy.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KontaktLazyComponent implements OnInit {
  
  constructor(
    
  ) { }

  ngOnInit(): void {
    
  }

}
