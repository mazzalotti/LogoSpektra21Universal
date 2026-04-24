import { Component, OnInit } from '@angular/core';
import { LoaderService } from '../../../../services/loader.service';

@Component({
  selector: 'app-my-loader',
  templateUrl: './my-loader.component.html',
  styleUrls: ['./my-loader.component.scss']
})
export class MyLoaderComponent implements OnInit {

  public loading: boolean = false;

  constructor(private _loaderService: LoaderService) {

    this._loaderService.isLoading.subscribe((v) => {
      //console.log(v);
      this.loading = v;
    });

  }
  ngOnInit() {
  }

}
