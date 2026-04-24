import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Globals } from '../../../services/globals.service';

@Component({
  selector: 'app-contact-info-data',
  templateUrl: './contact-info-data.component.html',
  styleUrls: ['./contact-info-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactInfoDataComponent implements OnInit {

  constructor(
    public globals: Globals,
  ) { }

  ngOnInit(): void {
  }

}
