import { Component, OnInit } from '@angular/core';
import { Globals } from '../../../../../services/globals.service';

@Component({
  selector: 'app-hamburger-menu',
  templateUrl: './hamburger-menu.component.html',
  styleUrls: ['./hamburger-menu.component.scss']
})
export class HamburgerMenuComponent implements OnInit {

  public menuToggle: boolean = false;

  constructor(
    public globals: Globals,
  ) { }

  ngOnInit(): void {
  }

  menuButtonClicked() {
    this.menuToggle = !this.menuToggle;
  }

  closeMenu() {
    this.menuToggle = false;
  }

}
