import { PipeTransform, Pipe } from "@angular/core";
import { HttpService } from '../../../services/http.service';

@Pipe({ name: 'zalepiRootUrl' })
export class ZalepiRootUrlPipe implements PipeTransform {
  constructor(private _service: HttpService,) { }
  transform(value: string | undefined | null): string {

    return this._service.PhotoUrl + value;
  }
}
