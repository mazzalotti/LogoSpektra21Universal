import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { HttpService } from '../../../../services/http.service';
import { IBlogItemsForFooter, IListOfFriends } from '../../shared-interfaces';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent implements OnInit, OnDestroy {

  public postListForFooter: IBlogItemsForFooter[] = [];
  public friendsListForFooter: IListOfFriends[] = [];
  private destroy$: Subject<boolean> = new Subject<boolean>();

  constructor(
    private _service: HttpService,
    private _cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.refreshPostFooterList();
    this.refreshFriendsList();
  }

  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  refreshPostFooterList() {
    this._service.httpGet(`blog/get_posts_for_footer`)
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.postListForFooter = data;
        this._cd.detectChanges();
    });
  }

  refreshFriendsList() {
    //this._service.httpGet(`blog/get_friends_for_footer`)
    //  .pipe(takeUntil(this.destroy$))
    //  .subscribe(data => {
    //    this.friendsListForFooter = data;
    //    this._cd.detectChanges();
    //  });

    this.friendsListForFooter = [
      {
        id: 1,
        title: 'TOMATIS®',
        link: 'https://www.tomatis.com',
        photo: '../assets/friends/tomatis.jpg'
      },
      {
        id: 2,
        title: 'Uniqua osiguranje',
        link: 'https://www.uniqa.rs/',
        photo: '../assets/friends/uniqa_logo.png'
      },
      {
        id: 3,
        title: 'Mirijevsko Dvorištance',
        link: 'https://dvoristance.net/',
        photo: '../assets/friends/logo-dvoristance.jpg'
      },
      {
        id: 4,
        title: 'Milenijum Osiguranje',
        link: 'https://mios.rs/',
        photo: '../assets/friends/milenijum_osiguranje.jpg'
      }
    ];
  }
}
