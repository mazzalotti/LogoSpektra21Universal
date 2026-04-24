import { Component, OnInit, OnDestroy } from '@angular/core';
import * as AOS from 'aos';
import { SEOService } from '../services/seo.service';
import { NavigationEnd, Event, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { MessageService } from 'primeng/api';

declare let gtag: Function;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [MessageService],
})
export class AppComponent implements OnInit, OnDestroy {
  private _msgSignature = '%c Developed by Đuro Mazalica';
  private _msgStyle = [
    'font-size: 13px',
    'font-family: monospace',
    'display: inline-block',
    'color: #1976d2',
    'padding: 8px 20px',
    'border: 1px dashed;'
  ].join(';');

  private destroy$: Subject<boolean> = new Subject<boolean>();

  constructor(
    private _seoService: SEOService,
    private _router: Router,
  ) {
    this._router.events.pipe(takeUntil(this.destroy$)).subscribe((event: Event) => {
      this._seoService.setMetaTags(this._router);

      if (this._isLogoSpektraProduction() && event instanceof NavigationEnd) {
        gtag('config', 'G-PBTJ6VQ92G',
          {
            'page_path': event.urlAfterRedirects,
            'cookie_flags': 'SameSite=None;Secure'
          }
        );
      }

    });
  }

  ngOnInit() {
    AOS.init();
    console.info(this._msgSignature, this._msgStyle);
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  private _isLogoSpektraProduction() {
    let webSiteUrl = window.location.href;
    return webSiteUrl.indexOf("www.logospektra.rs") != -1 || webSiteUrl.indexOf("://logospektra.rs") != -1;
  }

  public onActivate(event: any): void {
    
  }
}
