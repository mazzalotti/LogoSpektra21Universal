import { Component, Input, OnInit } from '@angular/core';
import { IListOfFriends } from '../../../shared-interfaces';

@Component({
  selector: 'app-list-of-friends',
  templateUrl: './list-of-friends.component.html',
  styleUrls: ['./list-of-friends.component.scss']
})
export class ListOfFriendsComponent implements OnInit {

  @Input('friendsList') friendsList: IListOfFriends[] = [];

  constructor() { }

  ngOnInit(): void {
  }

}
