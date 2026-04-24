import { Component, OnInit } from '@angular/core';
import { Globals } from '../../../../../services/globals.service';

@Component({
  selector: 'app-footer-contact-info',
  templateUrl: './footer-contact-info.component.html',
  styleUrls: ['./footer-contact-info.component.scss']
})
export class FooterContactInfoComponent implements OnInit {

  constructor(
    public globals: Globals,
  ) { }

  ngOnInit(): void {
  }

}
