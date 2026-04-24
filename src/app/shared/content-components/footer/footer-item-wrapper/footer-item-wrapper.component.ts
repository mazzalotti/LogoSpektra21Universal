import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer-item-wrapper',
  templateUrl: './footer-item-wrapper.component.html',
  styleUrls: ['./footer-item-wrapper.component.scss']
})
export class FooterItemWrapperComponent implements OnInit {
  @Input('title') _title: string = 'Naslov';
  @Input('titleClass') _titleClass: string = '';

  constructor() { }

  ngOnInit(): void {
  }

}
