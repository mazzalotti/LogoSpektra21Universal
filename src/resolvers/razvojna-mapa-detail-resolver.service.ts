import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { HttpService } from '../services/http.service';
import { EMPTY, Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RazvojnaMapaDetailResolver implements Resolve<any> {
  constructor(
    private _service: HttpService,
    private _router: Router
  ) { }
  
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any> {
    
    const slug = route.paramMap.get('slug');
    return this._service.httpGet(`pro/razvojna-mapa/${slug}/`)
      .pipe(catchError(err => {
        this._router.navigate(["/404"]);
        return EMPTY;
      }));
  }
}
