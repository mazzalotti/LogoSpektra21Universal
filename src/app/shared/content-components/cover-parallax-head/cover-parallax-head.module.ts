import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoverParallaxHeadComponent } from '../cover-parallax-head/cover-parallax-head.component';


@NgModule({
  declarations: [
    CoverParallaxHeadComponent,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    CommonModule,
    CoverParallaxHeadComponent,
  ],
  providers: [

  ]
})
export class CoverParallaxHeadModule { }
