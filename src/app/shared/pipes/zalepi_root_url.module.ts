import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZalepiRootUrlPipe } from './zalepi_root_url.pipe';


@NgModule({
  declarations: [
    ZalepiRootUrlPipe
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    CommonModule,
    ZalepiRootUrlPipe
  ],
  providers: [

  ]
})
export class ZalepiRootUrlModule { }
