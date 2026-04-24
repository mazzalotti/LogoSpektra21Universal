import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SEOService {

  constructor(
    private _title: Title,
    private _meta: Meta,
    public activatedRoute: ActivatedRoute,
  ) { }

  public updateTitle(title: string) {
    this._title.setTitle(title);
  }

  public updateOgUrl(url: string) {
    this._meta.updateTag({ name: 'og:url', content: url });
  }

  public updateDescription(desc: string) {
    this._meta.updateTag({ name: 'description', content: desc });
  }

  public updateKeywords(keywords: string) {
    this._meta.updateTag({ name: 'keywords', content: keywords });
  }

  public removeDescription() {
    this._meta.removeTag('name=description');
  }

  public removeKeywords() {
    this._meta.removeTag('name=keywords');
  }

  public updateSeoOnNewData(data: any) {
    if (data['main_title']) {
      this.updateTitle(data['main_title'] + ' - Logoped - LogoSpektra - Beograd');
    }
    else if (data['title']) {
      this.updateTitle(data['title'] + ' - Logoped - LogoSpektra - Beograd');
    }
    else if (data['name']) {
      this.updateTitle(data['name'] + ' - Logoped - LogoSpektra - Beograd');
    }
    else {
      this.updateTitle('Logoped - LogoSpektra - Beograd');
    }

    if (data['meta_description']) {
      this.updateDescription(data['meta_description']);
    }
    else {
      this.removeDescription();
    }

    if (data['meta_keywords']) {
      this.updateKeywords('LogoSpektra, Logoped, ' + data['meta_keywords']);
    }
    else {
      this.updateKeywords('LogoSpektra, logoped');
    }
  }


  public setMetaTags(routerE: Router) {
    routerE.events.pipe(
      filter((event: any) => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map((route: any) => {
        while (route.firstChild) route = route.firstChild;
        return route;
      }),
      filter((route: any) => route.outlet === 'primary'),
      mergeMap((route: any) => route.data)
    )
      .subscribe((event: any) => {
        if (event['title']) {
          this.updateTitle(event['title'] + ' - Logoped - LogoSpektra - Beograd');
        }
        else {
          this.updateTitle('Logoped - LogoSpektra - Beograd');
        }

        this.updateOgUrl(window.location.href);

        this.updateDescription(event['description']);
        this.updateKeywords(event['keywords']);
      });
  }
}
