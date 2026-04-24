import { DomSanitizer } from '@angular/platform-browser'
import { PipeTransform, Pipe } from "@angular/core";
import { HttpService } from '../../../services/http.service';

@Pipe({ name: 'safeHtml' })
export class SafeHtmlPipe implements PipeTransform {
  constructor(
    private _service: HttpService,
    private _sanitized: DomSanitizer
  ) { }
  transform(value: any): object {
    let src_start = 'src="' + this._service.PhotoUrl;

    value = value.replaceAll('src="', src_start);

    return this._sanitized.bypassSecurityTrustHtml(value);
  }
}
