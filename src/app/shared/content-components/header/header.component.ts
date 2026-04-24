import { AfterViewInit, ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { fromEvent } from 'rxjs';
import { map, throttleTime } from 'rxjs/operators';
import { Globals } from '../../../../services/globals.service';
import { IMenuOnHoverItem } from '../../shared-interfaces';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent implements OnInit, AfterViewInit {

  public govor_i_jezik_items: Array<IMenuOnHoverItem> = [
    {
      label: 'Razvojna mapa',
      link: ['/razvojna-mapa']
    },
    {
      label: 'Govorno jezički i razvojni poremećaji',
      link: ['/poremecaji']
    },
    {
      label: 'Tretmani',
      link: ['/tretmani']
    }
  ];

  public o_nama_items: Array<IMenuOnHoverItem> = [
    {
      label: 'Naš rad',
      link: ['/o-nama']
    },
    {
      label: 'Stručni tim',
      link: ['/nas-tim']
    },

  ];

  constructor(
    public globals: Globals,
  ) { }

  ngOnInit(): void {
  }

  ngAfterViewInit() {
    const scroll$ = fromEvent(window, 'scroll').pipe(
      throttleTime(50),
      map(() => {
        const scrollOffset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        
        if (scrollOffset >= 120) {
          document.querySelectorAll('.main-menu').forEach((c) => {
            c.classList.add('main-menu-smaller');
            c.classList.remove('main-menu-larger');
          });

        } else {
          document.querySelectorAll('.main-menu').forEach((c) => {
            c.classList.add('main-menu-larger');
            c.classList.remove('main-menu-smaller');
          });
        }
      }),
    );

    scroll$.subscribe()
  }

  public scroolToTop() {
    window.scroll(0, 0);
  }
}
