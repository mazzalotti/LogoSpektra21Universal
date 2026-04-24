import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  readonly APIUrl = 'https://api.logospektra.rs/api';
  readonly PhotoUrl = 'https://api.logospektra.rs/media';

  //readonly APIUrl = 'https://test-api.logospektra.rs/api';
  //readonly PhotoUrl = 'https://test-api.logospektra.rs/media';

  //readonly APIUrl = 'http://127.0.0.1:8000/api';
  //readonly PhotoUrl = 'http://127.0.0.1:8000/media';

  constructor(
    private _http: HttpClient,
  ) { }

  public httpGet(url: string): Observable<any> {
    return this._http.get<any[]>(this.APIUrl + '/' + url);
  }

  public httpPost(url: string, val: any): Observable<any> {
    return this._http.post<any[]>(this.APIUrl + '/' + url, val);
  }

  public removeEmptyOrNull(data: any) {
    Object.keys(data).forEach(k => (!data[k] && data[k] !== undefined) && delete data[k]);
    return data;
  }
}
