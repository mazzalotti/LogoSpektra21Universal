import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { HttpService } from '../services/http.service';
import { EMPTY, Observable } from 'rxjs';
import { LocationStrategy } from '@angular/common';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BlogPostDetailResolver implements Resolve<any> {
  constructor(
    private _service: HttpService,
    private _url: LocationStrategy,
    private _router: Router

  ) { }
  
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any> {

    const post_slug = route.paramMap.get('slug');

    let apiUrl: string;

    if (this._url.path().indexOf('test') > -1) {
      console.log('ovo je test preview');
      apiUrl = `blog/preview/${post_slug}/`;
    }

    else apiUrl = `blog/${post_slug}/`;

    return this._service.httpGet(apiUrl)
      .pipe(catchError(err => {
        this._router.navigate(["/404"]);
        return EMPTY;
      }));
  }
}
