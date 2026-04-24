import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-cover-parallax-head',
  templateUrl: './cover-parallax-head.component.html',
  styleUrls: ['./cover-parallax-head.component.scss']
})
export class CoverParallaxHeadComponent implements OnInit {

  @Input('title') _title: string = 'Naslov';
  @Input('showTitle') _showTitle: boolean = true;
  @Input('longTitle') _longTitle: boolean = false;
  @Input('imgUrl') _imgUrl: string = '../../../../assets/default_cover.jpg';
  @Input('fixed') _fixed: boolean = false;
  @Input('higher') _higher: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

}
