import { Component, Input, OnInit } from '@angular/core';
import { IBlogItemsForFooter } from '../../../shared-interfaces';

@Component({
  selector: 'app-footer-recent-posts',
  templateUrl: './footer-recent-posts.component.html',
  styleUrls: ['./footer-recent-posts.component.scss']
})
export class FooterRecentPostsComponent implements OnInit {
  @Input('postList') _postList: IBlogItemsForFooter[] = [];

  constructor(
    
  ) { }

  ngOnInit(): void {
  }

}
